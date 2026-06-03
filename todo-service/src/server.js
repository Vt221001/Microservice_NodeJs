require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const todoRoutes = require("./routes/todoRoutes");

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

// app.use("/api/todos", todoRoutes);
app.use("/", todoRoutes);


app.listen(process.env.PORT, () => {
    console.log(
        `Todo Service Running On ${process.env.PORT}`
    );
});