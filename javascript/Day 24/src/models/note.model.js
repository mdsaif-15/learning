const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title: {
        typeof: String,
        required: true
    },
    description: {
        typeof: String,
        required: true
    },
    marksAsDone: {
        typeof: Boolean,
        default: false
    },
});

const noteModel = mongoose.model("note", noteSchema);

module.exports = noteModel;