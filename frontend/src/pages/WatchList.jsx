
import { useEffect, useMemo, useState } from "react";

import MovieCard from "../components/MovieCard";

import { useAuth } from "../context/AuthContext";

import {
    getWatchlist,
    removeFromWatchlist,
    toggleWatched,
} from "../services/watchlistApi";

import "./Watchlist.css";

function Watchlist() {
    const { token } = useAuth();

    const [watchlist, setWatchlist] = useState([]);
    const [filter, setFilter] = useState("all");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [actionMovieId, setActionMovieId] = useState(null);

    // Fetch watchlist from MongoDB
    useEffect(() => {
        const controller = new AbortController();

        async function loadWatchlist() {
            try {
                setLoading(true);
                setError("");

                const movies = await getWatchlist(
                    token,
                    controller.signal
                );

                // Convert backend movieId into frontend id
                const normalizedMovies = movies.map((movie) => ({
                    ...movie,
                    id: movie.movieId,
                }));

                setWatchlist(normalizedMovies);
            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message || "Unable to load watchlist.");
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadWatchlist();

        return () => controller.abort();
    }, [token]);

    // Filter movies
    const visibleMovies = useMemo(() => {
        if (filter === "watched") {
            return watchlist.filter((movie) => movie.watched);
        }

        if (filter === "pending") {
            return watchlist.filter((movie) => !movie.watched);
        }

        return watchlist;
    }, [watchlist, filter]);

    // Remove movie from MongoDB
    async function removeMovie(id) {
        try {
            setActionMovieId(id);
            setError("");

            await removeFromWatchlist(id, token);

            setWatchlist((current) =>
                current.filter((movie) => movie.id !== id)
            );
        } catch (err) {
            setError(err.message || "Unable to remove movie.");
        } finally {
            setActionMovieId(null);
        }
    }

    // Toggle watched status in MongoDB
    async function handleToggleWatched(id) {
        try {
            setActionMovieId(id);
            setError("");

            await toggleWatched(id, token);

            setWatchlist((current) =>
                current.map((movie) =>
                    movie.id === id
                        ? { ...movie, watched: !movie.watched }
                        : movie
                )
            );
        } catch (err) {
            setError(err.message || "Unable to update movie status.");
        } finally {
            setActionMovieId(null);
        }
    }

    const watchedCount = watchlist.filter(
        (movie) => movie.watched
    ).length;

    const pendingCount = watchlist.length - watchedCount;

    return (
        <main className="watchlist-page">

            <header className="watchlist-header">

                <span className="eyebrow">
                    YOUR PERSONAL COLLECTION
                </span>

                <h1>My Watchlist</h1>

                <p>
                    Keep track of the movies you want to watch.
                </p>

            </header>

            {/* Summary */}
            <div className="watchlist-summary">

                <div>
                    <strong>{watchlist.length}</strong>
                    <span>Saved</span>
                </div>

                <div>
                    <strong>{watchedCount}</strong>
                    <span>Watched</span>
                </div>

                <div>
                    <strong>{pendingCount}</strong>
                    <span>To Watch</span>
                </div>

            </div>

            {/* Filters */}
            <div className="watchlist-filters">

                {["all", "pending", "watched"].map((item) => (
                    <button
                        key={item}
                        className={filter === item ? "active" : ""}
                        onClick={() => setFilter(item)}
                        disabled={loading}
                    >
                        {item === "all"
                            ? "All Movies"
                            : item === "pending"
                                ? "To Watch"
                                : "Watched"}
                    </button>
                ))}

            </div>

            {/* Error */}
            {error && (
                <p className="watchlist-error" role="alert">
                    {error}
                </p>
            )}

            {/* Loading */}
            {loading ? (

                <div className="watchlist-empty">
                    <h2>Loading your watchlist...</h2>
                    <p>Please wait while we fetch your movies.</p>
                </div>

            ) : visibleMovies.length === 0 ? (

                <div className="watchlist-empty">
                    <div>🍿</div>

                    <h2>
                        {watchlist.length === 0
                            ? "Your Watchlist is Empty"
                            : "Nothing in this Section"}
                    </h2>

                    <p>
                        {watchlist.length === 0
                            ? "Explore movies and save the ones you want to watch."
                            : "Try another filter to see your movies."}
                    </p>
                </div>

            ) : (

                /* Movie List */
                <div className="watchlist-grid">

                    {visibleMovies.map((movie) => (

                        <div
                            className="watchlist-item"
                            key={movie.id}
                        >

                            <MovieCard
                                movie={movie}
                                isSaved={true}
                                onToggleWatchlist={() =>
                                    removeMovie(movie.id)
                                }
                            />

                            <div className="watchlist-item__actions">

                                <button
                                    onClick={() =>
                                        handleToggleWatched(movie.id)
                                    }
                                    disabled={actionMovieId !== null}
                                >
                                    {actionMovieId === movie.id
                                        ? "Updating..."
                                        : movie.watched
                                            ? "↶ Mark as Unwatched"
                                            : "✓ Mark as Watched"}
                                </button>

                                <button
                                    className="remove-button"
                                    onClick={() =>
                                        removeMovie(movie.id)
                                    }
                                    disabled={actionMovieId !== null}
                                >
                                    Remove
                                </button>

                            </div>

                        </div>

                    ))}

                </div>

            )}

        </main>
    );
}

export default Watchlist;
