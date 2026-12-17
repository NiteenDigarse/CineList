
import express from "express";

import {
    getTrendingMovies,
    getPopularMovies,
    getMovieDetails,
    searchMovies,
    getMoviesByGenre
} from "../controllers/movieController.js";

const router = express.Router();

router.get("/trending", getTrendingMovies);
router.get("/popular", getPopularMovies);
router.get("/search", searchMovies);
router.get("/genre/:genre", getMoviesByGenre);
router.get("/:id", getMovieDetails);

export default router;
