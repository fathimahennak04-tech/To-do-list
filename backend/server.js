// server.js
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// ✅ Middlewares
app.use(cors({
  origin: "*",   // allow Angular dev server
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: ["Content-Type"]
}));
app.use(express.json()); // replaces bodyParser.json()

// ✅ MySQL Connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // your MySQL username
  password: "root",   // your MySQL password
  database: "todo_db" // your DB name
});

// Check DB connection
db.connect(err => {
  if (err) {
    console.error("❌ Database connection failed:", err);
    process.exit(1);
  } else {
    console.log("✅ Connected to MySQL!");
  }
});

// ✅ Get all tasks
app.get("/tasks", (req, res) => {
  db.query("SELECT * FROM tasks", (err, result) => {
    if (err) {
      console.error("❌ Error fetching tasks:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json(result);
  });
});

// ✅ Add new task
app.post("/tasks", (req, res) => {
  const { name } = req.body;

  if (!name || name.trim() === "") {
    return res.status(400).json({ error: "Task name is required" });
  }

  const sql = "INSERT INTO tasks (name) VALUES (?)";
  db.query(sql, [name], (err, result) => {
    if (err) {
      console.error("❌ Error inserting task:", err);
      return res.status(500).json({ error: "Database error" });
    }
    res.json({ id: result.insertId, name });
  });
});

// ✅ Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Backend running on http://localhost:${PORT}`);
});
