const express = require("express");
const multer = require("multer");
const Post = require("./models/post.model");
const { uploadImage } = require("./services/storage.service");

const app = express();

// middleware
app.use(express.json());

// initialize multer
const upload = multer({ storage: multer.memoryStorage() });

// upload into multer memory (schema address => image)
app.post("/create-post", upload.single("image"), async (req, res) => {
  // error handling
  if (!req.file) {
    return res.status(400).json({ message: "image is required" });
  }

  //   uploaded into image kit
  const image = await uploadImage(req.file);

  // post => image (imagekit and db) , caption(db)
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

module.exports = app;
