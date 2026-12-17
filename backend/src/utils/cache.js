
const cache = new Map();
const pendingRequests = new Map();

const MAX_CACHE_ENTRIES = 500;

// ========================================
// REMOVE EXPIRED CACHE ENTRIES
// ========================================

function removeExpiredEntries() {
    const now = Date.now();

    for (const [key, entry] of cache.entries()) {
        if (now >= entry.expiresAt) {
            cache.delete(key);
        }
    }
}

// ========================================
// GET CACHE
// ========================================

export function getCache(key) {
    const entry = cache.get(key);

    if (!entry) {
        return null;
    }

    if (Date.now() >= entry.expiresAt) {
        cache.delete(key);
        return null;
    }

    return entry.value;
}

// ========================================
// SET CACHE
// ========================================

export function setCache(key, value, ttl) {
    if (!Number.isFinite(ttl) || ttl <= 0) {
        return;
    }

    removeExpiredEntries();

    // Refresh existing entry position
    cache.delete(key);

    // Remove oldest entry if cache is full
    if (cache.size >= MAX_CACHE_ENTRIES) {
        const oldestKey = cache.keys().next().value;
        cache.delete(oldestKey);
    }

    cache.set(key, {
        value,
        expiresAt: Date.now() + ttl,
    });
}

// ========================================
// GET OR SET CACHE
// ========================================

export async function getOrSetCache(key, ttl, fetcher) {
    const cachedValue = getCache(key);

    if (cachedValue !== null) {
        return {
            data: cachedValue,
            cacheHit: true,
        };
    }

    // Reuse an already running request for the same key
    if (pendingRequests.has(key)) {
        const data = await pendingRequests.get(key);

        return {
            data,
            cacheHit: true,
        };
    }

    const request = (async () => {
        const freshValue = await fetcher();

        setCache(key, freshValue, ttl);

        return freshValue;
    })();

    pendingRequests.set(key, request);

    try {
        const data = await request;

        return {
            data,
            cacheHit: false,
        };
    } finally {
        pendingRequests.delete(key);
    }
}
