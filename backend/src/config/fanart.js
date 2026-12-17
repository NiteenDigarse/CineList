
import { getOrSetCache } from "../utils/cache.js";

const FANART_BASE_URL = "https://webservice.fanart.tv/v3.2";

// Cache artwork for 7 days
const ARTWORK_CACHE_TTL = 7 * 24 * 60 * 60 * 1000;

export async function getMovieArtwork(tmdbId) {
    const apiKey = process.env.FANART_API_KEY;

    if (!apiKey) {
        throw new Error("FANART_API_KEY is missing in .env");
    }

    if (!tmdbId) {
        return {
            poster: null,
            backdrop: null,
        };
    }

    const cacheKey = `fanart:movie:${tmdbId}`;

    const result = await getOrSetCache(
        cacheKey,
        ARTWORK_CACHE_TTL,
        async () => {
            const url = `${FANART_BASE_URL}/movies/${tmdbId}?source=tmdb`;

            const response = await fetch(url, {
                headers: {
                    "api-key": apiKey,
                },
            });

            if (response.status === 404) {
                return {
                    poster: null,
                    backdrop: null,
                };
            }

            if (!response.ok) {
                throw new Error(`Fanart API Error: ${response.status}`);
            }

            const data = await response.json();

            function selectImage(images = []) {
                const sortedImages = [...images].sort((a, b) => {
                    const aLang = a.lang === "en" ? 0 : a.lang === "" ? 1 : 2;
                    const bLang = b.lang === "en" ? 0 : b.lang === "" ? 1 : 2;

                    if (aLang !== bLang) {
                        return aLang - bLang;
                    }

                    return Number(b.likes || 0) - Number(a.likes || 0);
                });

                return sortedImages[0]?.url ?? null;
            }

            return {
                poster: selectImage(data.movieposter),
                backdrop: selectImage(data.moviebackground),
            };
        }
    );

    console.log(
        result.cacheHit
            ? `Fanart Cache HIT: ${tmdbId}`
            : `Fanart Cache MISS: ${tmdbId}`
    );

    return result.data;
}
