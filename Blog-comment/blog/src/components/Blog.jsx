import React, { useState } from "react";
import CommentSection from "./Comment";

function Blog() {
  const [comments, setComments] = useState([]);

  const addComment = (comment) => {
    setComments([...comments, comment]);
  };

  return (
    <div>
      <h2>React Blog Post</h2>
      <p>
        React is a JavaScript library for building user interfaces. In this blog,
        we’ll learn how to create a simple commenting system using React.
      </p>

      <hr />
      <CommentSection comments={comments} addComment={addComment} />
    </div>
  );
}

export default Blog;
