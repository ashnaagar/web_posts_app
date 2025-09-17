// frontend/src/App.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchPosts();
  }, []);

  async function fetchPosts() {
    try {
      const res = await axios.get(`${API}/posts`);
      setPosts(res.data);
    } catch (err) {
      console.error(err);
      alert('Error fetching posts (see console)');
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!title || !content) {
      alert('Please fill in both title and content');
      return;
    }
    try {
      if (editingId) {
        await axios.put(`${API}/posts/${editingId}`, { title, content });
        setEditingId(null);
      } else {
        await axios.post(`${API}/posts`, { title, content });
      }
      setTitle('');
      setContent('');
      fetchPosts();
    } catch (err) {
      console.error(err);
      alert('Error saving post');
    }
  }

  function startEdit(post) {
    setEditingId(post._id);
    setTitle(post.title);
    setContent(post.content);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleDelete(id) {
    if (!window.confirm('Delete this post?')) return;
    try {
      await axios.delete(`${API}/posts/${id}`);
      fetchPosts();
    } catch (err) {
      console.error(err);
      alert('Error deleting post');
    }
  }

  return (
    <div className="container">
      <h1>Simple Web Posts App</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          placeholder="Title"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Content"
          value={content}
          onChange={e => setContent(e.target.value)}
          rows={6}
        />
        <div className="buttons">
          <button type="submit">{editingId ? 'Update Post' : 'Create Post'}</button>
          {editingId && <button type="button" onClick={() => { setEditingId(null); setTitle(''); setContent(''); }}>Cancel</button>}
        </div>
      </form>

      <div className="posts">
        {posts.length === 0 && <p>No posts yet.</p>}
        {posts.map(p => (
          <div className="post" key={p._id}>
            <h3>{p.title}</h3>
            <p>{p.content}</p>
            <small>{new Date(p.createdAt).toLocaleString()}</small>
            <div className="post-actions">
              <button onClick={() => startEdit(p)}>Edit</button>
              <button onClick={() => handleDelete(p._1d || p._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
