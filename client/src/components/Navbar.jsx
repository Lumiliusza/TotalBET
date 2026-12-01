
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

function Navbar() {
  const [user, setUser] = useState(null);
  const [loggingOut, setLoggingOut] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const loadUser = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/auth/me",
          { credentials: "include" }
        );

        if (!response.ok) {
          setUser(null);
          return;
        }

        const data = await response.json();
        setUser(data.user || null);
      } catch {
        setUser(null);
      }
    };

    loadUser();

    window.addEventListener("auth-changed", loadUser);

    return () => {
      window.removeEventListener("auth-changed", loadUser);
    };
  }, []);

  const handleLogout = async () => {
    setLoggingOut(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/auth/logout",
        {
          method: "POST",
          credentials: "include"
        }
      );

      if (!response.ok) {
        throw new Error("Nie udało się wylogować.");
      }

      localStorage.removeItem("user");
      setUser(null);

      window.dispatchEvent(new Event("auth-changed"));

      navigate("/");
    } catch (error) {
      alert(error.message || "Błąd wylogowania.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        ROYAL <span>BET</span>
      </Link>

      <div className="nav-links">
        <Link to="/">Strona główna</Link>
        <Link to="/racing">Wyścigi konne</Link>
        <Link to="/about">O autorach</Link>

        {user && (
          <>
            <Link to="/history">Historia</Link>
            <Link to="/account">Konto</Link>
          </>
        )}

        {!user ? (
          <>
            <Link to="/login">Logowanie</Link>
            <Link to="/register">Rejestracja</Link>
          </>
        ) : (
          <button
            className="logout-button"
            onClick={handleLogout}
            disabled={loggingOut}
          >
            {loggingOut ? "Wylogowywanie..." : "Wyloguj się"}
          </button>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
