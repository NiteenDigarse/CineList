
import { apiRequest } from "./api";

// Fetch trending movies
export async function getTrendingMovies(signal) {
    const data = await apiRequest("/movies/trending", { signal });
    return data.results;
}

// Fetch popular movies
export async function getPopularMovies(signal) {
    const data = await apiRequest("/movies/popular", { signal });
    return data.results;
}

// Search movies
export async function searchMovies(
    query,
    page = 1,
    limit = 20,
    signal
) {
    const params = new URLSearchParams({
        query,
        page: String(page),
        limit: String(limit),
    });

    const data = await apiRequest(
        `/movies/search?${params.toString()}`,
        { signal }
    );

    return data.results;
}

// Fetch movies by genre
export async function getMoviesByGenre(
    genre,
    page = 1,
    limit = 20,
    signal
) {
    const params = new URLSearchParams({
        page: String(page),
        limit: String(limit),
    });

    const data = await apiRequest(
        `/movies/genre/${encodeURIComponent(genre)}?${params.toString()}`,
        { signal }
    );

    return data.results;
}

// Fetch details of a single movie
export async function getMovieDetails(movieId, signal) {
    const data = await apiRequest(
        `/movies/${encodeURIComponent(movieId)}`,
        { signal }
    );

    return data.movie;
}
