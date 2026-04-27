// server.js
const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');

const app = express();
app.use(bodyParser.json());

// Database connection using environment variables from Render
const db = new Pool({
  host: process.env.DB_HOST,      // Supabase host
  user: process.env.DB_USER,      // usually "postgres"
  password: process.env.DB_PASS,  // your Supabase password
  database: process.env.DB_NAME,  // usually "postgres"
  port: process.env.DB_PORT || 5432,
  ssl: { rejectUnauthorized: false } // Supabase requires SSL
});

// Test database connection
db.connect()
  .then(() => console.log('✅ Connected to Supabase Postgres'))
  .catch(err => console.error('❌ Database connection failed:', err));

// Root route
app.get('/', (req, res) => {
  res.send('MTTech Portal is running with Supabase!');
});

// Example route to fetch services table data
app.get('/services', async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM services'); 
    res.json(result.rows);
  } catch (err) {
    console.error('Error fetching services:', err);
    res.status(500).send('Database error');
  }
});

// Render requires process.env.PORT
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
