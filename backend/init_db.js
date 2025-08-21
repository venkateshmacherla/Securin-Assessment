const db = require('./db');

const schema = `
CREATE TABLE IF NOT EXISTS recipes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  cuisine TEXT,
  title TEXT,
  rating REAL,
  prep_time INTEGER,
  cook_time INTEGER,
  total_time INTEGER,
  description TEXT,
  nutrients TEXT,
  serves TEXT
);
`;

db.exec(schema, (err) => {
    if (err) {
        console.error('Error creating table:', err.message);
    } else {
        console.log('Database initialized.');
    }
    process.exit();
});
