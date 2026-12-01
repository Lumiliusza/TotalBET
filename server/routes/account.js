
const express = require("express");
const { getDatabase } = require("../database");

const router = express.Router();

function getRows(sql, params = []) {
  const db = getDatabase();
  const statement = db.prepare(sql);
  const rows = [];

  try {
    statement.bind(params);

    while (statement.step()) {
      rows.push(statement.getAsObject());
    }

    return rows;
  } finally {
    statement.free();
  }
}

router.get("/summary", (req, res) => {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        message: "Musisz się zalogować."
      });
    }

    const userId = req.session.userId;

    const users = getRows(
      `SELECT id, username, email, balance, created_at
       FROM users WHERE id = ?`,
      [userId]
    );

    if (!users.length) {
      return res.status(404).json({
        message: "Nie znaleziono użytkownika."
      });
    }

    const stats = getRows(
      `SELECT
        COUNT(*) AS totalBets,
        COALESCE(SUM(stake), 0) AS totalStake,
        COALESCE(SUM(
          CASE WHEN status = 'pending'
          THEN potential_win ELSE 0 END
        ), 0) AS potentialWin
       FROM bets WHERE user_id = ?`,
      [userId]
    )[0];

    const recentBets = getRows(
      `SELECT id, event_name, selection, stake,
              odds, potential_win, status, created_at
       FROM bets
       WHERE user_id = ?
       ORDER BY id DESC
       LIMIT 10`,
      [userId]
    );

    const user = users[0];

    res.json({
      user,
      stats,
      recentBets,
      chart: [
        {
          date: "Aktualnie",
          balance: Number(user.balance)
        }
      ]
    });

  } catch (error) {
    console.error("Błąd pobierania konta:", error);

    res.status(500).json({
      message: "Nie udało się pobrać danych konta."
    });
  }
});

module.exports = router;
