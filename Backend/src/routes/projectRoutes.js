// src/routes/projectRoutes.js
import express from "express";
import { authRequired } from "../middleware/auth.js";
import { Project } from "../models/Project.js";

const router = express.Router();

// ▶ Get Trending Projects (sorted by popularity)
router.get("/trending", async (req, res) => {
  try {
    const projects = await Project.find().sort({ likes: -1 }).limit(10);
    res.json({ success: true, projects });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ▶ Get All Projects
router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json({ success: true, projects });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ▶ Invest in a project (requires auth)
router.post("/:id/invest", authRequired, async (req, res) => {
  try {
    const { amount } = req.body;
    const project = await Project.findById(req.params.id);

    if (!project) {
      return res.status(404).json({ success: false, message: "Not found" });
    }

    project.raised += amount;
    project.likes += 1; // small bonus boost 😄

    await project.save();

    res.json({ success: true, message: "Investment added", project });
  } catch (err) {
    res.status(500).json({ success: false, message: "Error investing" });
  }
});

export default router;
