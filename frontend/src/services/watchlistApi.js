
import { apiRequest } from "./api";

// Get the logged-in user's watchlist
export async function getWatchlist(token, signal) {
    const data = await apiRequest("/watchlist", {
        token,
        signal,
    });

    return data.watchlist;
}

// Add a movie to the watchlist
export async function addToWatchlist(movie, token) {
    const data = await apiRequest("/watchlist", {
        method: "POST",
        token,
        body: {
            movieId: movie.id,
            title: movie.title,
            year: movie.year,
            poster: movie.poster || "",
        },
    });

    return data;
}

// Remove a movie from the watchlist
export async function removeFromWatchlist(movieId, token) {
    return apiRequest(`/watchlist/${encodeURIComponent(movieId)}`, {
        method: "DELETE",
        token,
    });
}

// Toggle watched / unwatched status
export async function toggleWatched(movieId, token) {
    return apiRequest(
        `/watchlist/${encodeURIComponent(movieId)}/watched`,
        {
            method: "PATCH",
            token,
        }
    );
}
