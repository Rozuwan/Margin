const { ImageKit, toFile } = require("@imagekit/nodejs");

// verfying image kit
const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

// uploading image form post via multer
async function uploadImage(file) {
  const uploaded = await client.files.upload({
    file: await toFile(file.buffer, file.originalname),
    fileName: file.originalname,
  });
  // returns the url of uploaded image
  return uploaded.url;
}

module.exports = { uploadImage };
