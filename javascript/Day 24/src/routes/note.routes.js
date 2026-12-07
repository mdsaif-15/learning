const express = require("express");
const userRouter = express.Router();

const { read,deletemarkAsDone } = require("../controller/note.controller.js");

userRouter.post("/signup", signup);
userRouter.get("/login", login);

module.exports = userRouter;