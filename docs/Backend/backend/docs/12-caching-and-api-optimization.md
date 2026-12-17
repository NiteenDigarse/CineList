
# Caching & API Optimization — CineList

> Master Note 12 of 13
>
> Project: CineList — Movie Discovery & Watchlist Application
> Technologies: Node.js, Express.js, JavaScript, Trakt API, Fanart.tv
>
> Topics: Fanart Integration, In-memory Caching, Map, TTL, Cache HIT/MISS, Batch Processing, Promise.all(), Search, Pagination, Genre Filtering

---

# 1. What is API Optimization?

API Optimization means improving an API's performance, efficiency, reliability and resource usage.

An optimized API should:

- Respond quickly.
- Avoid unnecessary external API requests.
- Process data efficiently.
- Reduce repeated work.
- Handle multiple operations effectively.
- Return only the required data.

### Why do we need API Optimization in CineList?

CineList uses two external APIs:

| API | Purpose |
|---|---|
| Trakt API | Movie information |
| Fanart.tv API | Movie posters and backdrops |

Imagine a user opens the popular movies page.

Our backend retrieves movie information from Trakt and artwork from Fanart.

If every request fetches the same data again, unnecessary external requests are generated.

This can increase:

- Response time
- API usage
- Network traffic
- Server workload

We use caching and efficient asynchronous processing to reduce this overhead.

---

# 2. Fanart.tv API Integration

Fanart.tv provides artwork for movies and television content.

CineList uses Fanart.tv to retrieve:

- Movie posters
- Movie backdrops

### Fanart Base URL

```text
https://webservice.fanart.tv/v3.2
```

### Why do we need Fanart?

Trakt provides movie information, but CineList also needs artwork to display visually attractive movie cards and details pages.

Our backend combines information from both providers.

### Integration Flow

```text
React Frontend
      |
      v
CineList Backend
      |
      v
Trakt API
      |
      v
Movie Information
      |
      v
TMDB Movie ID
      |
      v
Fanart.tv API
      |
      v
Poster + Backdrop
      |
      v
Combined Movie Data
      |
      v
React Frontend
```

### Why use TMDB ID?

Our Trakt movie objects contain different identifiers:

```js
movie.ids.trakt
movie.ids.imdb
movie.ids.tmdb
```

Our Fanart integration uses the TMDB ID to identify the movie artwork.

Example:

```js
const tmdbId = movie.ids.tmdb;
```

### Environment Variable

Our Fanart API key is stored in `.env`:

```env
FANART_API_KEY=your_private_api_key
```

Access:

```js
process.env.FANART_API_KEY
```

Never expose the actual API key in frontend code or public repositories.

---

# 3. Understanding fanart.js

Our actual file:

```text
src/config/fanart.js
```

It is responsible for communicating with Fanart.tv.

Its responsibilities include:

1. Reading the API key.
2. Building the Fanart request URL.
3. Sending the HTTP request.
4. Handling missing artwork.
5. Selecting suitable images.
6. Returning poster and backdrop URLs.
7. Using the caching utility.

### Simplified Implementation

```js
import { getOrSetCache } from "../utils/cache.js";

const FANART_BASE_URL =
    "https://webservice.fanart.tv/v3.2";

const ARTWORK_CACHE_TTL =
    7 * 24 * 60 * 60 * 1000;

export async function getMovieArtwork(tmdbId) {
    if (!tmdbId) {
        return {
            poster: null,
            backdrop: null
        };
    }

    const cacheKey = `fanart:movie:${tmdbId}`;

    const { data } = await getOrSetCache(
        cacheKey,
        ARTWORK_CACHE_TTL,
        async () => {
            const apiKey = process.env.FANART_API_KEY;

            const response = await fetch(
                `${FANART_BASE_URL}/movies/${tmdbId}?api_key=${apiKey}`
            );

            if (response.status === 404) {
                return {
                    poster: null,
                    backdrop: null
                };
            }

            if (!response.ok) {
                throw new Error(
                    `Fanart API Error: ${response.status}`
                );
            }

            const data = await response.json();

            // Actual image selection logic is handled
            // separately in our project.
            return data;
        }
    );

    return data;
}
```

This is an educational illustration of the integration and cache flow. Our actual `fanart.js` also selects images by English-language preference and likes.

---

# 4. What is Caching?

Caching is the technique of temporarily storing data so that future requests can retrieve it faster without repeating the original operation.

### Real-Life Example

Imagine visiting a library.

The first time, you search for a book and collect it from the storage section.

The next time, you keep it near your desk so you can access it immediately.

Caching works similarly.

### Without Caching

```text
Request 1 → External API
Request 2 → External API
Request 3 → External API
Request 4 → External API
```

Every request fetches the same information again.

### With Caching

```text
Request 1 → External API → Store Result
Request 2 → Cache
Request 3 → Cache
Request 4 → Cache
```

The external API is contacted only when the required cached data is unavailable or expired.

### Benefits of Caching

1. Faster response time for repeated requests.
2. Fewer external API calls.
3. Reduced network traffic.
4. Lower workload on external services.
5. Better application efficiency.

---

# 5. Types of Caching

Some common caching approaches:

| Type | Description |
|---|---|
| In-memory cache | Stores data in application memory |
| Browser cache | Stores reusable resources in the browser |
| HTTP cache | Uses HTTP caching headers and rules |
| Database cache | Stores frequently accessed query results |
| Distributed cache | Shares cached data across multiple application instances |

### What does CineList use?

Our current CineList backend uses an **in-memory cache implemented using JavaScript Map**.

We do not currently use Redis or another distributed caching system.

---

# 6. Understanding JavaScript Map

`Map` is a built-in JavaScript data structure that stores key-value pairs.

Each key is associated with a value.

### Basic Example

```js
const moviesCache = new Map();

moviesCache.set("popular", [
    "Interstellar",
    "Inception"
]);

console.log(moviesCache.get("popular"));
```

Output:

```text
["Interstellar", "Inception"]
```

### Important Map Methods

| Method | Purpose |
|---|---|
| `set(key, value)` | Stores a key-value pair |
| `get(key)` | Retrieves a value |
| `has(key)` | Checks whether a key exists |
| `delete(key)` | Deletes a key |
| `clear()` | Removes all entries |
| `size` | Returns the number of entries |

### Example

```js
const cache = new Map();

cache.set("movie:614", {
    title: "Interstellar"
});

console.log(cache.has("movie:614"));

console.log(cache.get("movie:614"));

cache.delete("movie:614");
```

### Why use Map for caching?

- Easy key-value storage.
- Fast lookup for typical cache use cases.
- Convenient insertion and deletion.
- Built into JavaScript.
- No additional package required.

---

# 7. Cache Key

A cache key uniquely identifies a particular cached result.

Example:

```js
const cacheKey = "movies:popular";
```

Another example:

```js
const cacheKey = "fanart:movie:157336";
```

### Why are Cache Keys important?

Different requests may return different results.

For example:

```text
movies:popular
movies:trending
movies:search:batman
movies:search:interstellar
fanart:movie:157336
```

Each result needs its own cache entry.

If we use the same key for different results, incorrect data may be returned.

### Dynamic Cache Keys

```js
const cacheKey = `movies:search:${query}:${page}:${limit}`;
```

For example:

```text
movies:search:batman:1:20
movies:search:batman:2:20
movies:search:interstellar:1:20
```

These are separate cache entries.

---

# 8. What is TTL — Time To Live?

TTL stands for Time To Live.

It defines how long cached data remains valid.

After the TTL expires, the cache entry should no longer be used.

### Example

Suppose we cache popular movies for 60 minutes.

```js
const TTL = 60 * 60 * 1000;
```

This represents:

```text
60 minutes
× 60 seconds
× 1000 milliseconds
```

### Common TTL Values

| Duration | Milliseconds |
|---|---:|
| 1 minute | 60,000 |
| 5 minutes | 300,000 |
| 10 minutes | 600,000 |
| 15 minutes | 900,000 |
| 1 hour | 3,600,000 |
| 24 hours | 86,400,000 |
| 7 days | 604,800,000 |

### CineList Cache TTL

Our current cache configuration uses:

| Data | TTL |
|---|---|
| Trending movies | 10 minutes |
| Popular movies | 60 minutes |
| Search results | 15 minutes |
| Movie details | 24 hours |
| Fanart artwork | 7 days |

### Why different TTL values?

Different data changes at different frequencies.

For example:

- Trending movies may change frequently.
- Popular movies may remain relatively stable.
- Movie details generally change less often.
- Artwork URLs usually remain stable for longer.

Therefore, each type of data can have a different TTL.

---

# 9. Cache HIT and Cache MISS

Two important caching terms are:

### Cache HIT

A Cache HIT occurs when requested data is found in the cache and is still valid.

Example:

```text
Request → Cache → Valid Data Found
```

No new external API request is needed.

### Cache MISS

A Cache MISS occurs when the requested data is not available in the cache or the cached entry is expired.

Example:

```text
Request → Cache → Data Not Available
                           |
                           v
                       External API
                           |
                           v
                      Store Result
```

### Difference

| Cache HIT | Cache MISS |
|---|---|
| Valid data exists | Valid data unavailable |
| Returns cached data | Fetches fresh data |
| Usually faster | Usually slower |
| No external request needed | External request may be needed |

### CineList Terminal Logs

Our application logs cache activity.

Example:

```text
Cache HIT: trakt:popular
Cache MISS: trakt:trending
Cache HIT: fanart:movie:157336
```

These logs help us understand cache behavior.

---

# 10. Understanding CineList cache.js

Our actual file:

```text
src/utils/cache.js
```

It uses a JavaScript Map to implement in-memory caching.

The main functions are:

1. `getCache()`
2. `setCache()`
3. `getOrSetCache()`

### 10.1 getCache()

Purpose:

Retrieve valid cached data.

Simplified implementation:

```js
const cache = new Map();

export function getCache(key) {
    const entry = cache.get(key);

    if (!entry) {
        return null;
    }

    if (Date.now() > entry.expiresAt) {
        cache.delete(key);
        return null;
    }

    return entry.data;
}
```

Explanation:

**Step 1**

```js
const entry = cache.get(key);
```

Search for the requested key.

**Step 2**

```js
if (!entry) {
    return null;
}
```

If no entry exists, return null.

**Step 3**

```js
if (Date.now() > entry.expiresAt) {
    cache.delete(key);
    return null;
}
```

Check whether the entry has expired.

**Step 4**

```js
return entry.data;
```

Return valid cached data.

### 10.2 setCache()

Purpose:

Store data with an expiration time.

Simplified implementation:

```js
export function setCache(key, value, ttl) {
    cache.set(key, {
        data: value,
        expiresAt: Date.now() + ttl
    });
}
```

### Understanding Date.now()

`Date.now()` returns the current time in milliseconds since the Unix epoch.

Example:

```js
const now = Date.now();

console.log(now);
```

### Understanding expiresAt

```js
expiresAt = Date.now() + ttl;
```

Example:

Suppose:

```text
Current Time = 1000
TTL = 5000
```

Then:

```text
Expiration Time = 1000 + 5000
                = 6000
```

The cached entry expires when the current time reaches or passes its expiration time.

### 10.3 getOrSetCache()

Purpose:

Retrieve cached data or fetch and store fresh data when required.

Simplified implementation:

```js
export async function getOrSetCache(
    key,
    ttl,
    fetcher
) {
    const cachedData = getCache(key);

    if (cachedData !== null) {
        return {
            data: cachedData,
            cacheHit: true
        };
    }

    const freshData = await fetcher();

    setCache(key, freshData, ttl);

    return {
        data: freshData,
        cacheHit: false
    };
}
```

### Understanding fetcher

`fetcher` is a function passed as an argument.

It performs the actual data-fetching operation.

Example:

```js
const result = await getOrSetCache(
    "movies:popular",
    3600000,
    async () => {
        return await traktFetch("/movies/popular");
    }
);
```

If cached data exists, the fetcher is not executed.

If cached data is missing or expired, the fetcher is executed.

### Important Limitation

Our current cache:

- Exists in server memory.
- Is lost when the server restarts.
- Is not shared between different server instances.
- Does not automatically persist data to disk.

For a multi-instance production deployment, a shared cache such as Redis may be considered.

---

# 11. What is Batch Processing?

Batch Processing means processing multiple items together in groups instead of processing every item individually.

### Example

Suppose CineList retrieves 100 movies from Trakt.

Each movie needs artwork from Fanart.

We have 100 artwork requests.

Sending all requests simultaneously may put unnecessary pressure on:

- Our server
- Network connections
- External API services

Instead, we process movies in smaller batches.

### Without Batching

```text
100 Movies
    |
    v
100 Requests Started Together
```

### With Batching

Suppose batch size is 5.

```text
100 Movies
    |
    v
Batch 1 → 5 Movies
    |
    v
Batch 2 → 5 Movies
    |
    v
Batch 3 → 5 Movies
    |
    v
...
    |
    v
Batch 20 → 5 Movies
```

This controls how many artwork operations are active in one batch.

### Benefits

1. Controls concurrency.
2. Reduces sudden request bursts.
3. Helps manage resource usage.
4. Makes large collections easier to process.

**Important:** Batching does not automatically guarantee a faster total execution time. It controls concurrency and can help avoid overwhelming external services.

---

# 12. Understanding Promise.all()

`Promise.all()` is a JavaScript method that accepts an iterable of Promises.

It returns a new Promise that:

- Fulfills when all input Promises fulfill.
- Rejects when any input Promise rejects.

### Basic Example

```js
const promise1 = Promise.resolve("Movie 1");
const promise2 = Promise.resolve("Movie 2");
const promise3 = Promise.resolve("Movie 3");

const results = await Promise.all([
    promise1,
    promise2,
    promise3
]);

console.log(results);
```

Output:

```text
["Movie 1", "Movie 2", "Movie 3"]
```

### Sequential vs Parallel Execution

**Sequential Execution**

```js
const result1 = await getMovie(1);
const result2 = await getMovie(2);
const result3 = await getMovie(3);
```

Each operation is awaited before the next begins.

**Parallel Execution**

```js
const results = await Promise.all([
    getMovie(1),
    getMovie(2),
    getMovie(3)
]);
```

All three operations are started without waiting for the previous one to finish.

### Difference

| Sequential | Promise.all() |
|---|---|
| One operation awaited at a time | Operations can run concurrently |
| Often takes longer for independent I/O | Often faster for independent I/O |
| Failure handling is local to each awaited operation | Rejects when any input Promise rejects |
| Useful when order of execution matters | Useful when operations are independent |

### Important Promise.all() Behavior

If one Promise rejects, `Promise.all()` rejects.

It does not automatically cancel the other operations.

If we need results from successful operations even when some fail, `Promise.allSettled()` is another option.

---

# 13. Promise.all() in CineList

Our controller uses batch processing to retrieve artwork.

The helper:

```js
addMovieArtwork(movies)
```

Processes movies in batches of five.

### Simplified Example

```js
async function addMovieArtwork(movies) {
    const results = [];

    const batchSize = 5;

    for (
        let i = 0;
        i < movies.length;
        i += batchSize
    ) {
        const batch = movies.slice(
            i,
            i + batchSize
        );

        const batchResults = await Promise.all(
            batch.map(async movie => {
                try {
                    const artwork = await getMovieArtwork(
                        movie.tmdbId
                    );

                    return {
                        ...movie,
                        poster: artwork.poster,
                        backdrop: artwork.backdrop
                    };

                } catch (error) {
                    console.error(
                        "Artwork error:",
                        error
                    );

                    return movie;
                }
            })
        );

        results.push(...batchResults);
    }

    return results;
}
```

This is an educational representation of our current batch-processing approach.

### Understanding the Code

**Step 1 — Create results array**

```js
const results = [];
```

Stores the final processed movies.

**Step 2 — Set batch size**

```js
const batchSize = 5;
```

Only five movies are processed in one batch.

**Step 3 — Loop through movies**

```js
for (let i = 0; i < movies.length; i += batchSize)
```

Moves through the movie array in groups of five.

**Step 4 — Extract a batch**

```js
const batch = movies.slice(
    i,
    i + batchSize
);
```

Creates a smaller array containing the current batch.

**Step 5 — Process batch concurrently**

```js
await Promise.all(
    batch.map(async movie => {
        // Retrieve artwork
    })
);
```

All five artwork operations are started concurrently.

**Step 6 — Add artwork**

```js
return {
    ...movie,
    poster: artwork.poster,
    backdrop: artwork.backdrop
};
```

Creates a new movie object containing artwork.

**Step 7 — Handle artwork failure**

```js
catch (error) {
    return movie;
}
```

If artwork retrieval fails, the original movie can still be returned.

**Step 8 — Add batch results**

```js
results.push(...batchResults);
```

Adds processed movies to the final result array.

### Why catch errors inside the map callback?

Suppose one movie has an artwork failure.

Without local error handling, one rejection could cause the entire `Promise.all()` operation to reject.

With a local `try/catch`, the failed movie can still be returned without artwork.

Other movies in the batch can complete normally.

---

# 14. What is Search Optimization?

Search optimization means improving how search requests are processed and how much unnecessary work they generate.

CineList supports movie search using Trakt.

Example:

```text
/api/movies/search?query=interstellar
```

### Important Search Concepts

- Input validation
- Query encoding
- Pagination
- Request cancellation on frontend
- Caching
- Avoiding unnecessary requests

### Query Validation

Our controller checks whether a search query is provided.

Example:

```js
const query = req.query.query;

if (!query) {
    return res.status(400).json({
        message: "Search query is required"
    });
}
```

This prevents requests with missing search terms.

### Why encode search terms?

Search terms can contain spaces or special characters.

Example:

```text
spider man
```

Using `URLSearchParams` safely constructs the query string.

---

# 15. What is Pagination?

Pagination means dividing a large collection of results into smaller pages.

Instead of retrieving every result at once, the client requests a specific page.

### Example

Suppose Trakt returns 100 popular movies.

Instead of showing all 100 movies at once:

```text
Page 1 → Movies 1–10
Page 2 → Movies 11–20
Page 3 → Movies 21–30
...
```

### Important Pagination Parameters

| Parameter | Purpose |
|---|---|
| page | Page number |
| limit | Number of items per page |

Example:

```text
/api/movies/search?query=batman&page=2&limit=10
```

### Understanding page

```js
const page = Number(req.query.page) || 1;
```

If page is missing or invalid as a falsy value, this expression falls back to 1.

For production code, validate the input explicitly.

### Understanding limit

```js
const limit = Number(req.query.limit) || 20;
```

Defaults to 20 when the value is missing or falsy.

### Better Validation

```js
const page = Number(req.query.page ?? 1);
const limit = Number(req.query.limit ?? 20);

if (
    !Number.isInteger(page) ||
    page < 1 ||
    !Number.isInteger(limit) ||
    limit < 1 ||
    limit > 100
) {
    return res.status(400).json({
        message: "Invalid pagination parameters"
    });
}
```

This is an illustrative validation pattern. The maximum limit should match the application's requirements and provider limits.

### Why Pagination is important?

1. Reduces response size.
2. Avoids loading too much data at once.
3. Improves frontend usability.
4. Helps manage API requests.
5. Makes large datasets easier to navigate.

---

# 16. Pagination and URLSearchParams

Our backend uses `URLSearchParams` to construct requests to Trakt.

Example:

```js
const params = new URLSearchParams({
    query: searchQuery,
    page: String(page),
    limit: String(limit),
    extended: "full"
});

const endpoint = `/search/movie?${params.toString()}`;
```

The final URL contains all required parameters.

Example:

```text
/search/movie?query=batman&page=2&limit=10&extended=full
```

This makes dynamic query construction easier.

---

# 17. What is Genre Filtering?

Genre Filtering means retrieving movies that belong to a particular genre.

CineList supports genres such as:

- Action
- Comedy
- Drama
- Horror
- Science Fiction
- Thriller
- Western
- War

### Example Requests

```text
/api/movies/genre/war

/api/movies/genre/western

/api/movies/genre/science-fiction
```

### Route Definition

Our actual route:

```js
router.get("/genre/:genre", getMoviesByGenre);
```

The genre is passed as a route parameter.

Access it using:

```js
req.params.genre
```

### Genre Validation

Our controller validates genre using:

```js
/^[a-z-]+$/
```

### Understanding the Regular Expression

| Part | Meaning |
|---|---|
| `^` | Start of string |
| `[a-z]` | Lowercase English letters |
| `-` | Hyphen |
| `+` | One or more allowed characters |
| `$` | End of string |

This allows values such as:

```text
war
western
science-fiction
```

It rejects values containing characters outside the permitted set.

### Sending Genre to Trakt

Simplified example:

```js
const params = new URLSearchParams({
    genres: genre,
    page: String(page),
    limit: String(limit),
    extended: "full"
});

const endpoint = `/movies/popular?${params.toString()}`;

const movies = await traktFetch(endpoint);
```

Trakt receives the genre filter and returns matching movie data.

---

# 18. Frontend and Backend Search Flow

CineList search functionality involves both frontend and backend.

### Frontend Responsibilities

- Read search input.
- Wait briefly before sending a request.
- Send API request.
- Handle loading and error states.
- Display returned movies.

Our Discover page uses a debounce delay of 400 milliseconds.

It also uses `AbortController` to cancel obsolete requests when appropriate.

### Backend Responsibilities

- Receive search query.
- Validate parameters.
- Build Trakt query string.
- Fetch search results.
- Transform movie data.
- Add artwork.
- Return JSON.

### Complete Flow

```text
User Types Search
       |
       v
React Discover.jsx
       |
       v
400ms Debounce
       |
       v
movieApi.js
       |
       v
GET /api/movies/search
       |
       v
Express Route
       |
       v
searchMovies()
       |
       v
Validate Query
       |
       v
URLSearchParams
       |
       v
traktFetch()
       |
       v
Trakt API
       |
       v
formatMovie()
       |
       v
addMovieArtwork()
       |
       v
Fanart API
       |
       v
JSON Response
       |
       v
React Displays Results
```

---

# 19. In-Memory Cache Limitations

Our current Map-based cache is useful for a small application, but it has limitations.

### Limitation 1 — Server Restart

When the Node.js server restarts, the in-memory cache is lost.

### Limitation 2 — Multiple Instances

If multiple backend instances run independently, each instance has its own cache.

Example:

```text
Server 1 → Cache 1
Server 2 → Cache 2
Server 3 → Cache 3
```

These caches are not automatically synchronized.

### Limitation 3 — Memory Usage

If too much data is stored, memory usage can increase.

A production cache should have suitable limits and eviction policies.

### Limitation 4 — Cache Invalidation

Cached data can become outdated.

TTL helps control how long data remains valid, but some applications also need explicit invalidation when underlying data changes.

### Future Improvement — Redis

Redis is an in-memory data store often used as a shared cache.

Possible future CineList architecture:

```text
Backend Instance 1
       |
       v
     Redis
       ^
       |
Backend Instance 2
```

Redis is a possible future improvement. Our current project uses JavaScript Map.

---

# 20. Common Mistakes

### Mistake 1 — Using the Same Cache Key

Incorrect:

```js
getOrSetCache("movies", ...);
```

Using this for every movie request may cause unrelated results to overwrite or reuse the same cache entry.

Use distinct keys:

```js
"movies:popular"
"movies:trending"
"movies:search:batman:1:20"
```

### Mistake 2 — Forgetting TTL

Without expiration, cached data may remain available indefinitely.

### Mistake 3 — Starting Too Many Requests

Avoid sending hundreds of independent artwork requests simultaneously without considering concurrency limits.

Use batching when appropriate.

### Mistake 4 — Not Handling Promise.all() Rejection

Remember that `Promise.all()` rejects when an input Promise rejects.

Use local error handling or another strategy when partial results are acceptable.

### Mistake 5 — Not Validating Pagination

Invalid values such as negative page numbers or non-numeric limits can produce unexpected behavior.

Validate pagination inputs.

### Mistake 6 — Ignoring Missing TMDB IDs

Some Trakt movie records may not have a TMDB ID.

Do not make unnecessary Fanart requests for missing IDs.

### Mistake 7 — Assuming Cache Survives Restart

Our current in-memory cache does not persist after server restart.

---

# 21. Interview Questions

### Q1. What is API Optimization?

Improving API performance, efficiency and resource utilization.

### Q2. What is Caching?

Temporarily storing data so repeated requests can retrieve it faster.

### Q3. What is an in-memory cache?

A cache that stores data in application memory.

### Q4. What is JavaScript Map?

A built-in key-value data structure.

### Q5. What is a Cache Key?

A unique identifier used to locate a cached result.

### Q6. What is TTL?

Time To Live. It defines how long cached data remains valid.

### Q7. What is Cache HIT?

When valid requested data is found in the cache.

### Q8. What is Cache MISS?

When valid requested data is unavailable in the cache.

### Q9. What happens when cached data expires?

The expired entry should not be returned. A new result can be fetched and cached.

### Q10. What is Batch Processing?

Processing items in smaller groups instead of handling all items simultaneously.

### Q11. What is Promise.all()?

It combines multiple Promises into one Promise that fulfills when all fulfill and rejects when one rejects.

### Q12. What is the difference between sequential execution and Promise.all()?

Sequential execution awaits operations one by one, whereas Promise.all() starts independent Promise operations together.

### Q13. What is Pagination?

Dividing a large result collection into smaller pages.

### Q14. Why do we use URLSearchParams?

To construct and manipulate query strings safely.

### Q15. What is Genre Filtering?

Retrieving items belonging to a particular genre.

### Q16. Why might we use Redis?

Redis can provide a shared cache across multiple application instances.

---

# 22. Quick Revision

| Concept | Remember |
|---|---|
| Fanart.tv | Provides movie artwork |
| TMDB ID | Used for Fanart movie lookup |
| Caching | Temporarily stores data |
| Map | Key-value data structure |
| Cache Key | Identifies cached data |
| TTL | Cache validity duration |
| Cache HIT | Valid cached data found |
| Cache MISS | Valid cached data unavailable |
| Cache Expiration | Entry becomes invalid |
| In-memory cache | Stored in application memory |
| Batch Processing | Processes items in groups |
| Promise.all() | Concurrent Promise handling |
| Promise.allSettled() | Waits for all outcomes |
| Pagination | Divides results into pages |
| Genre Filtering | Filters by movie genre |
| Redis | Shared in-memory data store |

---

# 23. Practical Tasks

### Task 1 — Understand Fanart Integration

Open:

```text
src/config/fanart.js
```

Identify:

- Fanart base URL
- API key
- TMDB ID usage
- Cache key
- Artwork selection logic
- Poster and backdrop output

### Task 2 — Understand Cache Implementation

Open:

```text
src/utils/cache.js
```

Explain:

- What Map stores
- How getCache() works
- How setCache() works
- How expiration is calculated
- How getOrSetCache() works

### Task 3 — Understand TTL Values

Find the cache TTL values in:

```text
src/config/trakt.js
src/config/fanart.js
```

Explain why different data has different TTL values.

### Task 4 — Understand Batch Processing

Open:

```text
src/controllers/movieController.js
```

Find:

```js
addMovieArtwork()
```

Explain:

- Why batch size is 5.
- What slice() does.
- How Promise.all() is used.
- Why artwork failures do not necessarily fail the entire movie list.

### Task 5 — Understand Search and Pagination

Find:

```js
searchMovies()
```

Identify:

- Search query
- Page
- Limit
- URLSearchParams
- Trakt endpoint
- Data transformation

### Task 6 — Understand Genre Filtering

Find:

```js
getMoviesByGenre()
```

Explain:

- `req.params.genre`
- Genre validation
- Page and limit
- URLSearchParams
- Trakt genre filter

### Task 7 — Observe Cache Behavior

Start your backend:

```bash
npm run dev
```

Request the same endpoint twice:

```text
http://localhost:5000/api/movies/popular
```

Observe the terminal logs.

Identify:

- First request: Cache HIT or MISS?
- Second request: Cache HIT or MISS?

You can also restart the server and observe what happens to the in-memory cache.

---

# 24. Completion Checklist

- [ ] I understand Fanart.tv integration.
- [ ] I understand TMDB ID usage.
- [ ] I understand API caching.
- [ ] I understand JavaScript Map.
- [ ] I understand cache keys.
- [ ] I understand TTL.
- [ ] I understand Cache HIT and MISS.
- [ ] I understand cache expiration.
- [ ] I understand getCache().
- [ ] I understand setCache().
- [ ] I understand getOrSetCache().
- [ ] I understand in-memory cache limitations.
- [ ] I understand Batch Processing.
- [ ] I understand Promise.all().
- [ ] I understand Promise.allSettled().
- [ ] I understand CineList artwork processing.
- [ ] I understand Search and Pagination.
- [ ] I understand Genre Filtering.
- [ ] I have completed the practical tasks.

---

# 25. Next Master Note

**13 — Testing, Security & Production Concepts**

Topics:

1. Browser API Testing
2. Postman
3. HTTP Request Testing
4. API Response Validation
5. Security Fundamentals
6. API Key Protection
7. Environment Variables
8. .gitignore
9. CORS Security
10. Rate Limiting
11. Input Validation
12. Backend Optimization
13. Production Deployment Concepts
14. Final CineList Backend Review
