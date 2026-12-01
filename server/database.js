
const initSqlJs = require("sql.js");
const fs = require("fs");
const path = require("path");

const DB_PATH = path.join(__dirname, "database.sqlite");

let db;

async function initializeDatabase() {
  const SQL = await initSqlJs();

  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
  } else {
    db = new SQL.Database();
  }

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      email TEXT NOT NULL UNIQUE,
      password TEXT NOT NULL,
      balance REAL NOT NULL DEFAULT 1000,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS bets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      event_name TEXT NOT NULL,
      selection TEXT NOT NULL,
      stake REAL NOT NULL,
      odds REAL NOT NULL,
      potential_win REAL NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id)
    )
  `);

  saveDatabase();

  console.log("Baza danych została uruchomiona.");

  return db;
}

function saveDatabase() {
  if (!db) return;

  const data = db.export();
  fs.writeFileSync(DB_PATH, Buffer.from(data));
}

function getDatabase() {
  if (!db) {
    throw new Error("Baza danych nie została zainicjalizowana.");
  }

  return db;
}

module.exports = {
  initializeDatabase,
  getDatabase,
  saveDatabase
};
