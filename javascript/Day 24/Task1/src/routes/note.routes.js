const express = require("express");
const notesRouter = express.Router();
const
    {
        createNote,
        getNoteById,
        updateNoteById,
        deleteNoteById,
        getAllNotes
    } = require("../controller/note.controller.js");

notesRouter.post("/create", createNote);
notesRouter.get("/get/:id", getNoteById);
notesRouter.patch("/update/:id", updateNoteById);
notesRouter.delete("/delete/:id", deleteNoteById);
notesRouter.get("/getallnotes", getAllNotes);


module.exports = notesRouter;