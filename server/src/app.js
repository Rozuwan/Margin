const express = require("express");
const multer = require("multer");
const Post = require("./models/post.model");
const { uploadImage } = require("./services/storage.service");

const app = express();

// middleware
app.use(express.json());

// initialize multer
const upload = multer({ storage: multer.memoryStorage() });

/* POST method 
 port(/create-post)
stores image into multer (Temporarily)
 */
app.post("/create-post", upload.single("image"), async (req, res) => {
  // error handling
  if (!req.file) {
    return res.status(400).json({ message: "image is required" });
  }

  //   uploaded into image kit and receives URL
  const image = await uploadImage(req.file);

  // post in db => ImageKit URL and caption
  const post = await Post.create({
    image,
    caption: req.body.caption,
  });

  //   status
  res.status(201).json({
    message: "Image Uploaded Successfully",
    post,
  });
});

// gets url and caption
app.get("/feed", async (req, res) => {
  // newest post first
  const posts = await Post.find().sort({ _id: -1 });
  res.json(posts);
});

// delete 
app.delete("/post/:id", async (req, res) => {
  const post = await Post.findByIdAndDelete(req.params.id);
  if (!post) {
    return res.status(404).json({ message: "post not found" });
  }
  res.json({ message: "Post deleted", post });
});




module.exports = app;
