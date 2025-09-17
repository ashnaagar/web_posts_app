import React, { useState, useEffect } from "react";
import axios from "axios";

const PostForm = ({ fetchPosts, editPost, setEditPost }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    if (editPost) {
      setTitle(editPost.title);
      setContent(editPost.content);
    }
  }, [editPost]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editPost) {
        await axios.put(`http://localhost:5000/api/posts/${editPost._id}`, { title, content });
        setEditPost(null);
      } else {
        await axios.post("http://localhost:5000/api/posts", { title, content });
      }
      setTitle(""); setContent("");
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input 
        placeholder="Title" 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        required 
        style={{ width: "300px", marginRight: "10px" }}
      />
      <textarea 
        placeholder="Content" 
        value={content} 
        onChange={e => setContent(e.target.value)} 
        required 
        style={{ width: "300px", height: "100px", display: "block", margin: "10px 0" }}
      />
      <button type="submit">{editPost ? "Update" : "Create"} Post</button>
    </form>
  );
};

export default PostForm;
