const taskModel = require('../models/taskModels');

const index = (req, res) => {
    taskModel.getAllTasks((error, tasks) => {
        if (error) return res.status(500).send('Nie udało się pobrać listy zadań.');
        res.render('pages/index', { Tasks: tasks });
    });
};

const newForm = (req, res) => res.render('pages/new');


const add = (req, res) => {
    const { title, content, status } = req.body;

    taskModel.addTask(title, content, status, (error) => {
        if (error) {
            return res.status(500).send('Nie udało się zapisać zadania.');
        }

        res.redirect('/');
    });
};


const edit = (req, res) => {
    const id = req.params.id;
    const { title, content, status } = req.body;
    taskModel.editTask(id, title, content, status, (error) => {
        if (error) return res.status(500).send('Nie udało się zaktualizować zadania.');
        res.redirect('/');
    });
};

const editForm = (req, res) => {
    taskModel.getTask(req.params.id, (error, rows) => {
        if (error) return res.status(500).send('Nie udało się znaleźć zadania.');
        if (!rows.length) return res.status(404).send('Nie znaleziono takiego zadania.');
        res.render('pages/edit', { task: rows[0] });
    });
};

const deleteTask = (req, res) => {
    taskModel.deleteTask(req.params.id, (error) => {
        if (error) return res.status(500).send('Nie udało się usunąć zadania.');
        res.redirect('/');
    });
};

module.exports = { index, newForm, add, edit, editForm, deleteTask };