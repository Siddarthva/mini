// src/pages/FeedPage.jsx
import React, { useEffect, useState } from "react";
import Card from "../components/ui/Card";

import { getPosts, createPost, toggleLike } from "../utils/postStorage";

export default function FeedPage({ user }) {
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");

  useEffect(() => {
    setPosts(getPosts());
  }, []);

  const handleCreatePost = () => {
    if (!newPost.trim()) return;

    const creatorName = user?.name || "Anonymous";
    const creatorEmail = user?.email || "unknown@demo";

    const updated = createPost({
      content: newPost,
      creatorName,
      creatorEmail,
    });

    setPosts(updated);
    setNewPost("");
  };

  const handleToggleLike = (postId) => {
    if (!user?.email) {
      alert("Login required");
      return;
    }

    const updated = toggleLike({ postId, userEmail: user.email });
    setPosts(updated);
  };

  const formatDate = (iso) => {
    if (!iso) return "";
    return new Date(iso).toLocaleString();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Create Post */}
      <Card className="p-4">
        <h2 className="text-xl font-semibold mb-3">Your Feed 🚀</h2>
        <textarea
          className="w-full border rounded-lg p-3 mb-3 resize-none"
          rows={3}
          placeholder="Write something here..."
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <button
          className="px-4 py-2 rounded-lg bg-black text-white text-sm"
          onClick={handleCreatePost}
        >
          Post
        </button>
      </Card>

      {/* Post List */}
      <div className="space-y-4">
        {posts.length === 0 ? (
          <p className="text-center text-gray-500 text-sm">
            No posts yet. Start writing!
          </p>
        ) : (
          posts.map((post) => (
            <Card key={post.id} className="p-4">
              <div className="flex items-center justify-between mb-1">
                <p className="font-medium text-sm">{post.creator}</p>
                <span className="text-xs text-gray-400">
                  {formatDate(post.createdAt)}
                </span>
              </div>

              <p className="text-sm mb-3 whitespace-pre-wrap">
                {post.content}
              </p>

              <button
                className="text-xs px-3 py-1 rounded-full border flex items-center gap-1"
                onClick={() => handleToggleLike(post.id)}
              >
                <span>👍</span>
                <span>{post.likes || 0} Likes</span>
              </button>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
