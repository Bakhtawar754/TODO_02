import React from "react";
import { Link } from "react-router-dom";


export default function Navbar({ isLoggedIn, onLogout }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <span className="logo">📝 Todo</span>
      </div>

      <div className="nav-right">
        {isLoggedIn ? (
          <>
            <Link to="/todos" className="nav-link">My Todos</Link>
            <button className="logout-btn" onClick={onLogout}>
              Logout
            </button>
          </>
        ) : (
          <Link to="/" className="login-btn">Login</Link>
        )}
      </div>
    </nav>
  );
}
