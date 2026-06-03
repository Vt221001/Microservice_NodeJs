require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

// app.use("/api/users", userRoutes);
app.use("/", userRoutes);

app.listen(process.env.PORT, () => {
    console.log(
        `User Service Running On Port ${process.env.PORT}`
    );
});