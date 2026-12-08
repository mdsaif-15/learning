const mongoose = require("mongoose");

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true,
    },
    marksAsDone: {
        type: Boolean,
        default: false
    },
});

const noteModel = mongoose.model("note", noteSchema);

module.exports = noteModel;