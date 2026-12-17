
# Error Handling & Data Processing — CineList

> Master Note 11 of 13
>
> Project: CineList — Movie Discovery & Watchlist Application
> Technologies: Node.js, Express.js, JavaScript, Trakt API
>
> Topics: HTTP Status Codes, Error Handling, Data Transformation, formatMovie(), Route Parameters, Query Parameters, URLSearchParams

---

# 1. What is Error Handling?

Error Handling is the process of detecting, managing and responding to errors that occur during application execution.

Errors can occur because of:

- Invalid user input
- Missing parameters
- External API failure
- Network problems
- Invalid API credentials
- Unexpected server problems

### Example in CineList

Suppose a user searches for movies:

```text
GET /api/movies/search?query=interstellar
```

But the user sends an empty query:

```text
GET /api/movies/search?query=
```

Our backend should not blindly send this request to Trakt.

Instead, it should validate the input and return an appropriate error response.

### Why is Error Handling important?

1. Prevents unexpected application failures.
2. Provides meaningful error messages.
3. Helps debug problems.
4. Improves API reliability.
5. Makes frontend error handling easier.

---

# 2. HTTP Status Codes

An HTTP status code is a three-digit number returned by a server to describe the result of an HTTP request.

Status codes are divided into five categories.

| Category | Range | Meaning |
|---|---|---|
| 1xx | 100–199 | Informational |
| 2xx | 200–299 | Success |
| 3xx | 300–399 | Redirection |
| 4xx | 400–499 | Client Error |
| 5xx | 500–599 | Server Error |

### Important Status Codes

| Status | Name | Meaning |
|---|---|---|
| 200 | OK | Request successful |
| 201 | Created | Resource successfully created |
| 204 | No Content | Successful request with no response body |
| 400 | Bad Request | Invalid request |
| 401 | Unauthorized | Authentication is missing or invalid |
| 403 | Forbidden | Request is not permitted |
| 404 | Not Found | Requested resource not found |
| 405 | Method Not Allowed | HTTP method is not supported for the resource |
| 409 | Conflict | Request conflicts with current resource state |
| 422 | Unprocessable Content | Request content cannot be processed |
| 429 | Too Many Requests | Rate limit exceeded |
| 500 | Internal Server Error | Unexpected server error |
| 502 | Bad Gateway | Invalid response from an upstream server |
| 503 | Service Unavailable | Service temporarily unavailable |
| 504 | Gateway Timeout | Upstream server did not respond in time |

### Example: Success Response

```js
res.status(200).json({
    message: "Movies fetched successfully"
});
```

### Example: Bad Request

```js
res.status(400).json({
    message: "Search query is required"
});
```

### Example: Not Found

```js
res.status(404).json({
    message: "Movie not found"
});
```

### Example: Internal Server Error

```js
res.status(500).json({
    message: "Internal server error"
});
```

**Remember:** Status codes communicate the result of an HTTP request. The response body can provide additional information.

---

# 3. Client Errors vs Server Errors

### Client Errors (4xx)

These errors generally indicate a problem with the request sent by the client.

Examples:

- Missing required query
- Invalid movie ID
- Invalid genre
- Unauthorized request

Example:

```js
if (!req.query.query) {
    return res.status(400).json({
        message: "Search query is required"
    });
}
```

### Server Errors (5xx)

These errors indicate that the server could not successfully complete an otherwise valid request.

Examples:

- External API failure
- Database connection failure
- Unexpected programming error
- Server configuration problem

Example:

```js
try {
    // Perform operation
} catch (error) {
    res.status(500).json({
        message: "Something went wrong"
    });
}
```

### Difference

| Client Error | Server Error |
|---|---|
| 4xx | 5xx |
| Request-related problem | Server-side failure |
| Client may need to correct request | Server may need investigation |

---

# 4. try, catch and throw

JavaScript provides `try`, `catch` and `throw` for handling errors.

### try

The `try` block contains code that may produce an error.

```js
try {
    const result = 10 / 2;
    console.log(result);
}
```

### catch

The `catch` block handles an error thrown inside the associated `try` block.

```js
try {
    throw new Error("Something failed");
} catch (error) {
    console.log(error.message);
}
```

Output:

```text
Something failed
```

### throw

The `throw` statement creates an exception by throwing a value.

```js
throw new Error("Invalid movie ID");
```

### Understanding Error Object

```js
const error = new Error("Movie not found");

console.log(error.message);
console.log(error.name);
```

Common properties:

| Property | Purpose |
|---|---|
| `error.message` | Error description |
| `error.name` | Error type |
| `error.stack` | Stack trace for debugging |

### Complete Example

```js
function divide(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed");
    }

    return a / b;
}

try {
    const result = divide(10, 0);
    console.log(result);
} catch (error) {
    console.log(error.message);
}
```

---

# 5. Error Handling in Async Functions

External API requests are asynchronous.

Therefore, we need to handle errors that may occur while awaiting a Promise.

### Example

```js
async function getMovies() {
    try {
        const response = await fetch(
            "https://api.example.com/movies"
        );

        if (!response.ok) {
            throw new Error(
                `Request failed: ${response.status}`
            );
        }

        const movies = await response.json();

        return movies;

    } catch (error) {
        console.error(error.message);
        throw error;
    }
}
```

### Important Concepts

1. `try` contains the asynchronous operation.
2. `await` waits for the Promise.
3. `response.ok` checks HTTP success.
4. `throw` forwards the failure.
5. `catch` handles the error.

### Why throw error again?

Consider:

```js
catch (error) {
    console.error(error);
    throw error;
}
```

The error is logged and then passed to the calling function.

This allows the controller to decide how to respond to the client.

---

# 6. Error Handling in Express Controllers

A controller should return an appropriate HTTP response when an operation fails.

### Example

```js
export async function getPopularMovies(req, res) {
    try {
        const movies = await traktFetch(
            "/movies/popular?extended=full"
        );

        res.status(200).json({
            results: movies
        });

    } catch (error) {
        console.error("Popular movies error:", error);

        res.status(500).json({
            message: "Failed to fetch popular movies"
        });
    }
}
```

### Execution Flow

```text
Incoming Request
       |
       v
Controller
       |
       v
External API Request
       |
       v
Success?
    /     \
  Yes      No
   |        |
   v        v
200 OK   Catch Error
            |
            v
          500 Error
```

### Important: Express 5

Express 5 automatically forwards rejected Promises and errors thrown by async route handlers to error-handling middleware.

However, using `try/catch` is still useful when we want to:

- Log errors.
- Return a specific response.
- Recover from an error.
- Add custom handling.

---

# 7. Centralized Error Handling Middleware

In larger applications, we can create a centralized error-handling middleware.

This avoids repeating the same error-response logic in every controller.

### Example

```js
function errorHandler(err, req, res, next) {
    console.error(err);

    res.status(err.status || 500).json({
        message: err.message || "Internal server error"
    });
}
```

Register it after routes:

```js
app.use(errorHandler);
```

### Express Error Middleware Signature

```js
(err, req, res, next)
```

It contains four parameters.

| Parameter | Purpose |
|---|---|
| `err` | Error object |
| `req` | Incoming request |
| `res` | Response object |
| `next` | Passes error to another error handler |

**Important:** This is a general pattern for future CineList improvements. Our current controllers already handle errors locally; centralized error handling is not yet implemented.

A production error handler should avoid exposing internal stack traces or sensitive information to clients.

---

# 8. What is Data Transformation?

Data Transformation means converting data from one structure or format into another.

External APIs may return data containing many fields that our frontend does not need.

Instead of sending the complete external response, we can transform it into a consistent application-specific structure.

### Example

External API response:

```json
{
    "title": "Interstellar",
    "year": 2014,
    "rating": 8.7,
    "votes": 1000000,
    "ids": {
        "trakt": 614,
        "imdb": "tt0816692",
        "tmdb": 157336
    }
}
```

Our frontend may need a simpler structure:

```json
{
    "id": 614,
    "title": "Interstellar",
    "year": 2014,
    "rating": 8.7,
    "imdbId": "tt0816692",
    "tmdbId": 157336
}
```

### Why transform data?

1. Consistent response structure.
2. Removes unnecessary fields.
3. Makes frontend development easier.
4. Separates external API structure from our application structure.
5. Allows us to add default values.

---

# 9. Understanding formatMovie()

In CineList, `formatMovie()` converts Trakt movie data into our application's standard movie structure.

Our controller uses this helper when processing movie data.

### Actual Structure

```js
function formatMovie(movie, watchers = null) {
    return {
        id: movie.ids.trakt,
        title: movie.title,
        year: movie.year,
        rating: movie.rating ?? null,
        votes: movie.votes ?? null,
        watchers,
        overview: movie.overview ?? null,
        tagline: movie.tagline ?? null,
        runtime: movie.runtime ?? null,
        genres: movie.genres ?? [],
        certification: movie.certification ?? null,
        releaseDate: movie.released ?? null,
        trailer: movie.trailer ?? null,
        homepage: movie.homepage ?? null,
        poster: null,
        backdrop: null,
        imdbId: movie.ids.imdb ?? null,
        tmdbId: movie.ids.tmdb ?? null
    };
}
```

### Understanding the Function

**1. Function declaration**

```js
function formatMovie(movie, watchers = null)
```

- `movie` contains the original Trakt movie object.
- `watchers` is optional.
- If watchers is not supplied, it defaults to `null`.

**2. Mapping IDs**

```js
id: movie.ids.trakt,
imdbId: movie.ids.imdb ?? null,
tmdbId: movie.ids.tmdb ?? null
```

We extract IDs from the nested `ids` object.

**3. Nullish Coalescing Operator**

```js
rating: movie.rating ?? null
```

The `??` operator returns the right-hand value only when the left-hand value is `null` or `undefined`.

Examples:

```js
0 ?? null
```

Result:

```text
0
```

```js
undefined ?? null
```

Result:

```text
null
```

**4. Default Array**

```js
genres: movie.genres ?? []
```

If genres are missing, we provide an empty array.

This makes frontend handling more predictable.

**5. Default Artwork**

```js
poster: null,
backdrop: null
```

Artwork is added later by the artwork-processing logic.

### Benefits of formatMovie()

- Standardizes Trakt responses.
- Provides predictable field names.
- Handles missing values.
- Keeps frontend data consistent.
- Makes external API changes easier to manage.

---

# 10. Mapping Data with map()

JavaScript's `map()` method creates a new array by transforming every element of an existing array.

### Example

```js
const numbers = [1, 2, 3];

const doubled = numbers.map(number => number * 2);

console.log(doubled);
```

Output:

```text
[2, 4, 6]
```

### CineList Example

Trakt returns a list of movie objects.

We can transform every movie:

```js
const results = movies.map(item => {
    return formatMovie(item);
});
```

If Trakt returns trending items containing nested movie data and watcher counts:

```js
const results = items.map(item => {
    return formatMovie(
        item.movie,
        item.watchers
    );
});
```

### Important

`map()`:

- Does not modify the original array.
- Returns a new array.
- Executes a callback for each element.
- Is useful for data transformation.

---

# 11. What are URL Parameters?

URL parameters allow a client to pass information through a URL.

Two important types used in Express are:

1. Route Parameters
2. Query Parameters

---

# 12. Route Parameters

Route parameters are dynamic values included in the URL path.

### Example

```text
/api/movies/614
```

Route definition:

```js
router.get("/:id", getMovieDetails);
```

Access the value:

```js
req.params.id
```

Result:

```text
614
```

### More Examples

| URL | Route Parameter |
|---|---|
| `/api/movies/614` | `id = 614` |
| `/api/movies/100` | `id = 100` |
| `/api/movies/250` | `id = 250` |

### Multiple Route Parameters

```js
router.get("/users/:userId/movies/:movieId", handler);
```

Access:

```js
req.params.userId;
req.params.movieId;
```

### When should we use Route Parameters?

Use route parameters when identifying a specific resource or part of a resource path.

Examples:

```text
/api/movies/614
/api/users/10
/api/users/10/watchlist
```

---

# 13. Query Parameters

Query parameters are values added after `?` in a URL.

They are commonly used for:

- Search
- Filtering
- Sorting
- Pagination

### Example

```text
/api/movies/search?query=batman&page=1&limit=20
```

Here:

| Parameter | Value |
|---|---|
| query | batman |
| page | 1 |
| limit | 20 |

Access them in Express:

```js
req.query.query;
req.query.page;
req.query.limit;
```

### Important

Query parameter values are generally represented as strings.

Example:

```js
const page = Number(req.query.page);
const limit = Number(req.query.limit);
```

### Route Parameters vs Query Parameters

| Route Parameters | Query Parameters |
|---|---|
| Part of URL path | Added after `?` |
| Accessed using `req.params` | Accessed using `req.query` |
| Identify a resource | Search, filter or configure results |
| `/movies/614` | `/movies?page=1` |

---

# 14. URLSearchParams

`URLSearchParams` is a JavaScript API used to create and manipulate URL query strings.

It is useful when multiple query parameters need to be added dynamically.

### Without URLSearchParams

```js
const url = `/movies?page=${page}&limit=${limit}&query=${query}`;
```

This can become difficult to manage when many parameters are involved.

It can also cause problems if values contain special characters.

### With URLSearchParams

```js
const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    query: query
});

const url = `/movies?${params.toString()}`;
```

### Example

```js
const params = new URLSearchParams({
    query: "spider man",
    page: "1",
    limit: "20"
});

console.log(params.toString());
```

Output:

```text
query=spider+man&page=1&limit=20
```

Spaces are encoded safely.

### Important Methods

| Method | Purpose |
|---|---|
| `append()` | Adds a parameter |
| `set()` | Adds or replaces a parameter |
| `get()` | Gets a parameter value |
| `has()` | Checks whether a parameter exists |
| `delete()` | Removes a parameter |
| `toString()` | Converts parameters into a query string |

### Example: append()

```js
const params = new URLSearchParams();

params.append("page", "1");
params.append("limit", "20");
```

### Example: get()

```js
const params = new URLSearchParams(
    "page=1&limit=20"
);

console.log(params.get("page"));
```

Output:

```text
1
```

---

# 15. URLSearchParams in CineList

Our controller imports:

```js
import { URLSearchParams } from "node:url";
```

This allows us to construct query strings for external API requests.

### Example: Search Movies

```js
const params = new URLSearchParams({
    query: searchQuery,
    page: String(page),
    limit: String(limit),
    extended: "full"
});

const endpoint = `/search/movie?${params.toString()}`;

const data = await traktFetch(endpoint);
```

### Example: Genre Filtering

```js
const params = new URLSearchParams({
    genres: genre,
    page: String(page),
    limit: String(limit),
    extended: "full"
});

const endpoint = `/movies/popular?${params.toString()}`;

const data = await traktFetch(endpoint);
```

These are simplified examples of the URL construction used in CineList. Refer to the existing controller for the complete implementation.

---

# 16. How These Concepts Work Together in CineList

Consider the following request:

```text
GET /api/movies/search?query=interstellar&page=1&limit=10
```

### Complete Flow

**Step 1 — Route**

The search route receives the request.

```js
router.get("/search", searchMovies);
```

**Step 2 — Controller**

The controller reads query parameters.

```js
const query = req.query.query;
const page = req.query.page;
const limit = req.query.limit;
```

**Step 3 — Validation**

The controller checks whether the search query exists.

**Step 4 — URLSearchParams**

The controller builds the external API query string.

**Step 5 — Trakt API**

`traktFetch()` sends the request to Trakt.

**Step 6 — Data Transformation**

`formatMovie()` converts the returned movie objects into our standard structure.

**Step 7 — Response**

The controller sends the processed data as JSON.

### Architecture

```text
Frontend
   |
   v
GET /api/movies/search?query=interstellar
   |
   v
movieRoutes.js
   |
   v
searchMovies()
   |
   v
Read req.query
   |
   v
Validate Input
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
JSON Response
```

---

# 17. Common Mistakes

### Mistake 1 — Using the Wrong Status Code

Do not return 200 when a request has failed.

Use an appropriate status code.

### Mistake 2 — Forgetting return

Incorrect:

```js
if (!query) {
    res.status(400).json({
        message: "Query required"
    });
}

const movies = await traktFetch(endpoint);
```

The function continues executing after sending the response.

Correct:

```js
if (!query) {
    return res.status(400).json({
        message: "Query required"
    });
}
```

### Mistake 3 — Confusing params and query

Incorrect:

```js
req.params.query
```

For:

```text
/api/movies/search?query=batman
```

Correct:

```js
req.query.query
```

### Mistake 4 — Forgetting to convert numbers

Incorrect:

```js
const page = req.query.page;
```

Better:

```js
const page = Number(req.query.page);
```

Also validate that the result is a positive integer.

### Mistake 5 — Not handling missing data

Incorrect:

```js
rating: movie.rating
```

Safer when missing values are possible:

```js
rating: movie.rating ?? null
```

### Mistake 6 — Building query strings carelessly

Avoid manual concatenation when parameters contain spaces or special characters.

Use `URLSearchParams`.

---

# 18. Interview Questions

### Q1. What is Error Handling?

The process of detecting, managing and responding to errors in an application.

### Q2. What is the difference between 4xx and 5xx status codes?

4xx indicates a client request-related error, while 5xx indicates a server-side failure.

### Q3. What is the purpose of try/catch?

It allows us to handle exceptions without letting them become unhandled failures.

### Q4. What does throw do?

It throws an exception and transfers control to an appropriate error handler.

### Q5. What is Data Transformation?

Converting data from one structure or format into another.

### Q6. Why do we use formatMovie()?

To convert Trakt movie data into CineList's consistent movie structure.

### Q7. What does map() do?

It creates a new array by transforming each element of an existing array.

### Q8. What is the difference between Route and Query Parameters?

Route parameters are part of the URL path. Query parameters are added after `?`.

### Q9. How do we access Route Parameters in Express?

Using `req.params`.

### Q10. How do we access Query Parameters in Express?

Using `req.query`.

### Q11. What is URLSearchParams?

A JavaScript API used to create and manipulate URL query strings.

### Q12. Why is URLSearchParams useful?

It safely encodes query parameter values and makes dynamic URL construction easier.

---

# 19. Quick Revision

| Concept | Remember |
|---|---|
| Error Handling | Manage application failures |
| HTTP Status Code | Describes request result |
| 2xx | Success |
| 4xx | Client error |
| 5xx | Server error |
| try | Contains risky code |
| catch | Handles exceptions |
| throw | Throws an error |
| formatMovie() | Normalizes Trakt data |
| map() | Transforms array elements |
| `??` | Nullish coalescing operator |
| Route Parameters | `req.params` |
| Query Parameters | `req.query` |
| URLSearchParams | Builds query strings |

---

# 20. Practical Tasks

### Task 1 — Understand Status Codes

Explain the difference between:

- 200
- 400
- 401
- 404
- 429
- 500
- 502

### Task 2 — Understand Error Handling

Open:

```text
src/controllers/movieController.js
```

Find all `try/catch` blocks.

Identify:
- What operation is inside try?
- What happens when an error occurs?
- Which status code is returned?

### Task 3 — Understand formatMovie()

Find:

```js
formatMovie()
```

Explain the purpose of these fields:

- `id`
- `rating`
- `watchers`
- `genres`
- `poster`
- `backdrop`
- `tmdbId`

### Task 4 — Understand URL Parameters

Test:

```text
http://localhost:5000/api/movies/614

http://localhost:5000/api/movies/search?query=batman

http://localhost:5000/api/movies/search?query=interstellar&page=1&limit=10
```

Identify which values are route parameters and which are query parameters.

### Task 5 — Understand URLSearchParams

Write a small JavaScript example that creates these parameters:

```text
query=spider man
page=1
limit=10
```

Print the resulting query string.

### Task 6 — Explain Complete Data Flow

Explain how this request is processed:

```text
/api/movies/search?query=interstellar&page=1&limit=10
```

---

# 21. Completion Checklist

- [ ] I understand HTTP status code categories.
- [ ] I understand common 2xx, 4xx and 5xx codes.
- [ ] I understand client errors vs server errors.
- [ ] I understand try, catch and throw.
- [ ] I understand async error handling.
- [ ] I understand Express error handling.
- [ ] I understand centralized error middleware.
- [ ] I understand Data Transformation.
- [ ] I understand formatMovie().
- [ ] I understand map().
- [ ] I understand the nullish coalescing operator.
- [ ] I understand Route Parameters.
- [ ] I understand Query Parameters.
- [ ] I understand URLSearchParams.
- [ ] I understand CineList's search request flow.
- [ ] I have completed the practical tasks.

---

# 22. Next Master Note

**12 — Caching & API Optimization**

Topics:

1. Fanart API Integration
2. In-memory Caching
3. JavaScript Map
4. Cache Key
5. TTL — Time To Live
6. Cache HIT and MISS
7. Cache Expiration
8. Batch Processing
9. Promise.all()
10. Search and Pagination Optimization
11. Genre Filtering
