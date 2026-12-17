const mysql = require('mysql');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'root',
    database: 'notes_app',
    port: 3306
});

db.connect((err) => {
    if (err) {
        console.error('Nie udało się połączyć z bazą notes_app:', err.message);
        return;
    }
    console.log('Połączono z bazą notes_app.');
});

module.exports = db;