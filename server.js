import express from "express";
import mysql from "mysql2";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// Database connection
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

db.connect((err) => {
  if (err) {
    console.error("Database connection failed:", err);
    return;
  }
  console.log("✅ Connected to schoolDB");
});

// Routes

// 1. GET all students
app.get("/students", (req, res) => {
  db.query("SELECT * FROM students", (err, results) => {
    if (err) {
      return res.status(500).json({ error: "Database query failed" });
    }
    res.json(results);
  });
});

// 2. POST a new student
app.post("/students", (req, res) => {
  const { name, age, email, course } = req.body;
  const sql = "INSERT INTO students (name, age, email, course) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, age, email, course], (err, result) => {
    if (err) {
      return res.status(500).json({ error: "Failed to add student" });
    }
    res.json({ message: "Student added successfully", id: result.insertId });
  });
});

// Start server
app.listen(process.env.PORT, () => {
  console.log(`🚀 Server running on http://localhost:${process.env.PORT}`);
});
