const { set } = require("mongoose");
const userModel = require("./module.js");
const User = async () => {

    // const insertManyUser = await userModel.insertMany([
    //     { name: "Rohan", email: "rohan@gmail.com", password: "1@3124", age: 21 },
    //     //     { name: "Binit", email: "Binit@gmail.com", password: "1@37#$", age: 29 },
    //     //     { name: "Vimal", email: "Vimal@gmail.com", password: "1@*72$", age: 27 },
    //     //     { name: "Sumit", email: "Sumit@gmail.com", password: "1@3&2$", age: 27 }
    // ]);
    // console.log(insertManyUser);


    // const findUserById = await userModel.findById({_id:"6b112d20be831e4cf7ccafe6"});
    // console.log(findUserById)



    // const findUserByIdAndDelete = await userModel.findByIdAndDelete({
    //     _id: "6b112d20be831e4cf7ccafe6"
    // })
    // console.log(findUserByIdAndDelete)



    // const findUserByIdAndUpdete = await userModel.findByIdAndUpdate({
    //     _id: "6b112d20be831e4cf7ccafe7",
    //     age: 21,
    //     new: true
    // })
    // console.log(findUserByIdAndUpdete)


    // const updateOneUser = await userModel.updateOne(
    //     { name: "Binit" },
    //     { $set: { age: 21 } }
    // )
    // console.log(updateOneUser);




    // await user.save();
}
module.exports = User;