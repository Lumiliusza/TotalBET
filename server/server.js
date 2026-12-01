
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const session = require("express-session");

const { initializeDatabase } = require("./database");

const authRoutes = require("./routes/auth");
const accountRoutes = require("./routes/account");

const app = express();

// CORS
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

// JSON
app.use(express.json());

// SESJE
app.use(session({
  secret: process.env.SESSION_SECRET || "development-secret-change-me",
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000
  }
}));

// STRONA TESTOWA API
app.get("/", (req, res) => {
  res.json({
    message: "API działa poprawnie!"
  });
});

// TRASY API
app.use("/api/auth", authRoutes);
app.use("/api/account", accountRoutes);

// URUCHOMIENIE SERWERA
async function startServer() {
  try {
    await initializeDatabase();

    const PORT = process.env.PORT || 5000;

    app.listen(PORT, () => {
      console.log(`Serwer działa na porcie ${PORT}`);
    });

  } catch (error) {
    console.error("Błąd uruchamiania serwera:", error);
    process.exit(1);
  }
}

startServer();
