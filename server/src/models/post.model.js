const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  image: String,
  caption: String,
  imageFileId: String,
});

const postModel = mongoose.model("margin_posts", postSchema);

module.exports = postModel;
