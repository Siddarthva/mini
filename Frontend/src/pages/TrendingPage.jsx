import React, { useEffect, useState } from "react";
import Card from "../components/ui/Card";
import { getPosts, toggleLike } from "../utils/postStorage";
import projects from "../data/projects";

export default function TrendingPage({ user }) {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    // Fetch Local Posts
    const localPosts = getPosts().map((p) => ({
      id: p.id,
      content: p.content,
      creator: p.creator,
      likes: p.likes,
      createdAt: p.createdAt,
      type: "user",
    }));

    // Map project trending posts into feed cards
    const trendingProjects = projects
      .sort((a, b) => b.trending_score - a.trending_score)
      .slice(0, 8) // Top 8 only for a clean Trending feed
      .map((p) => ({
        id: p.id,
        content: `${p.title} — ${p.description}`,
        creator: `${p.domain} Startup`,
        likes: Math.floor(p.trending_score / 2),
        trending_score: p.trending_score,
        createdAt: "Trending",
        type: "project",
      }));

    // Merge posts: user posts first, then trending projects
    setPosts([...localPosts, ...trendingProjects]);
  }, []);

  const handleLike = (postId) => {
    if (postId.startsWith("p")) return; // Prevent modifying project trending likes

    const updated = toggleLike({
      postId,
      userEmail: user.email,
    });
    setPosts(
      updated.map((p) => ({
        id: p.id,
        content: p.content,
        creator: p.creator,
        likes: p.likes,
        createdAt: p.createdAt,
        type: "user",
      }))
    );
  };

  const formatDate = (iso) => {
    if (!iso || iso === "Trending") return "🔥 Trending Now";
    return new Date(iso).toLocaleString();
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <h2 className="text-xl font-bold mb-6">🔥 Trending Now</h2>

      {posts.length === 0 ? (
        <p className="text-gray-500 text-center text-sm">No trending activity yet.</p>
      ) : (
        posts.map((post) => (
          <Card
            key={post.id}
            className="p-4 border-l-4"
            style={{
              borderColor: post.type === "project" ? "orange" : "#ccc",
            }}
          >
            <div className="flex items-center justify-between mb-1">
              <p
                className={`font-medium text-sm ${
                  post.type === "project" ? "text-orange-600" : "text-gray-800"
                }`}
              >
                {post.creator}
              </p>
              <span className="text-xs text-gray-500">{formatDate(post.createdAt)}</span>
            </div>

            <p className="text-sm mb-3 whitespace-pre-wrap">
              {post.content}
            </p>

            <button
              className="text-xs px-3 py-1 rounded-full border flex items-center gap-1"
              disabled={post.type === "project"}
              onClick={() => handleLike(post.id)}
            >
              👍 {post.likes} Likes
            </button>
          </Card>
        ))
      )}
    </div>
  );
}
