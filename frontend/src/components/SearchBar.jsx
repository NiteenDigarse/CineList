
import "./SearchBar.css";

function SearchBar({
    value,
    onChange,
    placeholder = "Search movies...",
}) {
    return (
        <div className="search-bar">
            <span className="search-bar__icon">
                <svg
                    viewBox="0 0 24 24"
                    width="20"
                    height="20"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <circle cx="11" cy="11" r="7" />
                    <path d="m20 20-4-4" />
                </svg>
            </span>

            <input
                type="search"
                value={value}
                onChange={(event) => onChange(event.target.value)}
                placeholder={placeholder}
                aria-label="Search movies"
            />

            {value && (
                <button
                    type="button"
                    className="search-bar__clear"
                    onClick={() => onChange("")}
                    aria-label="Clear search"
                >
                    ×
                </button>
            )}
        </div>
    );
}

export default SearchBar;
