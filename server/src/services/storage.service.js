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
  // returns the url and id of uploaded image
  return {
    url: uploaded.url,
    fileId: uploaded.fileId,
  };
}

// delete image from image kit
async function deleteImage(fileId) {
  // posts created before fileId was stored can still be deleted
  if (!fileId) return;
  await client.files.delete(fileId);
}

module.exports = { uploadImage, deleteImage };
