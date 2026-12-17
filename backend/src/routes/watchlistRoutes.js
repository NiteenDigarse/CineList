
import express from "express";

import { protect } from "../middleware/authMiddleware.js";

import {
    getWatchlist,
    addMovie,
    removeMovie,
    toggleWatched
} from "../controllers/watchlistController.js";

const router = express.Router();

// All watchlist routes are protected
router.use(protect);

// Get user's watchlist
router.get("/", getWatchlist);

// Add movie
router.post("/", addMovie);

// Remove movie
router.delete("/:movieId", removeMovie);

// Toggle watched status
router.patch("/:movieId/watched", toggleWatched);

export default router;


