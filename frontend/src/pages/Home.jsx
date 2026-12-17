
import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

import MovieGrid from "../components/MovieGrid";

import { useAuth } from "../context/AuthContext";

import {
    getTrendingMovies,
    getPopularMovies,
} from "../services/movieApi";

import {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist,
} from "../services/watchlistApi";

import "./Home.css";

function Home() {
    const { token, isAuthenticated } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [trending, setTrending] = useState([]);
    const [popular, setPopular] = useState([]);

    const [watchlist, setWatchlist] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [watchlistError, setWatchlistError] = useState("");

    const [actionMovieId, setActionMovieId] = useState(null);

    // Fetch trending and popular movies
    useEffect(() => {
        const controller = new AbortController();

        async function loadMovies() {
            try {
                setLoading(true);
                setError("");

                const [trendingResults, popularResults] =
                    await Promise.all([
                        getTrendingMovies(controller.signal),
                        getPopularMovies(controller.signal),
                    ]);

                if (!controller.signal.aborted) {
                    setTrending(trendingResults || []);
                    setPopular(popularResults || []);
                }

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(
                        err.message || "Unable to load movies."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadMovies();

        return () => controller.abort();
    }, []);

    // Fetch personal watchlist
    useEffect(() => {
        const controller = new AbortController();

        async function loadWatchlist() {
            if (!isAuthenticated || !token) {
                setWatchlist([]);
                return;
            }

            try {
                setWatchlistError("");

                const data = await getWatchlist(
                    token,
                    controller.signal
                );

                const normalizedMovies = data.map((movie) => ({
                    ...movie,
                    id: movie.movieId,
                }));

                if (!controller.signal.aborted) {
                    setWatchlist(normalizedMovies);
                }

            } catch (err) {
                if (err.name !== "AbortError") {
                    setWatchlistError(
                        err.message || "Unable to load your watchlist."
                    );
                }
            }
        }

        loadWatchlist();

        return () => controller.abort();
    }, [token, isAuthenticated]);

    const featured = trending[0] || popular[0] || null;

    const topRated = [...popular]
        .sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
        .slice(0, 6);

    const trendingMovies = trending.slice(0, 6);

    const watchlistIds = watchlist.map(
        (movie) => movie.id
    );

    // Add or remove movie from MongoDB
    async function toggleWatchlist(movie) {
        if (!isAuthenticated) {
            navigate("/login", {
                state: { from: location },
            });
            return;
        }

        if (actionMovieId !== null) return;

        try {
            setActionMovieId(movie.id);
            setWatchlistError("");

            const isSaved = watchlist.some(
                (item) => item.id === movie.id
            );

            if (isSaved) {
                await removeFromWatchlist(movie.id, token);

                setWatchlist((current) =>
                    current.filter(
                        (item) => item.id !== movie.id
                    )
                );
            } else {
                await addToWatchlist(movie, token);

                setWatchlist((current) => [
                    ...current,
                    {
                        ...movie,
                        watched: false,
                    },
                ]);
            }

        } catch (err) {
            setWatchlistError(
                err.message || "Unable to update your watchlist."
            );
        } finally {
            setActionMovieId(null);
        }
    }

    // Loading state
    if (loading) {
        return (
            <main className="home-page">
                <div className="home-message">
                    <h2>Discovering your next favorite movie...</h2>
                    <p>Please wait while CineList loads movies.</p>
                </div>
            </main>
        );
    }

    // Error state
    if (error && !featured) {
        return (
            <main className="home-page">
                <div className="home-message home-error">
                    <h2>Unable to load movies</h2>
                    <p>{error}</p>
                    <p>
                        Make sure your CineList backend is running.
                    </p>
                </div>
            </main>
        );
    }

    return (
        <main className="home-page">

            {/* Featured Movie */}
            {featured && (
                <section
                    className="hero"
                    style={{
                        backgroundImage: `
                            linear-gradient(
                                90deg,
                                #090909 8%,
                                #090909dd 45%,
                                #09090933
                            ),
                            url(${featured.backdrop || featured.poster})
                        `,
                    }}
                >
                    <div className="hero__content">

                        <span className="eyebrow">
                            CINELIST ORIGINAL COLLECTION
                        </span>

                        <h1>
                            Find your next
                            <br />
                            <span>favorite movie.</span>
                        </h1>

                        <p>
                            {featured.overview ||
                                "Explore movies and discover your next favorite story."}
                        </p>

                        <div className="hero__meta">
                            ★ {featured.rating ?? "N/A"}
                            <span>•</span>
                            {featured.year || "Year unavailable"}
                            <span>•</span>
                            {featured.genres?.length
                                ? featured.genres.slice(0, 2).join(", ")
                                : "Movie"}
                        </div>

                        <div className="hero__actions">

                            <Link
                                className="primary-link"
                                to="/discover"
                            >
                                Explore Movies
                            </Link>

                            <button
                                className="secondary-link"
                                onClick={() => toggleWatchlist(featured)}
                                disabled={actionMovieId !== null}
                            >
                                {actionMovieId === featured.id
                                    ? "Please wait..."
                                    : watchlistIds.includes(featured.id)
                                        ? "✓ In Watchlist"
                                        : "+ Add to Watchlist"}
                            </button>

                        </div>

                    </div>
                </section>
            )}

            {/* Watchlist Error */}
            {watchlistError && (
                <p className="home-watchlist-error" role="alert">
                    {watchlistError}
                </p>
            )}

            {/* Trending */}
            <section className="home-section">

                <div className="section-heading">
                    <div>
                        <span className="eyebrow">
                            WHAT PEOPLE ARE WATCHING
                        </span>

                        <h2>Trending Movies</h2>
                    </div>

                    <Link to="/discover">
                        Explore all →
                    </Link>
                </div>

                {trendingMovies.length > 0 ? (
                    <MovieGrid
                        movies={trendingMovies}
                        watchlistIds={watchlistIds}
                        onToggleWatchlist={toggleWatchlist}
                    />
                ) : (
                    <p className="home-message">
                        No trending movies available right now.
                    </p>
                )}

            </section>

            {/* Top Rated */}
            <section className="home-section">

                <div className="section-heading">
                    <div>
                        <span className="eyebrow">
                            CRITIC & FAN FAVORITES
                        </span>

                        <h2>Top Rated</h2>
                    </div>

                    <Link to="/discover">
                        Discover more →
                    </Link>
                </div>

                {topRated.length > 0 ? (
                    <MovieGrid
                        movies={topRated}
                        watchlistIds={watchlistIds}
                        onToggleWatchlist={toggleWatchlist}
                    />
                ) : (
                    <p className="home-message">
                        No popular movies available right now.
                    </p>
                )}

            </section>

        </main>
    );
}

export default Home;
