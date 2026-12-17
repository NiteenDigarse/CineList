
import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useState,
} from "react";

import { apiRequest } from "../services/api";

const AuthContext = createContext(null);

const TOKEN_KEY = "cinelist_token";

export function AuthProvider({ children }) {
    const [token, setToken] = useState(
        () => localStorage.getItem(TOKEN_KEY)
    );

    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const login = useCallback(async (email, password) => {
        const data = await apiRequest("/auth/login", {
            method: "POST",
            body: { email, password },
        });

        if (!data.token) {
            throw new Error("Login failed. Authentication token missing.");
        }

        localStorage.setItem(TOKEN_KEY, data.token);

        setToken(data.token);
        setUser(data.user);

        return data.user;
    }, []);

    const register = useCallback(async (name, email, password) => {
        await apiRequest("/auth/register", {
            method: "POST",
            body: { name, email, password },
        });

        // Registration endpoint does not return a JWT.
        // Login after successful registration.
        return login(email, password);
    }, [login]);

    const logout = useCallback(() => {
        localStorage.removeItem(TOKEN_KEY);
        setToken(null);
        setUser(null);
    }, []);

    const refreshUser = useCallback(async () => {
        if (!token) {
            setUser(null);
            return null;
        }

        const data = await apiRequest("/auth/me", {
            token,
        });

        setUser(data.user);
        return data.user;
    }, [token]);

    useEffect(() => {
        let active = true;

        async function loadUser() {
            if (!token) {
                if (active) {
                    setUser(null);
                    setLoading(false);
                }
                return;
            }

            try {
                const data = await apiRequest("/auth/me", {
                    token,
                });

                if (active) {
                    setUser(data.user);
                }
            } catch (error) {
                localStorage.removeItem(TOKEN_KEY);

                if (active) {
                    setToken(null);
                    setUser(null);
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        }

        setLoading(true);
        loadUser();

        return () => {
            active = false;
        };
    }, [token]);

    const value = {
        user,
        token,
        loading,
        isAuthenticated: Boolean(user && token),
        login,
        register,
        logout,
        refreshUser,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside an AuthProvider."
        );
    }

    return context;
}
