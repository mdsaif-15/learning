const express = require("express");
const userRouter = express.Router();
const { signup, login } = require("../controller/user.controller.js");

userRouter.post("/signup", signup);
userRouter.get("/login", login);

module.exports = userRouter;