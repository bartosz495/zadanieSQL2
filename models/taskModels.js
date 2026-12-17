const db = require('../data/connection');

const getAllTasks = (callback) => {
    db.query('SELECT * FROM notes ORDER BY id DESC', callback);
};


const addTask = (title, content, status, callback) => {
    const query = 'INSERT INTO notes (title, content, status) VALUES (?, ?, ?)';

    db.query(
        query,
        [title, content, status || 'do zrobienia'],
        callback
    );
};


const editTask = (id, title, content, status, callback) => {
    const query = 'UPDATE notes SET title = ?, content = ?, status = ? WHERE id = ?';
    db.query(query, [title, content, status, id], callback);
};

const deleteTask = (id, callback) => {
    db.query('DELETE FROM notes WHERE id = ?', [id], callback);
};

const getTask = (id, callback) => {
    db.query('SELECT * FROM notes WHERE id = ?', [Number.parseInt(id, 10)], callback);
};

module.exports = { getAllTasks, addTask, editTask, deleteTask, getTask };