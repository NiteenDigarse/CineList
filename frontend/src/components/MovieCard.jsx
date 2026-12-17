
import "./MovieCard.css";

const FALLBACK_POSTER =
    "https://placehold.co/500x750/202020/ffffff?text=Poster+Unavailable";

function MovieCard({ movie, isSaved, onToggleWatchlist }) {
    const poster = movie.poster || FALLBACK_POSTER;

    const movieGenres = movie.genres?.length
        ? movie.genres.join(", ")
        : movie.genre || "Genre unavailable";

    const rating =
        movie.rating != null && Number.isFinite(Number(movie.rating))
            ? Number(movie.rating).toFixed(1)
            : "N/A";

    return (
        <article className="movie-card">

            <div className="movie-card__poster-wrap">

                <img
                    className="movie-card__poster"
                    src={poster}
                    alt={`${movie.title || "Movie"} poster`}
                    loading="lazy"
                    onError={(event) => {
                        event.currentTarget.onerror = null;
                        event.currentTarget.src = FALLBACK_POSTER;
                    }}
                />

                <span className="movie-card__rating">
                    ★ {rating}
                </span>

            </div>

            <div className="movie-card__body">

                <div className="movie-card__meta">
                    {movie.year || "Year unavailable"} • {movieGenres}
                </div>

                <h3>{movie.title || "Untitled Movie"}</h3>

                <p>
                    {movie.overview || "No overview available."}
                </p>

                <button
                    className={`watchlist-button ${
                        isSaved ? "watchlist-button--saved" : ""
                    }`}
                    type="button"
                    onClick={() => onToggleWatchlist(movie)}
                    aria-pressed={Boolean(isSaved)}
                    aria-label={
                        isSaved
                            ? `Remove ${movie.title} from watchlist`
                            : `Add ${movie.title} to watchlist`
                    }
                >
                    {isSaved
                        ? "✓ In Watchlist"
                        : "+ Add to Watchlist"}
                </button>

            </div>

        </article>
    );
}

export default MovieCard;
