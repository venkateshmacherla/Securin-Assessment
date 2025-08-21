const sqlite3 = require('sqlite3').verbose();
const db = new sqlite3.Database('./recipes.db');
const recipesObj = require('./sample_recipes.json');
const recipesArr = Object.values(recipesObj);

function parseNumber(val) {
    if (val === undefined || val === null || isNaN(Number(val)) || val === "NaN") return null;
    return Number(val);
}

db.serialize(() => {
    recipesArr.forEach((r, idx) => {
        // Check for required fields
        if (!r.title || !r.cuisine) {
            console.warn(`Skipping record ${idx}: missing title or cuisine`);
            return;
        }
        db.run(
            `INSERT INTO recipes (title, cuisine, rating, prep_time, cook_time, total_time, description, nutrients, serves)
             VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                r.title || null,
                r.cuisine || null,
                parseNumber(r.rating),
                parseNumber(r.prep_time),
                parseNumber(r.cook_time),
                parseNumber(r.total_time),
                r.description || null,
                r.nutrients ? JSON.stringify(r.nutrients) : null,
                r.serves || null
            ]
        );
    });
    console.log('Import complete.');
    db.close();
});