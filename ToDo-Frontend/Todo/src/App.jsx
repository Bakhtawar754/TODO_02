import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import AuthForm from "./pages/authForm";
import Todo from "./pages/todo";


export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
  };

  return (
    <Router>
      <Navbar isLoggedIn={isLoggedIn} onLogout={handleLogout} />

      <Routes>
        <Route path="/" element={<AuthForm setIsLoggedIn={setIsLoggedIn} />} />
        <Route path="/todos" element={isLoggedIn ? <Todo /> : <AuthForm setIsLoggedIn={setIsLoggedIn} />} />
      </Routes>
    </Router>
  );
}
