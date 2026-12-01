require("./server.js");
require("dotenv").config();
const connectDB = require("./config/db.js");
const app = require("./server.js");
const PORT = process.env.PORT || 3000;

(async function () {
  try {
    // 1. Connect to DB first
    await connectDB();

    // 2. Start Express Server
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (err) {
    console.log(err.message);
  }
})();
