const Todo = require("../models/Todo");

const createTodo = async (req, res) => {
    try {
        const todo = await Todo.create({
            title: req.body.title,
            description: req.body.description,
            userId: req.user._id,
        });

        res.status(201).json(todo);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};


const getMyTodos = async (req, res) => {
    try {
        const todos = await Todo.find({
            userId: req.user._id,
        });

        res.json(todos);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};



const updateTodo = async (req, res) => {
    try {
        const todo = await Todo.findOneAndUpdate(
            {
                _id: req.params.id,
                userId: req.user._id,
            },
            req.body,
            {
                new: true,
            }
        );

        res.json(todo);
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};


const deleteTodo = async (req, res) => {
    try {
        await Todo.findOneAndDelete({
            _id: req.params.id,
            userId: req.user._id,
        });

        res.json({
            message: "Todo Deleted",
        });
    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};



module.exports = {
    createTodo,
    getMyTodos,
    updateTodo,
    deleteTodo,
};