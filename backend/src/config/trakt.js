
import { getOrSetCache } from "../utils/cache.js";

const TRAKT_BASE_URL = "https://api.trakt.tv";

const CACHE_TTL = {
    trending: 10 * 60 * 1000,  // 10 minutes
    popular: 60 * 60 * 1000,   // 1 hour
    search: 15 * 60 * 1000,    // 15 minutes
    details: 24 * 60 * 60 * 1000, // 24 hours
};

function getCacheDuration(endpoint) {
    if (endpoint.startsWith("/movies/trending")) {
        return CACHE_TTL.trending;
    }

    if (endpoint.startsWith("/movies/popular")) {
        return CACHE_TTL.popular;
    }

    if (endpoint.startsWith("/search/movie")) {
        return CACHE_TTL.search;
    }

    if (endpoint.startsWith("/movies/")) {
        return CACHE_TTL.details;
    }

    return CACHE_TTL.search;
}

export async function traktFetch(endpoint) {
    const clientId = process.env.TRAKT_CLIENT_ID;

    if (!clientId) {
        throw new Error("TRAKT_CLIENT_ID is missing in .env");
    }

    const cacheKey = `trakt:${endpoint}`;
    const ttl = getCacheDuration(endpoint);

    const result = await getOrSetCache(
        cacheKey,
        ttl,
        async () => {
            const response = await fetch(
                `${TRAKT_BASE_URL}${endpoint}`,
                {
                    headers: {
                        "Content-Type": "application/json",
                        "trakt-api-version": "2",
                        "trakt-api-key": clientId,
                        "User-Agent": "CineList/1.0",
                    },
                }
            );

            const responseText = await response.text();

            if (!response.ok) {
                console.error("Trakt status:", response.status);
                console.error("Trakt response:", responseText);

                throw new Error(`Trakt API Error: ${response.status}`);
            }

            return JSON.parse(responseText);
        }
    );

    console.log(
        result.cacheHit
            ? `Trakt Cache HIT: ${endpoint}`
            : `Trakt Cache MISS: ${endpoint}`
    );

    return result.data;
}
