
require('dotenv').config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(cors());
app.use(express.json());

connectDB();

// Existing API
app.get("/api/get", (req, res) => {
    res.status(200).json({
        success: true,
        message: "ok sucess"
    });
});

// User routes
app.use("/api/users", userRoutes);

app.listen(5001, () => {
    console.log("server is running on port 5001");
});
