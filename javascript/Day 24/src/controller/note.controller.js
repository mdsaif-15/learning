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