const noteModel = require("../models/note.model.js")

async function createNote(req, res) {
    const { title, description } = req.body;
    if (!title || !description) {
        res.status(401).json({
            message: "title and description is required"
        })
    }
    const note = await noteModel.create({
        title: title,
        description: description
    })
    res.status(201).json({
        message: "note created successsfully",
        note: note
    })
}
async function getNoteById(req, res) {
    const { id } = req.params;
    if (!id) {
        res.status(401).json({
            message: "id is required"
        })
    }
    const note = await noteModel.findById(id);
    res.status(200).json({
        message: "note founded",
        note: note
    })
}
async function updateNoteById(req, res) {
    const { id } = req.params;
    const {title, description} = req.body;

    if (!id) {
        res.status(401).json({
            message: "id is required"
        })
    }
    await noteModel.findByIdAndUpdate(id, { title, description });

    const newNote = await noteModel.findById(id);
    res.status(200).json({
        message: "note updated",
        note: newNote
    })
}
async function deleteNoteById(req, res) {
    const { id } = req.params;

    if (!id) {
        res.status(401).json({
            message: "id is required"
        })
    }

    const note = await noteModel.findByIdAndDelete(id);
    res.status(200).json({
        message: "note deleted",
        note: note
    })
}
async function getAllNotes(req, res) {
    const notes = await noteModel.find();
    res.status(200).json({
        message: "founded all notes",
        note: notes
    })
}

module.exports = {
    createNote,
    getNoteById,
    updateNoteById,
    deleteNoteById,
    getAllNotes
}