const express = require("express");
const app = express();
const notesRouter = require("./routes/note.routes.js");

app.use(express.json());

app.use("/api/note", notesRouter);

module.exports = app;