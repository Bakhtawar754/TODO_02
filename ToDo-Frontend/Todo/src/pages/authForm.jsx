import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


export default function AuthForm({ setIsLoggedIn }) {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const handleSubmit = () => {
        if (!username || !password || (!isLogin && !name)) {
            return alert("Please fill all fields");
        }

        if (isLogin) {
            //login api
            axios
                .post("http://localhost:5000/api/auth/login", { username, password })
                .then((res) => {
                    localStorage.setItem("token", res.data.token);
                    setIsLoggedIn(true);
                    navigate("/todos");
                })
                .catch(() => alert("Invalid credentials"));
        } else {
            // SIGNUP API
            axios
                .post("http://localhost:5000/api/auth/signup", { name, username, password })
                .then(() => {
                    alert("Signup successful! Please login.");
                    setIsLogin(true);
                })
                .catch(() => alert("Signup failed"));
        }
    };

    return (

        <div className="auth-page">

            <div className="auth-box">
                <h2>{isLogin ? "Login" : "Signup"}</h2>

                {!isLogin && (
                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                )}

                <input
                    type="text"
                    placeholder="Username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button onClick={handleSubmit}>
                    {isLogin ? "Login" : "Signup"}
                </button>

                <p className="toggle-text">
                    {isLogin ? (
                        <>
                            Don’t have an account?{" "}
                            <span onClick={() => setIsLogin(false)}>Signup</span>
                        </>
                    ) : (
                        <>
                            Already have an account?{" "}
                            <span onClick={() => setIsLogin(true)}>Login</span>
                        </>
                    )}
                </p>
            </div>
        </div>
    );
}

