require("dotenv").config();
const app = require("./src/app");
const connectDB = require("./src/database/db");
const PORT = 3000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running at port ${PORT}`);
  });
});
