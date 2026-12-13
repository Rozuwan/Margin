const { ImageKit, toFile } = require("@imagekit/nodejs");

const client = new ImageKit({
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY,
});

async function uploadImage(file) {
  const uploaded = await client.files.upload({
    file: await toFile(file.buffer, file.originalname),
    fileName: file.originalname,
  });

  return uploaded.url;
}

module.exports = { uploadImage };
