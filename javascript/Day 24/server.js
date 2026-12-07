require("dotenv").config();
const app = require("./src/app.js");
const PORT = process.env.PORT || 5000;
const connectDB = require("./src/config/db.config.js");

connectDB()

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
});