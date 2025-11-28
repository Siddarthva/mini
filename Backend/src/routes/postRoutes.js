import express from "express";
import { Post } from "../models/Post.js";
import { authRequired } from "../middleware/auth.js";

const router = express.Router();

// GET all posts (newest first)
router.get("/", authRequired, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name role")
      .sort({ createdAt: -1 });

    res.json({ success: true, posts });
  } catch (err) {
    console.error("GET /posts error", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// CREATE a post
router.post("/", authRequired, async (req, res) => {
  try {
    const { content } = req.body;
    if (!content || !content.trim()) {
      return res.status(400).json({ success: false, message: "Content required" });
    }

    const post = await Post.create({
      author: req.user._id,
      content: content.trim(),
    });

    await post.populate("author", "name role");

    res.status(201).json({ success: true, post });
  } catch (err) {
    console.error("POST /posts error", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// TOGGLE LIKE
router.post("/:id/like", authRequired, async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) return res.status(404).json({ success: false, message: "Post not found" });

    const userId = req.user._id;
    const index = post.likes.findIndex((id) => id.toString() === userId.toString());

    if (index === -1) post.likes.push(userId);
    else post.likes.splice(index, 1);

    await post.save();
    res.json({ success: true, likes: post.likes.length });
  } catch (err) {
    console.error("POST /posts/:id/like error", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ADD COMMENT
router.post("/:id/comments", authRequired, async (req, res) => {
  try {
    const { text } = req.body;
    if (!text || !text.trim()) {
      return res.status(400).json({ success: false, message: "Comment text required" });
    }

    const post = await Post.findById(req.params.id);
    if (!post) return res.status(404).json({ success: false, message: "Post not found" });

    post.comments.push({
      user: req.user._id,
      text: text.trim(),
    });

    await post.save();
    res.json({ success: true, comments: post.comments });
  } catch (err) {
    console.error("POST /posts/:id/comments error", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// TRENDING POSTS (top liked)
router.get("/trending/top", authRequired, async (req, res) => {
  try {
    const posts = await Post.find()
      .populate("author", "name role")
      .sort({ "likes.length": -1, createdAt: -1 }) // rough sort
      .limit(5);

    res.json({ success: true, posts });
  } catch (err) {
    console.error("GET /posts/trending/top error", err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

export default router;
