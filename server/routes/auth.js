
const express = require("express");
const bcrypt = require("bcryptjs");
const { getDatabase, saveDatabase } = require("../database");

const router = express.Router();

// Pomocnicze pobieranie jednego rekordu
function getOne(sql, params = []) {
  const db = getDatabase();
  const statement = db.prepare(sql);

  try {
    statement.bind(params);

    if (statement.step()) {
      return statement.getAsObject();
    }

    return null;
  } finally {
    statement.free();
  }
}

// REJESTRACJA
router.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (
      typeof username !== "string" ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return res.status(400).json({
        message: "Nieprawidłowe dane."
      });
    }

    const cleanUsername = username.trim();
    const cleanEmail = email.trim().toLowerCase();

    if (cleanUsername.length < 3 || cleanUsername.length > 30) {
      return res.status(400).json({
        message: "Login musi mieć od 3 do 30 znaków."
      });
    }

    if (!/^[a-zA-Z0-9_]+$/.test(cleanUsername)) {
      return res.status(400).json({
        message: "Login może zawierać tylko litery, cyfry i podkreślenia."
      });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return res.status(400).json({
        message: "Podaj poprawny adres e-mail."
      });
    }

    if (password.length < 8 || password.length > 72) {
      return res.status(400).json({
        message: "Hasło musi mieć od 8 do 72 znaków."
      });
    }

    const existingUser = getOne(
      "SELECT id FROM users WHERE username = ? OR email = ?",
      [cleanUsername, cleanEmail]
    );

    if (existingUser) {
      return res.status(409).json({
        message: "Użytkownik o takim loginie lub e-mailu już istnieje."
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const db = getDatabase();

    db.run(
      `INSERT INTO users (username, email, password)
       VALUES (?, ?, ?)`,
      [cleanUsername, cleanEmail, hashedPassword]
    );

    const result = db.exec("SELECT last_insert_rowid() AS id");
    const userId = result[0].values[0][0];

    saveDatabase();

    req.session.userId = userId;

    return res.status(201).json({
      message: "Konto zostało utworzone.",
      user: {
        id: userId,
        username: cleanUsername,
        email: cleanEmail
      }
    });

  } catch (error) {
    console.error("Błąd rejestracji:", error);

    return res.status(500).json({
      message: "Wystąpił błąd podczas rejestracji."
    });
  }
});

// LOGOWANIE
router.post("/login", async (req, res) => {
  try {
    const { identifier, password } = req.body;

    if (
      typeof identifier !== "string" ||
      typeof password !== "string" ||
      !identifier.trim() ||
      !password
    ) {
      return res.status(400).json({
        message: "Podaj login lub e-mail oraz hasło."
      });
    }

    const value = identifier.trim();

    const user = getOne(
      `SELECT id, username, email, password, balance
       FROM users
       WHERE username = ? COLLATE NOCASE
       OR email = ? COLLATE NOCASE`,
      [value, value]
    );

    if (!user) {
      return res.status(401).json({
        message: "Nieprawidłowy login lub hasło."
      });
    }

    const passwordMatches = await bcrypt.compare(
      password,
      user.password
    );

    if (!passwordMatches) {
      return res.status(401).json({
        message: "Nieprawidłowy login lub hasło."
      });
    }

    // Odświeżenie sesji po zalogowaniu
    req.session.regenerate((error) => {
      if (error) {
        console.error(error);

        return res.status(500).json({
          message: "Nie udało się rozpocząć sesji."
        });
      }

      req.session.userId = user.id;

      req.session.save((saveError) => {
        if (saveError) {
          return res.status(500).json({
            message: "Nie udało się zapisać sesji."
          });
        }

        return res.json({
          message: "Zalogowano pomyślnie.",
          user: {
            id: user.id,
            username: user.username,
            email: user.email,
            balance: user.balance
          }
        });
      });
    });

  } catch (error) {
    console.error("Błąd logowania:", error);

    return res.status(500).json({
      message: "Wystąpił błąd podczas logowania."
    });
  }
});

// SPRAWDZANIE ZALOGOWANEGO UŻYTKOWNIKA
router.get("/me", (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        message: "Nie jesteś zalogowany."
      });
    }

    const user = getOne(
      `SELECT id, username, email, balance, created_at
       FROM users WHERE id = ?`,
      [req.session.userId]
    );

    if (!user) {
      return res.status(401).json({
        message: "Użytkownik nie istnieje."
      });
    }

    return res.json({ user });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: "Błąd pobierania danych użytkownika."
    });
  }
});

// WYLOGOWANIE
router.post("/logout", (req, res) => {
  req.session.destroy((error) => {
    if (error) {
      return res.status(500).json({
        message: "Nie udało się wylogować."
      });
    }

    res.clearCookie("connect.sid");

    return res.json({
      message: "Wylogowano pomyślnie."
    });
  });
});

module.exports = router;
