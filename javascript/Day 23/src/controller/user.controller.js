const userModel = require("../models/user.model.js");

async function signup(req, res) {
    const { name, email, password } = req.body;

    const user = await userModel.create({
        name: name,
        email: email,
        password: password
    });

    res.status(201).json({
        message: "signUp successfull",
        user: user
    });
}
async function login(req, res) {
    const { email, password } = req.body;

    const user = await userModel.findOne({ email });

    if (!user) {
        res.status(401).json({
            message: "User Not Found",
        });
    }
    if (user.password !== password) {
        res.status(401).json({
            message: "Invalid Credentials",
        });
    }
    res.status(200).json({
        message: "Login Successfull",
        user: user
    });
}
module.exports = {
    signup,
    login
}