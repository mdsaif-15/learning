require("dotenv").config();
const express = require("express");
const app = express();
const PORT = process.env.PORT || 5000;
const mongoose = require("mongoose");
const User = require("./user")

// const user = require("./user.js");

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected");
}
connectDB();
User()
app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});