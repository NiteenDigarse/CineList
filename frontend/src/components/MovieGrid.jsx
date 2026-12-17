
import MovieCard from "./MovieCard";
import "./MovieGrid.css";

function MovieGrid({
    movies = [],
    watchlistIds = [],
    onToggleWatchlist,
}) {
    if (movies.length === 0) {
        return (
            <div className="empty-state">
                <div className="empty-state__icon">
                    🎬
                </div>

                <h3>No movies found</h3>

                <p>
                    Try another title or change your filters.
                </p>
            </div>
        );
    }

    return (
        <div className="movie-grid">
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id ?? movie.movieId}
                    movie={movie}
                    isSaved={watchlistIds.includes(
                        movie.id ?? movie.movieId
                    )}
                    onToggleWatchlist={onToggleWatchlist}
                />
            ))}
        </div>
    );
}

export default MovieGrid;
