const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./recipe.db'); // DB file

module.exports = db;
