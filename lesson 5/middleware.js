const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let posts = [];
let nextId = 1;

app.get("/posts", (req, res) => {
  res.json(posts);
});

app.post("/posts", (req, res) => {
  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required." });
  }

  const post = { id: nextId++, title, content };
  posts.push(post);

  res.status(201).json(post);
});

app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((item) => item.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found." });
  }

  const { title, content } = req.body;

  if (!title || !content) {
    return res.status(400).json({ message: "Title and content are required." });
  }

  post.title = title;
  post.content = content;

  res.json(post);
});

app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const postIndex = posts.findIndex((item) => item.id === id);

  if (postIndex === -1) {
    return res.status(404).json({ message: "Post not found." });
  }

  const [deletedPost] = posts.splice(postIndex, 1);
  res.json({ message: "Post deleted.", post: deletedPost });
});

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
