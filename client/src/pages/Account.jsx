
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from "recharts";

import "./Account.css";

const API = "http://localhost:5000/api/account/summary";

const money = (value) =>
  new Intl.NumberFormat("pl-PL", {
    style: "currency",
    currency: "PLN"
  }).format(Number(value) || 0);

function Account() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadAccount() {
      try {
        const response = await fetch(API, {
          credentials: "include"
        });

        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Nie udało się pobrać konta.");
        }

        setData(result);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }

    loadAccount();
  }, []);

  if (loading) {
    return <div className="account-message">Ładowanie konta...</div>;
  }

  if (error) {
    return <div className="account-message account-error">{error}</div>;
  }

  if (!data) return null;

  const { user, stats, recentBets, chart } = data;

  return (
    <div className="account-page">
      <div className="account-header">
        <div>
          <span className="account-eyebrow">ROYAL BET / PANEL UŻYTKOWNIKA</span>
          <h1>Moje konto</h1>
          <p>Witaj ponownie, {user.username}!</p>
        </div>

        <div className="account-avatar">
          {user.username.charAt(0).toUpperCase()}
        </div>
      </div>

      <div className="account-balance-card">
        <div>
          <span>AKTUALNE SALDO</span>
          <h2>{money(user.balance)}</h2>
          <p>Twoje aktualne środki na koncie</p>
        </div>
        <div className="balance-crown">♛</div>
      </div>

      <div className="account-stats">
        <div className="stat-card">
          <span>LICZBA ZAKŁADÓW</span>
          <h3>{stats.totalBets}</h3>
          <small>Wszystkie zakłady</small>
        </div>

        <div className="stat-card">
          <span>ŁĄCZNA STAWKA</span>
          <h3>{money(stats.totalStake)}</h3>
          <small>Suma postawionych środków</small>
        </div>

        <div className="stat-card">
          <span>POTENCJALNA WYGRANA</span>
          <h3>{money(stats.potentialWin)}</h3>
          <small>Zakłady oczekujące</small>
        </div>
      </div>

      <section className="account-panel">
        <div className="panel-heading">
          <div>
            <h2>Stan finansowy</h2>
            <p>Aktualna wartość Twojego konta</p>
          </div>
          <span className="chart-badge">AKTUALNE SALDO</span>
        </div>

        <div className="account-chart">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chart}>
              <defs>
                <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#d4af57" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#d4af57" stopOpacity={0.02} />
                </linearGradient>
              </defs>

              <CartesianGrid strokeDasharray="3 3" stroke="#333" />

              <XAxis dataKey="date" stroke="#999" />
              <YAxis stroke="#999" />

              <Tooltip
                formatter={(value) => [money(value), "Saldo"]}
                contentStyle={{
                  background: "#202020",
                  border: "1px solid #b99445",
                  borderRadius: "8px",
                  color: "#fff"
                }}
              />

              <Area
                type="monotone"
                dataKey="balance"
                stroke="#d4af57"
                strokeWidth={3}
                fill="url(#goldGradient)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <p className="chart-note">
          Wykres pokazuje aktualne saldo. Historia zmian będzie dostępna
          po wdrożeniu rejestrowania operacji finansowych.
        </p>
      </section>

      <section className="account-panel">
        <div className="panel-heading">
          <div>
            <h2>Ostatnie zakłady</h2>
            <p>Twoja ostatnia aktywność</p>
          </div>
        </div>

        {recentBets.length === 0 ? (
          <p className="empty-bets">
            Nie masz jeszcze żadnych zakładów.
          </p>
        ) : (
          <div className="bets-table-wrapper">
            <table className="bets-table">
              <thead>
                <tr>
                  <th>Wydarzenie</th>
                  <th>Wybór</th>
                  <th>Stawka</th>
                  <th>Kurs</th>
                  <th>Potencjalna wygrana</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {recentBets.map((bet) => (
                  <tr key={bet.id}>
                    <td>{bet.event_name}</td>
                    <td>{bet.selection}</td>
                    <td>{money(bet.stake)}</td>
                    <td>{bet.odds}</td>
                    <td>{money(bet.potential_win)}</td>
                    <td>
                      <span className={`bet-status ${bet.status}`}>
                        {bet.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="account-panel account-details">
        <h2>Dane użytkownika</h2>
        <p><span>Login:</span> {user.username}</p>
        <p><span>E-mail:</span> {user.email}</p>
        <p>
          <span>Data utworzenia konta:</span>{" "}
          {user.created_at
            ? new Date(user.created_at + "Z").toLocaleDateString("pl-PL")
            : "Brak danych"}
        </p>
      </section>
    </div>
  );
}

export default Account;
