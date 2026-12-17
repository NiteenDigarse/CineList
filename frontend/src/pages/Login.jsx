
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import "./Login.css";

function Login({ initialMode = "login" }) {
    const [mode, setMode] = useState(initialMode);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { login, register } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    function changeMode(nextMode) {
        setMode(nextMode);
        setError("");
        setPassword("");
    }

    async function handleSubmit(event) {
        event.preventDefault();
        setError("");

        if (mode === "register" && name.trim().length < 2) {
            setError("Please enter your name (at least 2 characters).");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            setError("Please enter a valid email address.");
            return;
        }

        if (mode === "register" && password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (!password) {
            setError("Please enter your password.");
            return;
        }

        try {
            setSubmitting(true);

            if (mode === "register") {
                await register(name.trim(), email.trim(), password);
            } else {
                await login(email.trim(), password);
            }

            const destination = location.state?.from?.pathname || "/";

            navigate(destination, { replace: true });
        } catch (err) {
            setError(err.message || "Authentication failed. Please try again.");
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <main className="auth-page">
            <section className="auth-panel">

                <div className="auth-brand">
                    Cine<span>List</span>
                </div>

                <span className="eyebrow">
                    YOUR MOVIE JOURNEY STARTS HERE
                </span>

                <h1>
                    {mode === "login"
                        ? "Welcome back."
                        : "Create your account."}
                </h1>

                <p className="auth-subtitle">
                    {mode === "login"
                        ? "Sign in to keep your movie world in one place."
                        : "Join CineList and build your personal movie collection."}
                </p>

                <div className="auth-tabs">

                    <button
                        type="button"
                        className={mode === "login" ? "active" : ""}
                        onClick={() => changeMode("login")}
                        disabled={submitting}
                    >
                        Login
                    </button>

                    <button
                        type="button"
                        className={mode === "register" ? "active" : ""}
                        onClick={() => changeMode("register")}
                        disabled={submitting}
                    >
                        Register
                    </button>

                </div>

                <form onSubmit={handleSubmit} className="auth-form">

                    {mode === "register" && (
                        <label>
                            Full Name

                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Your name"
                                autoComplete="name"
                                required
                                minLength={2}
                                maxLength={50}
                            />
                        </label>
                    )}

                    <label>
                        Email Address

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            autoComplete="email"
                            required
                        />
                    </label>

                    <label>
                        Password

                        <div className="password-field">

                            <input
                                type={showPassword ? "text" : "password"}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder={
                                    mode === "login"
                                        ? "Enter your password"
                                        : "At least 8 characters"
                                }
                                autoComplete={
                                    mode === "login"
                                        ? "current-password"
                                        : "new-password"
                                }
                                required
                                minLength={mode === "register" ? 8 : undefined}
                            />

                            <button
                                type="button"
                                onClick={() =>
                                    setShowPassword((value) => !value)
                                }
                            >
                                {showPassword ? "Hide" : "Show"}
                            </button>

                        </div>
                    </label>

                    {error && (
                        <p className="auth-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button
                        className="auth-submit"
                        type="submit"
                        disabled={submitting}
                    >
                        {submitting
                            ? "Please wait..."
                            : mode === "login"
                                ? "Sign In"
                                : "Create Account"}
                    </button>

                </form>

                <p className="auth-note">
                    {mode === "login"
                        ? "Your account is securely authenticated through the CineList backend."
                        : "Your password is securely processed by the CineList backend."}
                </p>

                <Link className="back-home" to="/">
                    ← Back to Home
                </Link>

            </section>
        </main>
    );
}

export default Login;
