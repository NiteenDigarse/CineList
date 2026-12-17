
import { URLSearchParams } from "node:url";

import { traktFetch } from "../config/trakt.js";
import { getMovieArtwork } from "../config/fanart.js";

// ========================================
// ADD ARTWORK TO MOVIES
// ========================================

async function addMovieArtwork(movies) {
    const enrichedMovies = [];

    for (let i = 0; i < movies.length; i += 5) {
        const batch = movies.slice(i, i + 5);

        const results = await Promise.all(
            batch.map(async (movie) => {
                try {
                    const artwork = await getMovieArtwork(
                        movie.tmdbId
                    );

                    return {
                        ...movie,
                        poster: artwork.poster,
                        backdrop: artwork.backdrop,
                    };
                } catch (error) {
                    console.error(
                        `Artwork error for ${movie.title}:`,
                        error.message
                    );

                    return movie;
                }
            })
        );

        enrichedMovies.push(...results);
    }

    return enrichedMovies;
}

// ========================================
// COMMON MOVIE FORMAT
// ========================================

function formatMovie(movie, watchers = null) {
    return {
        id: movie.ids?.trakt,
        title: movie.title,
        year: movie.year ?? null,
        rating: movie.rating ?? null,
        votes: movie.votes ?? null,
        watchers,

        overview: movie.overview ?? null,
        tagline: movie.tagline ?? null,
        runtime: movie.runtime ?? null,

        genres: movie.genres ?? [],
        certification: movie.certification ?? null,

        releaseDate: movie.released ?? null,
        trailer: movie.trailer ?? null,
        homepage: movie.homepage ?? null,

        poster: null,
        backdrop: null,

        imdbId: movie.ids?.imdb ?? null,
        tmdbId: movie.ids?.tmdb ?? null,
    };
}

// ========================================
// GET TRENDING MOVIES
// GET /api/movies/trending
// ========================================

export async function getTrendingMovies(req, res) {
    try {
        const data = await traktFetch(
            "/movies/trending?extended=full"
        );

        const formattedMovies = data.map((item) =>
            formatMovie(item.movie, item.watchers)
        );

        const movies = await addMovieArtwork(formattedMovies);

        return res.status(200).json({
            success: true,
            count: movies.length,
            results: movies,
        });
    } catch (error) {
        console.error("Trending Movies Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch trending movies.",
        });
    }
}

// ========================================
// GET POPULAR MOVIES
// GET /api/movies/popular
// ========================================

export async function getPopularMovies(req, res) {
    try {
        const data = await traktFetch(
            "/movies/popular?extended=full"
        );

        const formattedMovies = data.map((movie) =>
            formatMovie(movie)
        );

        const movies = await addMovieArtwork(formattedMovies);

        return res.status(200).json({
            success: true,
            count: movies.length,
            results: movies,
        });
    } catch (error) {
        console.error("Popular Movies Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch popular movies.",
        });
    }
}

// ========================================
// GET MOVIE DETAILS
// GET /api/movies/:id
// ========================================

export async function getMovieDetails(req, res) {
    try {
        const { id } = req.params;

        if (!id || !id.trim()) {
            return res.status(400).json({
                success: false,
                message: "Movie ID is required.",
            });
        }

        const movie = await traktFetch(
            `/movies/${encodeURIComponent(id)}?extended=full`
        );

        let artwork = {
            poster: null,
            backdrop: null,
        };

        try {
            artwork = await getMovieArtwork(movie.ids?.tmdb);
        } catch (artworkError) {
            console.error(
                "Artwork Error:",
                artworkError.message
            );
        }

        const result = {
            ...formatMovie(movie),
            poster: artwork.poster,
            backdrop: artwork.backdrop,
        };

        return res.status(200).json({
            success: true,
            movie: result,
        });
    } catch (error) {
        console.error("Movie Details Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch movie details.",
        });
    }
}

// ========================================
// SEARCH MOVIES
// GET /api/movies/search?query=interstellar
// ========================================

export async function searchMovies(req, res) {
    try {
        const query = req.query.query?.trim();

        if (!query) {
            return res.status(400).json({
                success: false,
                message: "Search query is required.",
            });
        }

        const page = Math.max(
            1,
            Number.parseInt(req.query.page, 10) || 1
        );

        const requestedLimit =
            Number.parseInt(req.query.limit, 10) || 20;

        const limit = Math.min(
            100,
            Math.max(1, requestedLimit)
        );

        const params = new URLSearchParams({
            query,
            page: String(page),
            limit: String(limit),
        });

        const data = await traktFetch(
            `/search/movie?${params.toString()}`
        );

        const formattedMovies = data.map((item) => ({
            ...formatMovie(item.movie),
            score: item.score ?? null,
        }));

        const movies = await addMovieArtwork(formattedMovies);

        return res.status(200).json({
            success: true,
            query,
            page,
            limit,
            count: movies.length,
            results: movies,
        });
    } catch (error) {
        console.error("Search Movies Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to search movies.",
        });
    }
}

// ========================================
// GET MOVIES BY GENRE
// GET /api/movies/genre/:genre
// ========================================

export async function getMoviesByGenre(req, res) {
    try {
        const genre = req.params.genre?.trim().toLowerCase();

        if (!genre || !/^[a-z-]+$/.test(genre)) {
            return res.status(400).json({
                success: false,
                message: "A valid movie genre is required.",
            });
        }

        const page = Math.max(
            1,
            Number.parseInt(req.query.page, 10) || 1
        );

        const requestedLimit =
            Number.parseInt(req.query.limit, 10) || 20;

        const limit = Math.min(
            100,
            Math.max(1, requestedLimit)
        );

        const params = new URLSearchParams({
            genres: genre,
            page: String(page),
            limit: String(limit),
            extended: "full",
        });

        const data = await traktFetch(
            `/movies/popular?${params.toString()}`
        );

        const formattedMovies = data.map((movie) =>
            formatMovie(movie)
        );

        const movies = await addMovieArtwork(formattedMovies);

        return res.status(200).json({
            success: true,
            genre,
            page,
            limit,
            count: movies.length,
            results: movies,
        });
    } catch (error) {
        console.error("Genre Movies Error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Unable to fetch movies for this genre.",
        });
    }
}
