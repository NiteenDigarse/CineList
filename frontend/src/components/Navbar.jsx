
import "./Navbar.css";

import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();

    function handleLogout() {
        logout();
        navigate("/");
    }

    return (
        <nav className="navbar">
            <div>
                <NavLink to="/" className="logo-link">
                    <h1 className="logo">CineList</h1>
                </NavLink>
            </div>

            <div className="nav-links">
                <NavLink to="/" end>
                    Home
                </NavLink>

                <NavLink to="/discover">
                    Discover
                </NavLink>

                <NavLink to="/watchlist">
                    Watchlist
                </NavLink>

                {isAuthenticated ? (
                    <>
                        <span className="nav-user">
                            Hi, {user?.name}
                        </span>

                        <button
                            type="button"
                            className="nav-logout"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <NavLink to="/login">
                            Login
                        </NavLink>

                        <NavLink to="/register">
                            Register
                        </NavLink>
                    </>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
