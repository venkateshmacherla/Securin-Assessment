# Recipe App Backend & Frontend

## Overview

This project parses recipe data from a JSON file, stores it in an SQLite database, and exposes a RESTful API for searching and paginating recipes. The frontend displays recipes in a table and supports filtering, pagination, and detail view.

---

## Setup Instructions

### 1. **Clone the Repository**
```sh
git clone <your-repo-url>
cd recipe-app
```

---

### 2. **Backend Setup**

#### a. **Install Dependencies**
```sh
cd backend
npm install sqlite3 express cors
```

#### b. **Create the Database Table**
You can use either method below:

**Method 1: Using SQLite CLI**
```sh
sqlite3 recipes.db < schema.sql
```

**Method 2: Using Node.js**
```sh
node createTable.js
```

#### c. **Import Recipes from JSON**
```sh
node import_recipes.js
```

#### d. **Start the Backend Server**
```sh
node app.js
```
API will run at `http://localhost:5000`.

---

### 3. **Frontend Setup**

#### a. **Install Dependencies**
```sh
cd ../frontend
npm install
```

#### b. **Start the Frontend**
```sh
npm start
```
Frontend will run at `http://localhost:3000`.

---

## API Endpoints

### 1. **Get All Recipes (Paginated & Sorted)**
```
GET /api/recipes?page=1&limit=10
```
Returns a list of recipes sorted by rating (desc).

### 2. **Search Recipes**
```
GET /api/recipes/search?calories=<=400&title=pie&rating=>=4.5
```
Supports filters: calories, title, cuisine, total_time, rating.

### 3. **Get Recipes from JSON**
```
GET /api/recipes/json
```
Returns all recipes from the sample JSON file.

---

## Database Schema

See [`schema.sql`](./backend/schema.sql):

```sql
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
```

---

## Import Script

See [`import_recipes.js`](./backend/import_recipes.js):

- Parses `sample_recipes.json`
- Handles NaN values (sets as NULL)
- Inserts recipes into the database

---

## Frontend Features

- Table with columns: Title, Cuisine, Rating (stars), Total Time, Serves, Continent, Country/State
- Pagination and customizable results per page
- Cell-level filters (uses `/search` API)
- Row click opens detail view (drawer/pull-over) *(implement if missing)*
- Fallback screens for no data/results

---

## API Testing

You can test the API using [Postman](https://www.postman.com/) or `curl`:

**Example: Get all recipes**
```sh
curl "http://localhost:5000/api/recipes?page=1&limit=10"
```

**Example: Search recipes**
```sh
curl "http://localhost:5000/api/recipes/search?title=pie&rating=>=4.5"
```

---

## Notes

- Ensure your `sample_recipes.json` contains all required fields for each recipe.
- If you use a different database, update the schema and import script accordingly.
- For any issues, check the backend logs for errors.

---
