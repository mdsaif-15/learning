const express = require("express");
const app = express();
const userRouter = require("./routes/note.routes.js");

app.use(express.json());

app.use("/api/note",userRouter);

module.exports = app;