
import Watchlist from "../models/Watchlist.js";

// ========================================
// GET USER WATCHLIST
// GET /api/watchlist
// ========================================

export const getWatchlist = async (req, res) => {
    try {
        let watchlist = await Watchlist.findOne({
            user: req.user.userId,
        });

        if (!watchlist) {
            watchlist = await Watchlist.create({
                user: req.user.userId,
                movies: [],
            });
        }

        return res.status(200).json({
            success: true,
            watchlist: watchlist.movies,
        });
    } catch (error) {
        console.error("Get Watchlist Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch watchlist.",
        });
    }
};

// ========================================
// ADD MOVIE TO WATCHLIST
// POST /api/watchlist
// ========================================

export const addMovie = async (req, res) => {
    try {
        const { movieId, title, year, poster } = req.body;

        if (
            !Number.isSafeInteger(movieId) ||
            movieId <= 0 ||
            typeof title !== "string" ||
            !title.trim() ||
            title.trim().length > 200
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid movie ID and title are required.",
            });
        }

        let watchlist = await Watchlist.findOne({
            user: req.user.userId,
        });

        if (!watchlist) {
            watchlist = new Watchlist({
                user: req.user.userId,
                movies: [],
            });
        }

        const existingMovie = watchlist.movies.find(
            (movie) => movie.movieId === movieId
        );

        if (existingMovie) {
            return res.status(409).json({
                success: false,
                message: "Movie already exists in watchlist.",
            });
        }

        watchlist.movies.push({
            movieId,
            title: title.trim(),
            year:
                Number.isInteger(year) &&
                year > 1800 &&
                year < 2200
                    ? year
                    : null,
            poster:
                typeof poster === "string" &&
                poster.startsWith("https://")
                    ? poster
                    : null,
        });

        await watchlist.save();

        return res.status(201).json({
            success: true,
            message: "Movie added to watchlist.",
            watchlist: watchlist.movies,
        });
    } catch (error) {
        console.error("Add Movie Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to add movie to watchlist.",
        });
    }
};

// ========================================
// REMOVE MOVIE FROM WATCHLIST
// DELETE /api/watchlist/:movieId
// ========================================

export const removeMovie = async (req, res) => {
    try {
        const movieId = Number(req.params.movieId);

        if (!Number.isSafeInteger(movieId) || movieId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid movie ID.",
            });
        }

        const watchlist = await Watchlist.findOne({
            user: req.user.userId,
        });

        if (!watchlist) {
            return res.status(404).json({
                success: false,
                message: "Watchlist not found.",
            });
        }

        const movieExists = watchlist.movies.some(
            (movie) => movie.movieId === movieId
        );

        if (!movieExists) {
            return res.status(404).json({
                success: false,
                message: "Movie not found in watchlist.",
            });
        }

        watchlist.movies = watchlist.movies.filter(
            (movie) => movie.movieId !== movieId
        );

        await watchlist.save();

        return res.status(200).json({
            success: true,
            message: "Movie removed from watchlist.",
            watchlist: watchlist.movies,
        });
    } catch (error) {
        console.error("Remove Movie Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to remove movie from watchlist.",
        });
    }
};

// ========================================
// TOGGLE WATCHED STATUS
// PATCH /api/watchlist/:movieId/watched
// ========================================

export const toggleWatched = async (req, res) => {
    try {
        const movieId = Number(req.params.movieId);

        if (!Number.isSafeInteger(movieId) || movieId <= 0) {
            return res.status(400).json({
                success: false,
                message: "Invalid movie ID.",
            });
        }

        const watchlist = await Watchlist.findOne({
            user: req.user.userId,
        });

        if (!watchlist) {
            return res.status(404).json({
                success: false,
                message: "Watchlist not found.",
            });
        }

        const movie = watchlist.movies.find(
            (item) => item.movieId === movieId
        );

        if (!movie) {
            return res.status(404).json({
                success: false,
                message: "Movie not found in watchlist.",
            });
        }

        movie.watched = !movie.watched;

        await watchlist.save();

        return res.status(200).json({
            success: true,
            message: "Watched status updated.",
            movie,
        });
    } catch (error) {
        console.error("Toggle Watched Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to update watched status.",
        });
    }
};
