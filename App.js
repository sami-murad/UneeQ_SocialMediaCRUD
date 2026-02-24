import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch posts
  const fetchPosts = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/posts");
      setPosts(res.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  // Create or Update Post
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/posts/${editingId}`,
          { title, content }
        );
        setEditingId(null);
      } else {
        await axios.post("http://localhost:5000/api/posts", {
          title,
          content
        });
      }

      setTitle("");
      setContent("");
      fetchPosts();
    } catch (error) {
      console.error(error);
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setContent(post.content);
    setEditingId(post._id);
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`);
      fetchPosts();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="container">
      <h1>UneeQ Social Media</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Post Title"
          required
        />

        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your content..."
          required
        />

        <button type="submit" className="btn btn-primary">
          {editingId ? "Update Post" : "Create Post"}
        </button>
      </form>

      <div className="posts">
        {posts.map((post) => (
          <div className="card" key={post._id}>
            <h3>{post.title}</h3>
            <p>{post.content}</p>

            <div className="card-buttons">
              <button
                className="btn btn-edit"
                onClick={() => handleEdit(post)}
              >
                Edit
              </button>

              <button
                className="btn btn-delete"
                onClick={() => handleDelete(post._id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;