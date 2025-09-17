import React from "react";
import axios from "axios";

const PostList = ({ posts, fetchPosts, setEditPost }) => {

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/posts/${id}`);
      fetchPosts();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div>
      {posts.map(post => (
        <div key={post._id} style={{ border: "1px solid black", padding: "10px", margin: "10px 0" }}>
          <h3>{post.title}</h3>
          <p>{post.content}</p>
          <button onClick={() => setEditPost(post)} style={{ marginRight: "10px" }}>Edit</button>
          <button onClick={() => handleDelete(post._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
};

export default PostList;
