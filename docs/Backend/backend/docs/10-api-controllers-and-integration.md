
# Controllers & External API Integration — CineList

> Master Note 10 of 13
>
> Project: CineList — Movie Discovery & Watchlist Application
> Technologies: Node.js, Express.js, Trakt API, Fetch API
> Topics: Controllers, Separation of Concerns, Promises, Async/Await, External API Integration

---

# 1. What is a Controller?

A Controller is a function responsible for handling an incoming HTTP request and sending an appropriate response.

In an Express application, a controller generally:

1. Receives the request.
2. Reads request parameters or query values.
3. Validates input.
4. Executes the required application logic.
5. Calls other modules when necessary.
6. Sends a response to the client.

### Example

```js
export function getPopularMovies(req, res) {
    res.json({
        message: "Popular movies"
    });
}
```

Here:

- `getPopularMovies` is the controller function.
- `req` contains incoming request information.
- `res` is used to send a response.

### Why do we need Controllers?

Imagine writing every endpoint directly inside `server.js`.

As the application grows:

- Server file becomes very large.
- Code becomes difficult to maintain.
- Reusing logic becomes difficult.
- Testing individual endpoints becomes harder.

Controllers help us organize request-handling logic separately.

---

# 2. Routes vs Controllers

Routes and controllers have different responsibilities.

### Routes

Routes define:

- HTTP method
- URL endpoint
- Controller responsible for handling the request

Example:

```js
router.get("/popular", getPopularMovies);
```

### Controllers

Controllers contain the logic for handling the request.

Example:

```js
export async function getPopularMovies(req, res) {
    const movies = await traktFetch("/movies/popular?extended=full");

    res.json({
        results: movies
    });
}
```

### Difference

| Routes | Controllers |
|---|---|
| Define endpoints | Handle requests |
| Connect URLs to handlers | Execute request-handling logic |
| Usually contain less business logic | Contain endpoint-specific logic |
| Use Express Router | Use Express request and response objects |

### CineList Request Flow

```text
React Frontend
      |
      | GET /api/movies/popular
      v
Express Server
      |
      v
movieRoutes.js
      |
      v
getPopularMovies()
      |
      v
traktFetch()
      |
      v
Trakt API
      |
      v
Controller Processes Data
      |
      v
JSON Response
      |
      v
React Frontend
```

---

# 3. Separation of Concerns (SoC)

Separation of Concerns is a software design principle.

It means dividing an application into different parts, where each part has a clearly defined responsibility.

### Example

Consider CineList.

| File | Responsibility |
|---|---|
| `server.js` | Starts Express server and registers middleware |
| `movieRoutes.js` | Defines movie endpoints |
| `movieController.js` | Handles movie requests |
| `trakt.js` | Communicates with Trakt API |
| `fanart.js` | Communicates with Fanart API |
| `cache.js` | Handles in-memory caching |

Each module has a different responsibility.

### Why is Separation of Concerns important?

1. Maintainability — easier to modify code.
2. Reusability — reusable functions can be shared.
3. Readability — code becomes easier to understand.
4. Testing — individual modules can be tested.
5. Scalability — new functionality can be added more easily.

### Bad Architecture

```js
app.get("/movies/popular", async (req, res) => {
    // Read API key
    // Build external API URL
    // Send HTTP request
    // Handle API errors
    // Transform movie data
    // Send response
});
```

If every endpoint is written this way, `server.js` becomes difficult to manage.

### Better Architecture

```text
server.js
    |
    v
movieRoutes.js
    |
    v
movieController.js
    |
    v
trakt.js
    |
    v
External Trakt API
```

**Important:** Our current CineList architecture already separates routes, controllers, and external API communication into different modules. We do not currently have a separate `services/` folder.

---

# 4. Understanding CineList movieController.js

Our controller file contains these main functions:

| Controller | Responsibility |
|---|---|
| `getTrendingMovies()` | Retrieves trending movies |
| `getPopularMovies()` | Retrieves popular movies |
| `getMovieDetails()` | Retrieves details of one movie |
| `searchMovies()` | Searches movies |
| `getMoviesByGenre()` | Retrieves movies belonging to a genre |

### Imports

Our controller uses:

```js
import { URLSearchParams } from "node:url";
import { traktFetch } from "../config/trakt.js";
import { getMovieArtwork } from "../config/fanart.js";
```

Explanation:

- `URLSearchParams` builds query strings.
- `traktFetch` communicates with Trakt.
- `getMovieArtwork` retrieves artwork from Fanart.

### Example: getPopularMovies()

Simplified representation of our actual controller:

```js
export async function getPopularMovies(req, res) {
    try {
        const movies = await traktFetch(
            "/movies/popular?extended=full"
        );

        const results = movies.map(item => formatMovie(item));

        const moviesWithArtwork = await addMovieArtwork(results);

        res.json({
            results: moviesWithArtwork
        });

    } catch (error) {
        console.error("Popular movies error:", error);

        res.status(500).json({
            message: "Failed to fetch popular movies"
        });
    }
}
```

This is an illustrative simplified version of the current controller flow. Keep your existing implementation as the source of truth.

### Understanding the Flow

1. Controller receives the request.
2. Calls `traktFetch()`.
3. Waits for Trakt data.
4. Transforms movie data using `formatMovie()`.
5. Retrieves artwork.
6. Sends JSON response.

---

# 5. What is an External API?

An External API is an API provided by another application or service.

It allows our application to access functionality or data provided by that service.

### Examples in CineList

| External API | Purpose |
|---|---|
| Trakt API | Movie information |
| Fanart.tv API | Movie posters and backdrops |

### Why use External APIs?

We do not need to create and maintain our own movie database containing every movie.

Instead, we can request movie information from an existing movie data provider.

### Communication Flow

```text
CineList Backend
      |
      | HTTP Request
      v
External API
      |
      | HTTP Response
      v
CineList Backend
      |
      v
Process Data
      |
      v
Frontend
```

**Important:** External API calls should generally happen from the backend when private API keys are involved. This prevents exposing those keys in browser code.

---

# 6. Trakt API Integration

Trakt provides APIs for accessing movie and TV-related information.

CineList uses Trakt to retrieve movie data.

### Trakt API Base URL

```text
https://api.trakt.tv
```

An endpoint is appended to the base URL to request specific information.

Example:

```text
https://api.trakt.tv/movies/popular?extended=full
```

### Trakt API Headers

Our application sends these headers:

```js
{
    "Content-Type": "application/json",
    "trakt-api-version": "2",
    "trakt-api-key": process.env.TRAKT_CLIENT_ID,
    "User-Agent": "CineList/1.0"
}
```

### Understanding Headers

| Header | Purpose |
|---|---|
| Content-Type | Specifies the content format |
| trakt-api-version | Specifies Trakt API version |
| trakt-api-key | Provides the Trakt client ID |
| User-Agent | Identifies the application making the request |

### Why is the API Key necessary?

The API provider needs to identify the application making requests.

Our Trakt client ID is stored in `.env`:

```env
TRAKT_CLIENT_ID=your_private_client_id
```

Access it using:

```js
process.env.TRAKT_CLIENT_ID
```

Never expose actual private credentials in frontend code or public GitHub repositories.

---

# 7. Understanding Fetch API

Fetch API is a JavaScript interface for making HTTP requests.

It is used to communicate with servers and external APIs.

Node.js 22 provides built-in `fetch()`.

### Basic Syntax

```js
const response = await fetch(url);
```

Example:

```js
const response = await fetch(
    "https://api.example.com/movies"
);
```

### Understanding the Response

Fetch returns a Promise that resolves to a Response object.

```js
const response = await fetch(url);

console.log(response.status);
console.log(response.ok);
```

Important properties:

| Property | Purpose |
|---|---|
| `response.status` | HTTP status code |
| `response.ok` | Whether status is in the 200–299 range |
| `response.headers` | Response headers |
| `response.url` | Response URL |

### Reading JSON

```js
const response = await fetch(url);

const data = await response.json();
```

`response.json()` also returns a Promise.

Therefore, we use `await`.

### Sending Headers

```js
const response = await fetch(url, {
    method: "GET",
    headers: {
        "Content-Type": "application/json",
        "trakt-api-version": "2",
        "trakt-api-key": process.env.TRAKT_CLIENT_ID
    }
});
```

### Important: Fetch Error Behavior

Fetch does not automatically reject its Promise for HTTP errors such as:

- 400 Bad Request
- 401 Unauthorized
- 404 Not Found
- 500 Internal Server Error

It generally resolves with a Response object.

Therefore, check:

```js
if (!response.ok) {
    throw new Error(`HTTP Error: ${response.status}`);
}
```

Network failures and certain request failures can reject the Promise.

---

# 8. What is a Promise?

A Promise is a JavaScript object representing the eventual completion or failure of an asynchronous operation.

Examples of asynchronous operations:

- API requests
- Database queries
- File operations
- Timers

### Promise States

A Promise has three states:

| State | Meaning |
|---|---|
| Pending | Operation is still running |
| Fulfilled | Operation completed successfully |
| Rejected | Operation failed |

### Example

```js
const myPromise = new Promise((resolve, reject) => {
    const success = true;

    if (success) {
        resolve("Operation successful");
    } else {
        reject("Operation failed");
    }
});
```

### Using then() and catch()

```js
myPromise
    .then(result => {
        console.log(result);
    })
    .catch(error => {
        console.log(error);
    });
```

- `then()` handles successful completion.
- `catch()` handles rejection.

### Why do we need Promises?

API requests do not necessarily complete immediately.

JavaScript can continue executing other work while the request is in progress.

Promises provide a structured way to handle the eventual result.

---

# 9. Async and Await

`async` and `await` make asynchronous JavaScript code easier to read.

### async

The `async` keyword makes a function return a Promise.

Example:

```js
async function greet() {
    return "Hello";
}
```

Even though we return a string, the function returns a Promise fulfilled with that string.

### await

The `await` keyword pauses execution of the surrounding async function until the awaited Promise settles.

Example:

```js
async function getMovies() {
    const response = await fetch(
        "https://api.example.com/movies"
    );

    const movies = await response.json();

    return movies;
}
```

### Execution Flow

```text
getMovies() starts
       |
       v
fetch() starts request
       |
       v
await waits for response
       |
       v
response.json() starts parsing
       |
       v
await waits for parsed data
       |
       v
return movies
```

### Promise vs Async/Await

| Promise chaining | Async/Await |
|---|---|
| Uses `.then()` and `.catch()` | Uses `async` and `await` |
| Can involve nested chains | Often easier to read |
| Handles asynchronous operations | Also handles asynchronous operations |

Both approaches use Promises internally.

**Important:** `await` does not block the entire Node.js event loop. It suspends execution of the current async function while the awaited operation is pending.

---

# 10. Understanding CineList trakt.js

Our `src/config/trakt.js` module handles communication with Trakt.

It uses:

- Trakt base URL
- Environment variables
- Fetch API
- HTTP headers
- Response validation
- Cache utility

### Simplified Example

```js
const TRAKT_BASE_URL = "https://api.trakt.tv";

export async function traktFetch(endpoint) {
    const apiKey = process.env.TRAKT_CLIENT_ID;

    if (!apiKey) {
        throw new Error("Trakt API key is missing");
    }

    const response = await fetch(
        `${TRAKT_BASE_URL}${endpoint}`,
        {
            headers: {
                "Content-Type": "application/json",
                "trakt-api-version": "2",
                "trakt-api-key": apiKey,
                "User-Agent": "CineList/1.0"
            }
        }
    );

    const responseText = await response.text();

    if (!response.ok) {
        throw new Error(
            `Trakt API Error: ${response.status} ${responseText}`
        );
    }

    return responseText ? JSON.parse(responseText) : null;
}
```

This is a simplified educational version. Our actual `traktFetch()` also integrates the caching utility and logs cache HIT/MISS.

### Why create a separate traktFetch() function?

Without a reusable function, every controller would need to write:

- Base URL
- API key
- Headers
- Fetch request
- Response validation

Instead, we write this logic once.

Then controllers can simply call:

```js
const movies = await traktFetch(
    "/movies/popular?extended=full"
);
```

### Advantages

1. Reusability
2. Less duplicate code
3. Centralized API configuration
4. Easier maintenance
5. Easier debugging

---

# 11. Error Propagation Between Modules

One important concept is understanding how errors travel between functions.

Consider:

```js
async function traktFetch(endpoint) {
    const response = await fetch(
        `https://api.trakt.tv${endpoint}`
    );

    if (!response.ok) {
        throw new Error("Trakt API failed");
    }

    return response.json();
}
```

If Trakt API fails, `traktFetch()` throws an error.

Now consider:

```js
export async function getPopularMovies(req, res) {
    try {
        const movies = await traktFetch("/movies/popular");

        res.json({
            results: movies
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to fetch movies"
        });
    }
}
```

The controller catches the error and sends an HTTP response.

### Error Flow

```text
Controller
    |
    v
traktFetch()
    |
    v
Fetch API
    |
    v
Trakt API Error
    |
    v
throw new Error()
    |
    v
Controller catch()
    |
    v
HTTP Error Response
```

**Important:** In this simplified example, all caught failures become status 500. A production API should distinguish validation errors, upstream API failures, and unexpected internal errors.

---

# 12. Why Controllers Should Not Handle Everything

Consider a controller that contains:

- Request validation
- API key management
- URL construction
- HTTP request logic
- Cache implementation
- Data transformation
- Response generation

This makes the controller difficult to maintain.

A better separation is:

| Responsibility | CineList Module |
|---|---|
| Request handling | `movieController.js` |
| Endpoint definitions | `movieRoutes.js` |
| Trakt communication | `trakt.js` |
| Fanart communication | `fanart.js` |
| Cache operations | `cache.js` |

This is an example of modular design and Separation of Concerns.

### Future Architecture

As CineList grows, we may introduce a dedicated `services/` folder:

```text
src/
├── controllers/
├── routes/
├── services/
├── config/
├── middleware/
└── utils/
```

This is a possible future improvement, not our current implementation.

---

# 13. Common Mistakes

### Mistake 1: Forgetting await

Incorrect:

```js
const response = fetch(url);
```

Here, `response` contains a Promise, not the completed Response object.

Correct:

```js
const response = await fetch(url);
```

### Mistake 2: Forgetting response.json()

Incorrect:

```js
const data = await fetch(url);
```

This gives a Response object, not the parsed JSON data.

Correct:

```js
const response = await fetch(url);
const data = await response.json();
```

### Mistake 3: Not checking response.ok

Incorrect:

```js
const response = await fetch(url);
const data = await response.json();
```

Correct:

```js
const response = await fetch(url);

if (!response.ok) {
    throw new Error("Request failed");
}

const data = await response.json();
```

### Mistake 4: Exposing API keys

Never put private API keys directly into frontend source code.

Use backend environment variables.

### Mistake 5: Repeating API logic

Avoid repeating the same URL, headers and fetch logic in every controller.

Use a reusable API helper such as `traktFetch()`.

### Mistake 6: Not handling errors

Use appropriate error handling so failed API requests do not result in unhandled failures.

---

# 14. Interview Questions

### Q1. What is a Controller?

A controller handles an incoming request, executes the required request-handling logic and sends a response.

### Q2. What is the difference between Routes and Controllers?

Routes map HTTP methods and URLs to handlers. Controllers implement the request-handling logic.

### Q3. What is Separation of Concerns?

It is a software design principle in which different parts of an application have separate responsibilities.

### Q4. What is an External API?

An API provided by another application or service that allows our application to access its functionality or data.

### Q5. What is Fetch API?

Fetch API is a JavaScript interface used to make HTTP requests and handle responses.

### Q6. What is a Promise?

A Promise represents the eventual success or failure of an asynchronous operation.

### Q7. What are the three Promise states?

Pending, Fulfilled and Rejected.

### Q8. What does async do?

It makes a function return a Promise.

### Q9. What does await do?

It suspends execution of the current async function until the awaited Promise settles.

### Q10. Does Fetch automatically throw an error for HTTP 404?

No. It generally resolves with a Response object. We must check `response.ok` or the status code.

### Q11. Why do we create traktFetch()?

To centralize Trakt API communication, headers, authentication and response handling.

### Q12. Why should API keys remain on the backend?

To prevent exposing private credentials in browser-accessible frontend code.

---

# 15. Quick Revision

| Concept | Remember |
|---|---|
| Controller | Handles HTTP requests |
| Route | Defines API endpoint |
| Separation of Concerns | Separate responsibilities |
| External API | API provided by another service |
| Trakt API | Supplies movie information |
| Fetch API | Makes HTTP requests |
| Promise | Represents asynchronous result |
| Pending | Operation in progress |
| Fulfilled | Operation successful |
| Rejected | Operation failed |
| async | Function returns a Promise |
| await | Suspends current async function |
| response.ok | Checks HTTP success status |
| response.json() | Parses JSON response |
| try/catch | Handles errors |
| traktFetch() | Reusable Trakt request helper |

---

# 16. Practical Tasks

Complete these tasks before moving to the next master note.

### Task 1 — Understand Controllers

Open:

```text
src/controllers/movieController.js
```

Identify all five controller functions.

Write down the responsibility of each one.

### Task 2 — Understand Routes

Open:

```text
src/routes/movieRoutes.js
```

Match every route with its corresponding controller.

### Task 3 — Understand External API Integration

Open:

```text
src/config/trakt.js
```

Identify:

- Base URL
- API key
- Request headers
- Fetch call
- Response validation
- Cache integration

### Task 4 — Understand Async/Await

Find every use of:

```js
async
await
```

Explain why each is required.

### Task 5 — Test Trakt Integration

Start your backend:

```bash
npm run dev
```

Test these endpoints:

```text
http://localhost:5000/api/movies/trending

http://localhost:5000/api/movies/popular

http://localhost:5000/api/movies/search?query=interstellar
```

Observe:

- HTTP status
- JSON response
- Terminal logs
- API behavior

### Task 6 — Explain the Architecture

Without looking at the notes, explain this flow:

```text
React
  |
  v
Express Route
  |
  v
Controller
  |
  v
traktFetch()
  |
  v
Trakt API
  |
  v
Controller
  |
  v
JSON Response
```

---

# 17. Completion Checklist

- [ ] I understand Controllers.
- [ ] I understand Routes vs Controllers.
- [ ] I understand Separation of Concerns.
- [ ] I understand CineList's controller structure.
- [ ] I understand External APIs.
- [ ] I understand Trakt API integration.
- [ ] I understand HTTP request headers.
- [ ] I understand Fetch API.
- [ ] I understand Promises.
- [ ] I understand Promise states.
- [ ] I understand async and await.
- [ ] I understand response.ok and response.json().
- [ ] I understand error propagation.
- [ ] I have tested the CineList endpoints.
- [ ] I can explain the complete request flow.

---

# 18. Next Master Note

**11 — Error Handling & Data Processing**

Topics:

1. HTTP Status Codes
2. Error Handling in Express
3. try/catch
4. throw new Error()
5. Data Transformation
6. formatMovie()
7. Route Parameters
8. Query Parameters
9. URLSearchParams
