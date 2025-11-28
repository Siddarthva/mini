import initialPosts from "../data/feedPosts";

const STORAGE_KEY = "feedPosts";

export function getPosts() {
  let stored = JSON.parse(localStorage.getItem(STORAGE_KEY));

  // If first time opening — import demo posts from JS file
  if (!stored || stored.length === 0) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(initialPosts));
    return initialPosts;
  }

  return stored;
}

export function createPost({ content, creator }) {
  const posts = getPosts();
  const newPost = {
    id: "post_" + Date.now(),
    content,
    creator,
    likes: 0,
    createdAt: new Date().toISOString(),
  };
  const updated = [newPost, ...posts];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export function toggleLike({ postId }) {
  const posts = getPosts();
  const updated = posts.map((p) =>
    p.id === postId ? { ...p, likes: p.likes + 1 } : p
  );
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
}
