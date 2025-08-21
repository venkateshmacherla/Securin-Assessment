const express = require('express');
const db = require('./db');
const cors = require('cors');
const recipesObj = require('./sample_recipes.json'); // Added for JSON endpoint

const app = express();
app.use(express.json());
app.use(cors());

function allAsync(sql, params) {
    return new Promise((resolve, reject) => {
        db.all(sql, params, (err, rows) => err ? reject(err) : resolve(rows));
    });
}

function getAsync(sql, params) {
    return new Promise((resolve, reject) => {
        db.get(sql, params, (err, row) => err ? reject(err) : resolve(row));
    });
}

// Serve recipes from database
app.get('/api/recipes', async (req, res) => {
    let page = parseInt(req.query.page) || 1;
    let limit = parseInt(req.query.limit) || 10;
    let offset = (page - 1) * limit;

    const totalRow = await getAsync('SELECT COUNT(*) AS count FROM recipes', []);
    const total = totalRow.count;

    const rows = await allAsync(
        `SELECT id, title, cuisine, rating, prep_time, cook_time, total_time, description, nutrients, serves
     FROM recipes
     ORDER BY rating DESC
     LIMIT ? OFFSET ?`, [limit, offset]
    );
    rows.forEach(r => r.nutrients = JSON.parse(r.nutrients));
    res.json({ page, limit, total, data: rows });
});

// Serve recipes from sample_recipes.json as an array
app.get('/api/recipes/json', (req, res) => {
    const recipesArr = Object.values(recipesObj);
    res.json({ data: recipesArr });
});

// Search recipes in database
app.get('/api/recipes/search', async (req, res) => {
    const { calories, title, cuisine, total_time, rating } = req.query;
    let where = [];
    let values = [];

    if (calories) {
        const m = calories.match(/(<=|>=|=|<|>)(\d+)/);
        if (m) {
            where.push(`CAST(json_extract(nutrients, '$.calories') AS INTEGER) ${m[1]} ?`);
            values.push(m[2]);
        }
    }
    if (title) {
        where.push("LOWER(title) LIKE ?");
        values.push(`%${title.toLowerCase()}%`);
    }
    if (cuisine) {
        where.push("LOWER(cuisine) = ?");
        values.push(cuisine.toLowerCase());
    }
    if (total_time) {
        const m = total_time.match(/(<=|>=|=|<|>)(\d+)/);
        if (m) {
            where.push(`total_time ${m[1]} ?`);
            values.push(m[2]);
        }
    }
    if (rating) {
        const m = rating.match(/(<=|>=|=|<|>)(\d+(\.\d+)?)/);
        if (m) {
            where.push(`rating ${m[1]} ?`);
            values.push(m[2]);
        }
    }
    const sqlWhere = where.length ? `WHERE ${where.join(' AND ')}` : "";
    const rows = await allAsync(
        `SELECT id, title, cuisine, rating, prep_time, cook_time, total_time, description, nutrients, serves
     FROM recipes ${sqlWhere} ORDER BY rating DESC`, values
    );
    rows.forEach(r => r.nutrients = JSON.parse(r.nutrients));
    res.json({ data: rows });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`API Server running at http://localhost:${PORT}`));