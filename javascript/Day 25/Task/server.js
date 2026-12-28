require("dotenv").config();

const app = require("./src/app.js");
const PORT = process.env.PORT || 3000;
const connectDB = require("./src/config/db.config.js");

connectDB();

app.listen(PORT, () => {
    console.log(`databases is running on port ${PORT}`)
});