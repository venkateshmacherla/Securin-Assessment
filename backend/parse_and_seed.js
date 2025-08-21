const fs = require('fs');
const db = require('./db');

function runAsync(sql, params) {
    return new Promise((resolve, reject) => {
        db.run(sql, params, function (err) {
            if (err) reject(err);
            else resolve(this);
        });
    });
}

(async function seed() {
    const data = JSON.parse(fs.readFileSync('sample_recipes.json', 'utf8'));
    for (const recipe of data) {
        const rating = isNaN(parseFloat(recipe.rating)) ? null : parseFloat(recipe.rating);
        const prep_time = isNaN(parseInt(recipe.prep_time)) ? null : parseInt(recipe.prep_time);
        const cook_time = isNaN(parseInt(recipe.cook_time)) ? null : parseInt(recipe.cook_time);
        const total_time = isNaN(parseInt(recipe.total_time)) ? null : parseInt(recipe.total_time);

        await runAsync(
            `INSERT INTO recipes (cuisine, title, rating, prep_time, cook_time, total_time, description, nutrients, serves)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
            [
                recipe.cuisine,
                recipe.title,
                rating,
                prep_time,
                cook_time,
                total_time,
                recipe.description,
                JSON.stringify(recipe.nutrients),
                recipe.serves,
            ]
        );
    }
    console.log('Seeding done.');
    process.exit();
})();
