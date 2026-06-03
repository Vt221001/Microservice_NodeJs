const express = require("express");

const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {
    createTodo,
    getMyTodos,
    updateTodo,
    deleteTodo,
} = require("../controllers/todoController");

router.post("/", auth, createTodo);

router.get("/", auth, getMyTodos);

router.put("/:id", auth, updateTodo);

router.delete("/:id", auth, deleteTodo);

module.exports = router;