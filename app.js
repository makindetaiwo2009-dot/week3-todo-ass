require("dotenv").config();

const express = require('express');

const app = express();

// Body parsing middleware
app.use(express.json()); //parse json body

let todos = [
{id: 1, task: 'LEARN NODE JS', completed: false},
{id: 2, task: 'BUILD CRUD API', completed: false},
{id: 3, task: 'FORK WEEK3 REPO', completed: true},
{id: 4, task: 'VALIDATE POSTMAN', completed: true},
];
// GET All - Read
app.get('/todos', (req, res) => {
    res.status(200).json(todos); //Send array as
});
//POST New - Create
app.post('/todos', (req, res) => {
    const newTodo = { id: todos.length + 1, ...req.body }; // Auto ID
    todos.push(newTodo);
    res.status(201).json(newTodo); //Echo back
    });


    // PATCH UPDATE = Partia
app.patch('/todos/:id', (req, res) => {
const todo = todos.find((t) => t.id === parseInt(req.params.id)); //Array find()
if (!todo)return res.status(404).json({message: 'Todo not found'});
object.assign (todo.req.body); //Merge e.g (Complete: true)
req.status(202).json(todo);
});

// DELETE: REMOVE
app.delete('todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLenght = todos.length;
    todos = todos.filter ((t) => t.id !== id); // Array filter() = non-descriptive
    if (todos.length === intiallenght)
        return res.status(404).json({error: 'Not found'});
    res.status(204).send(); // Silent success
});

app.use((err, req, res, next) => {
    res.status(500).json({error: 'Server error!'});
});

const PORT = process.env.PORT || 3000


app.listen(PORT, () => {
    console.log(`App is listening on port $(PORT)`)
});