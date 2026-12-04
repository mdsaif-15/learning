require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const app = express();
const PORT = process.env.PORT || 5000;

const connectDB = async () => {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Database connected");
}
connectDB();

app.listen(PORT, () => {
    console.log(`The server is running on ${PORT} `)
})