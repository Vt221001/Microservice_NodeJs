require("dotenv").config();

const express = require("express");
const cors = require("cors");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();

app.use(cors());

app.use(
    "/api/users",
    (req, res, next) => {
        console.log("Gateway Hit:", req.method, req.originalUrl);
        next();
    },
    createProxyMiddleware({
        target: process.env.USER_SERVICE,
        changeOrigin: true,
    })
);

app.use(
    "/api/todos",
    createProxyMiddleware({
        target: process.env.TODO_SERVICE,
        changeOrigin: true,
    })
);

app.listen(process.env.PORT, () => {
    console.log(`Gateway Running On ${process.env.PORT}`);
});