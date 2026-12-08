const express = require("express");
const userRouter = express.Router();

const
    {
        createNote,
        getNoteById,
        updateNoteById,
        deleteNoteById
    } = require("../controller/note.controller.js");

userRouter.post("/createNote", createNote);
userRouter.get("/getNoteById", getNoteById);
userRouter.get("/updateNoteById", updateNoteById);
userRouter.get("/deleteNoteById", deleteNoteById)

module.exports = userRouter;