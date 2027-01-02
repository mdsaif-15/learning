require("dotenv").config();
const express = require("express");
const App = express();
const cors = require("cors")

const PORT = process.env.PORT || 3000;

App.use(cors({
    origin: "http://localhost:5173",
    withCredentials: true
}))

App.use(express.json());

App.get("/data", (req, res) => {
    res.status(200).json({
        message: "Data fetched successfully",
        data: {
            id: 1,
            name: "Saif",
            gamil: "saif@gamil.com",
            phone: 9131122132,
            password: "saif@21"
        }
    })
})


App.listen(PORT, () => {
    console.log(`The server is running on port ${PORT} `)
})