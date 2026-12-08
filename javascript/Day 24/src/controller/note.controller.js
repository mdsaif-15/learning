const noteModel = require("../models/note.model.js");

async function createNote(req, res) {
    const { title, description } = req.body;
    if (!title || !description) {
        return res.status(401).json({
            message: "title and description is required"
        })
    }
    const note = await noteModel.create({
        title: title,
        description: description,
    })
    res.status(200).json({
        message: "note created sucessfully",
        note: note
    })
}

async function getNoteById(req, res) {
    const { id } = req.body;
    if (!id) {
        return res.status(401).json({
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
    const { id, newdescription } = req.body;
    if (!id || !newdescription) {
        return res.status(401).json({
            message: "Id and Description is required"
        })
    }
    const note = await noteModel.findByIdAndUpdate(
        id, { $set: { description: newdescription } }
    )
    res.status(200).json({
        message: "Updated successfully",
        note: note
    })
}
async function deleteNoteById(req, res) {
    const { id } = req.body;
    if (!id) {
        return res.status(401).json({
            message: "Id is required"
        })
    }
    const note = await noteModel.findByIdAndDelete(id)
    res.status(200).json({
        message: "Deleted successfully",
        note: note
    })
}

module.exports({
    createNote,
    getNoteById,
    updateNoteById,
    deleteNoteById
})