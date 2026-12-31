require("dotenv").config();
const express = require("express");
const app = express();
const cors = require("cors");
const PORT = process.env.PORT || 5000;
app.use(cors({
    origin: "http://localhost:5173",
    withCredentials: true
}));

app.use(express.json());

app.get("/data", (req, res) => {
    res.status(200).json({
        message: "Course details fetched successfully",
        data: {
            courseName: "Full Stack Development",
            courseDuration: "8 months",
            courseFee: 15000,
            instructor: "Dibyo Banerjee",
        }
    })
})

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})