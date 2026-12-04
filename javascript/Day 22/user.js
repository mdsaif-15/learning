const userModel = require("userModel")

const runUser = async () => {
    const user = new userModel({
        name: "Ramiz",
        email: "ramiz@gmail.com",
        password: "123456",
        age: 20,
    });
    await user.save();
    console.log("User saved!");
};