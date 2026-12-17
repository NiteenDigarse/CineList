
import mongoose from "mongoose";

// Individual movie schema
const movieSchema = new mongoose.Schema(
    {
        movieId: {
            type: Number,
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        year: {
            type: Number,
            default: null
        },

        poster: {
            type: String,
            default: null
        },

        watched: {
            type: Boolean,
            default: false
        }
    },
    {
        _id: false
    }
);

// User watchlist schema
const watchlistSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        movies: {
            type: [movieSchema],
            default: []
        }
    },
    {
        timestamps: true
    }
);

const Watchlist = mongoose.model("Watchlist", watchlistSchema);

export default Watchlist;
