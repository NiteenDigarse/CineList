
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

import { genres } from "../data/movies";
import MovieGrid from "../components/MovieGrid";

import { useAuth } from "../context/AuthContext";

import {
    getWatchlist,
    addToWatchlist,
    removeFromWatchlist,
} from "../services/watchlistApi";

import {
    searchMovies,
    getPopularMovies,
    getMoviesByGenre,
} from "../services/movieApi";

import "./Discover.css";

// Normalize genre names for matching
function normalizeGenre(value) {
    return value
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");
}

function Discover() {
    const { token, isAuthenticated } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [search, setSearch] = useState("");
    const [genre, setGenre] = useState("All");
    const [sort, setSort] = useState("popular");

    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [watchlist, setWatchlist] = useState([]);
    const [watchlistLoading, setWatchlistLoading] = useState(false);
    const [watchlistError, setWatchlistError] = useState("");
    const [actionMovieId, setActionMovieId] = useState(null);

    // Watchlist IDs
    const watchlistIds = watchlist.map(
        (movie) => movie.id
    );

    // Fetch movies from backend
    useEffect(() => {
        const controller = new AbortController();

        const timeoutId = setTimeout(async () => {
            try {
                setLoading(true);
                setError("");

                const query = search.trim();

                let results;

                if (query) {
                    results = await searchMovies(
                        query,
                        1,
                        20,
                        controller.signal
                    );
                } else if (genre !== "All") {
                    results = await getMoviesByGenre(
                        genre,
                        1,
                        20,
                        controller.signal
                    );
                } else {
                    results = await getPopularMovies(
                        controller.signal
                    );
                }

                setMovies(results || []);

            } catch (err) {
                if (err.name !== "AbortError") {
                    setError(err.message || "Unable to fetch movies.");
                    setMovies([]);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }, search.trim() ? 400 : 0);

        return () => {
            clearTimeout(timeoutId);
            controller.abort();
        };
    }, [search, genre]);

    // Fetch personal watchlist when authenticated
    useEffect(() => {
        const controller = new AbortController();

        async function loadWatchlist() {
            if (!isAuthenticated || !token) {
                setWatchlist([]);
                setWatchlistLoading(false);
                return;
            }

            try {
                setWatchlistLoading(true);
                setWatchlistError("");

                const data = await getWatchlist(
                    token,
                    controller.signal
                );

                const normalizedMovies = data.map((movie) => ({
                    ...movie,
                    id: movie.movieId,
                }));

                setWatchlist(normalizedMovies);

            } catch (err) {
                if (err.name !== "AbortError") {
                    setWatchlistError(
                        err.message || "Unable to load your watchlist."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setWatchlistLoading(false);
                }
            }
        }

        loadWatchlist();

        return () => controller.abort();
    }, [token, isAuthenticated]);

    // Filter and sort movies
    const filteredMovies = useMemo(() => {
        let result = [...movies];

        if (genre !== "All") {
            result = result.filter((movie) => {
                const movieGenres = movie.genres || [];

                return movieGenres.some(
                    (item) =>
                        normalizeGenre(item) ===
                        normalizeGenre(genre)
                );
            });
        }

        if (sort === "rating") {
            result.sort(
                (a, b) =>
                    (b.rating ?? 0) - (a.rating ?? 0)
            );
        }

        if (sort === "year") {
            result.sort(
                (a, b) =>
                    (b.year ?? 0) - (a.year ?? 0)
            );
        }

        if (sort === "title") {
            result.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        return result;
    }, [movies, genre, sort]);

    // Add or remove movie from MongoDB watchlist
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

    return (
        <main className="discover-page">

            {/* Page Header */}
            <header className="discover-header">

                <span className="eyebrow">
                    YOUR NEXT MOVIE STARTS HERE
                </span>

                <h1>Discover Movies</h1>

                <p>
                    Search, explore genres and find
                    something worth watching.
                </p>

            </header>

            {/* Search and Filters */}
            <section className="discover-controls">

                <input
                    type="search"
                    value={search}
                    onChange={(event) =>
                        setSearch(event.target.value)
                    }
                    placeholder="Search by movie title..."
                    aria-label="Search movies"
                />

                <select
                    value={genre}
                    onChange={(event) =>
                        setGenre(event.target.value)
                    }
                    aria-label="Filter by genre"
                >
                    {genres.map((item) => (
                        <option key={item} value={item}>
                            {item === "All"
                                ? "All genres"
                                : item
                                    .split("-")
                                    .map(
                                        (word) =>
                                            word.charAt(0).toUpperCase() +
                                            word.slice(1)
                                    )
                                    .join(" ")}
                        </option>
                    ))}
                </select>

                <select
                    value={sort}
                    onChange={(event) =>
                        setSort(event.target.value)
                    }
                    aria-label="Sort movies"
                >
                    <option value="popular">
                        Default order
                    </option>

                    <option value="rating">
                        Highest rated
                    </option>

                    <option value="year">
                        Newest first
                    </option>

                    <option value="title">
                        Title A-Z
                    </option>
                </select>

            </section>

            {/* Results Heading */}
            <div className="discover-results-heading">

                <h2>
                    {search.trim() || genre !== "All"
                        ? "Search Results"
                        : "Explore All Movies"}
                </h2>

                <span>
                    {filteredMovies.length} movies
                </span>

            </div>

            {/* Watchlist Error */}
            {watchlistError && (
                <p className="discover-error" role="alert">
                    {watchlistError}
                </p>
            )}

            {/* Watchlist Loading */}
            {watchlistLoading && (
                <p className="discover-message">
                    Loading your personal watchlist...
                </p>
            )}

            {/* Loading, Error and Results */}
            {loading ? (

                <p className="discover-message">
                    Loading movies...
                </p>

            ) : error ? (

                <div className="discover-error">
                    <p>{error}</p>

                    <p>
                        Make sure your CineList backend
                        is running.
                    </p>
                </div>

            ) : (

                <MovieGrid
                    movies={filteredMovies}
                    watchlistIds={watchlistIds}
                    onToggleWatchlist={toggleWatchlist}
                />

            )}

        </main>
    );
}

export default Discover;
