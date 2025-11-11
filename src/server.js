import express from "express";
import cors from "cors";
import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import pkg from "pg";
import { jobs } from "./db/schema.js"; 
import { eq } from "drizzle-orm";

const { Pool } = pkg;

// Load environment variables
const { PORT, DATABASE_URL } = process.env;

// Initialize Express app
const app = express();
app.use(cors());
app.use(express.json());

// Connect to Neon (PostgreSQL)
const pool = new Pool({
  connectionString: DATABASE_URL,
});
export const db = drizzle(pool);

app.get("/", (req, res) => {
  res.send("🚀 Backend connected successfully to Neon Database!");
});


app.get("/jobs", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM jobs");
    res.json(result.rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch jobs" });
  }
});


app.post("/jobs", async (req, res) => {
  const { title, company, location, salary, description, postedBy } = req.body;
  try {
    const result = await pool.query(
      "INSERT INTO jobs (title, company, location, salary, description, posted_by) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
      [title, company, location, salary, description, postedBy]
    );
    res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to create job" });
  }
});

// Start the server
app.listen(PORT || 5000, () => {
  console.log(` Server running on port ${PORT || 5000}`);
});
