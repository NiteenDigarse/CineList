
# 05. HTTP Methods, Routes & Endpoints

## 1. What is HTTP?

HTTP stands for **Hypertext Transfer Protocol**.

It is an application-layer protocol used for communication
between clients and servers.

In web applications, the client sends an HTTP request
and the server sends an HTTP response.

### Example

When a user opens CineList and searches for a movie:

```text
React Frontend
      |
      | HTTP Request
      v
CineList Backend
      |
      | HTTP Response
      v
React Frontend
```

The frontend and backend communicate using HTTP requests
and responses.

---

## 2. What is an HTTP Request?

An HTTP request is a message sent by a client to a server
to perform an operation or retrieve information.

An HTTP request generally contains:

1. HTTP Method
2. URL
3. Headers
4. Optional Request Body

### Example

```http
GET /api/movies/popular HTTP/1.1
Host: localhost:5000
```

Explanation:

| Part | Meaning |
|---|---|
| GET | HTTP method |
| `/api/movies/popular` | Request path |
| HTTP/1.1 | HTTP protocol version |
| Host | Request header |

---

## 3. What are HTTP Methods?

HTTP methods describe the intended action that a client
wants the server to perform on a resource.

The most commonly used methods are:

1. GET
2. POST
3. PUT
4. PATCH
5. DELETE

### 3.1 GET

GET is used to retrieve data from a server.

Example:

```http
GET /api/movies/popular
```

CineList example:

```javascript
app.get("/api/movies/popular", (req, res) => {
    res.json({
        success: true,
        message: "Popular movies"
    });
});
```

Common use cases:

- Fetch popular movies.
- Fetch trending movies.
- Search for movies.
- Fetch movie details.

**Important:** GET requests should not be used to perform
operations that change server-side resource state.

### 3.2 POST

POST is used to submit data to a server, commonly to
create a resource or trigger an operation.

Example:

```http
POST /api/auth/register
```

Request body:

```json
{
    "username": "user123",
    "email": "user@example.com",
    "password": "example-password"
}
```

Express example:

```javascript
app.post("/api/auth/register", (req, res) => {
    res.status(201).json({
        success: true,
        message: "User registered"
    });
});
```

Common use cases:

- User registration.
- User login.
- Adding a movie to a database-backed watchlist.
- Creating a new resource.

### 3.3 PUT

PUT is generally used to create or completely replace
the state of a resource at a specified URL.

Example:

```http
PUT /api/users/10
```

Request body:

```json
{
    "username": "newUsername",
    "email": "new@example.com"
}
```

Express example:

```javascript
app.put("/api/users/:id", (req, res) => {
    res.json({
        success: true,
        message: "User resource replaced"
    });
});
```

**Remember:** PUT generally represents complete replacement
of the target resource, not just one field update.

### 3.4 PATCH

PATCH is used to apply partial modifications to a resource.

Example:

```http
PATCH /api/users/10
```

Request body:

```json
{
    "username": "updatedUsername"
}
```

Express example:

```javascript
app.patch("/api/users/:id", (req, res) => {
    res.json({
        success: true,
        message: "User partially updated"
    });
});
```

Only the specified field is intended to be updated.

### 3.5 DELETE

DELETE is used to request removal of a resource.

Example:

```http
DELETE /api/watchlist/25
```

Express example:

```javascript
app.delete("/api/watchlist/:id", (req, res) => {
    res.json({
        success: true,
        message: "Movie removed from watchlist"
    });
});
```

---

## 4. Comparison of HTTP Methods

| Method | Purpose | Example |
|---|---|---|
| GET | Retrieve data | Get popular movies |
| POST | Submit or create | Register a user |
| PUT | Replace a resource | Replace user details |
| PATCH | Partially update | Update username |
| DELETE | Remove a resource | Delete watchlist entry |

### Important Interview Concept

GET and DELETE are generally considered safe or unsafe
according to their defined semantics:

- GET is a safe method.
- DELETE is not a safe method.
- GET, PUT, and DELETE are idempotent.
- POST is not generally idempotent.
- PATCH is not guaranteed to be idempotent.

---

## 5. What is a Route?

A route defines how an application responds to a particular
HTTP method and URL path.

In Express.js, routes are commonly defined using:

```javascript
app.get(path, callback);
app.post(path, callback);
app.put(path, callback);
app.patch(path, callback);
app.delete(path, callback);
```

### Example

```javascript
app.get("/movies", (req, res) => {
    res.send("Movie list");
});
```

Here:

- `app.get()` defines the HTTP method.
- `/movies` defines the route path.
- Callback handles the incoming request.

When a client sends a GET request to `/movies`,
the callback executes.

---

## 6. What is an Endpoint?

An API endpoint is a specific URL and HTTP method
through which a client interacts with a resource
or application functionality.

Example:

```http
GET /api/movies/popular
```

This is an endpoint for retrieving popular movies.

### Route vs Endpoint

| Route | Endpoint |
|---|---|
| Defines request handling in the application | Represents an API access point |
| Usually defined in backend code | Used by clients to communicate with the API |
| Example: `router.get("/popular", ...)` | Example: `GET /api/movies/popular` |

In everyday development, these terms are sometimes
used interchangeably, but they describe different
perspectives of API design.

---

## 7. Understanding URL Structure

Consider this URL:

```text
http://localhost:5000/api/movies/search?query=batman&page=1
```

Breakdown:

| Part | Meaning |
|---|---|
| `http` | Protocol |
| `localhost` | Host |
| `5000` | Port |
| `/api/movies/search` | Path |
| `?query=batman&page=1` | Query string |

The query string contains parameters used to provide
additional information to the server.

We will study URL parameters and query parameters
in a later topic.

---

## 8. What are RESTful API Routes?

REST stands for **Representational State Transfer**.

REST is an architectural style for designing network APIs.

A RESTful API commonly uses:

- Resources represented through URLs.
- HTTP methods to describe operations.
- Standard HTTP status codes.
- Stateless communication.

### Example: Movie Resource

```http
GET    /api/movies
GET    /api/movies/614
POST   /api/movies
PUT    /api/movies/614
PATCH  /api/movies/614
DELETE /api/movies/614
```

These examples demonstrate common resource-oriented
API design.

**Note:** Our current CineList movie API primarily retrieves
movie data from external APIs. The POST, PUT, PATCH, and
DELETE examples above are illustrative future operations,
not currently implemented movie endpoints.

---

## 9. CineList Actual API Endpoints

Our backend uses the following movie routes:

| HTTP Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/movies/trending` | Fetch trending movies |
| GET | `/api/movies/popular` | Fetch popular movies |
| GET | `/api/movies/search` | Search movies |
| GET | `/api/movies/genre/:genre` | Fetch movies by genre |
| GET | `/api/movies/:id` | Fetch movie details |

### Actual Route Definitions

File: `src/routes/movieRoutes.js`

```javascript
import express from "express";

import {
    getTrendingMovies,
    getPopularMovies,
    getMovieDetails,
    searchMovies,
    getMoviesByGenre
} from "../controllers/movieController.js";

const router = express.Router();

router.get("/trending", getTrendingMovies);
router.get("/popular", getPopularMovies);
router.get("/search", searchMovies);
router.get("/genre/:genre", getMoviesByGenre);
router.get("/:id", getMovieDetails);

export default router;
```

### Understanding Route Registration

Example:

```javascript
router.get("/popular", getPopularMovies);
```

This connects:

- HTTP method: GET
- Route path: `/popular`
- Controller: `getPopularMovies`

In `server.js`, we mount this router:

```javascript
app.use("/api/movies", movieRoutes);
```

Therefore, the complete endpoint becomes:

```http
GET /api/movies/popular
```

**Important:** The router path and mounted base path
are combined to form the complete endpoint.

---

## 10. Why Does Route Order Matter?

Express checks registered routes in their order.

Consider:

```javascript
router.get("/:id", getMovieDetails);
router.get("/search", searchMovies);
```

Here, `/search` can match the `:id` parameter route first.
The search controller may never receive the request.

A safer route arrangement is:

```javascript
router.get("/trending", getTrendingMovies);
router.get("/popular", getPopularMovies);
router.get("/search", searchMovies);
router.get("/genre/:genre", getMoviesByGenre);
router.get("/:id", getMovieDetails);
```

### Rule

Register more specific routes before general parameter routes
when they could match the same request path.

This prevents route conflicts.

---

## 11. Safe and Idempotent HTTP Methods

These are important HTTP concepts frequently asked
in backend interviews.

### 11.1 Safe Method

A safe method is intended to retrieve information
without requesting a change to the server's resource state.

Example:

```http
GET /api/movies/popular
```

This retrieves movie information.

### 11.2 Idempotent Method

A method is idempotent if making the same request
multiple times has the same intended effect on the
server as making it once.

Examples:

**GET**

Repeatedly retrieving the same resource does not
change its state.

**PUT**

Replacing a resource with the same representation
repeatedly has the same intended effect.

**DELETE**

Deleting the same resource repeatedly has the same
intended final state: the resource is absent.

### Important Comparison

| Method | Safe | Idempotent |
|---|---|---|
| GET | Yes | Yes |
| POST | No | No, generally |
| PUT | No | Yes |
| PATCH | No | Not guaranteed |
| DELETE | No | Yes |

---

## 12. Testing HTTP Methods

We can test API endpoints using:

1. Browser
2. Postman
3. curl

### Browser

Browsers are convenient for testing simple GET requests.

Example:

```text
http://localhost:5000/api/movies/popular
```

### Postman

Postman allows us to select HTTP methods and configure
headers, request bodies, and other request details.

### curl

Example:

```bash
curl http://localhost:5000/api/movies/popular
```

For a POST request:

```bash
curl -X POST http://localhost:5000/api/auth/register \
-H "Content-Type: application/json" \
-d '{"username":"user123"}'
```

The POST example is illustrative; our current backend
does not yet implement this registration endpoint.

---

## 13. Common Mistakes

### Mistake 1: Using GET for Data Modification

GET should not be used to change server-side resource state.

Use the appropriate method, such as POST, PUT, PATCH,
or DELETE.

### Mistake 2: Confusing Route and Endpoint

A route is the backend's request-handling definition.

An endpoint is the API access point exposed to clients.

### Mistake 3: Incorrect Route Order

Specific routes should be registered before general
parameter routes when their paths could conflict.

### Mistake 4: Incorrect HTTP Method

If a route is registered using:

```javascript
router.get("/popular", getPopularMovies);
```

A POST request to the same path will not match
that GET route.

### Mistake 5: Forgetting the Base Path

If the router contains:

```javascript
router.get("/popular", getPopularMovies);
```

And the router is mounted using:

```javascript
app.use("/api/movies", movieRoutes);
```

The complete endpoint is:

```http
GET /api/movies/popular
```

---

## 14. Interview Questions

### Q1. What is HTTP?

HTTP is an application-layer protocol used for communication
between clients and servers.

### Q2. What are HTTP methods?

HTTP methods describe the intended operation a client
wants to perform on a resource.

### Q3. What is the difference between PUT and PATCH?

PUT generally replaces the complete resource representation.

PATCH applies partial modifications to a resource.

### Q4. What is the difference between POST and GET?

GET retrieves information.

POST submits data to the server, commonly to create
a resource or trigger an operation.

### Q5. What is an API endpoint?

An API endpoint is a specific HTTP method and URL
through which a client interacts with an API.

### Q6. What is REST?

REST is an architectural style for designing network APIs.

### Q7. What is an idempotent method?

A method is idempotent when repeated identical requests
have the same intended effect as a single request.

### Q8. Is GET idempotent?

Yes. GET is both safe and idempotent.

### Q9. Is DELETE idempotent?

Yes. Repeating a DELETE request has the same intended
final effect: the resource is absent.

### Q10. Why does route order matter in Express?

Express checks routes in registration order.
An earlier matching route may handle the request before
a later route is reached.

---

## 15. Quick Revision

| Concept | Meaning |
|---|---|
| HTTP | Client-server communication protocol |
| HTTP Request | Message sent by client |
| HTTP Response | Message returned by server |
| GET | Retrieve data |
| POST | Submit or create data |
| PUT | Replace a resource |
| PATCH | Partially modify a resource |
| DELETE | Remove a resource |
| Route | Backend request-handling definition |
| Endpoint | API access point |
| REST | API architectural style |
| Safe | Does not request resource-state modification |
| Idempotent | Repeated requests have the same intended effect |

---

## 16. Practical Tasks

### Task 1: Identify HTTP Methods

Identify the correct HTTP method for each operation:

1. Fetch popular movies.
2. Register a new user.
3. Update only the user's username.
4. Replace the complete user profile.
5. Remove a movie from the watchlist.

### Task 2: Identify CineList Endpoints

Write the complete endpoint for:

1. Trending movies.
2. Popular movies.
3. Searching for movies.
4. Fetching movies by genre.
5. Fetching movie details using ID 614.

### Task 3: Understand Route Mounting

Given:

```javascript
app.use("/api/users", userRoutes);
```

And inside `userRoutes.js`:

```javascript
router.get("/:id", getUserById);
```

Write the complete endpoint.

### Task 4: Route Order

Explain why the following order can cause a problem:

```javascript
router.get("/:id", getMovieDetails);
router.get("/search", searchMovies);
```

How should we arrange these routes?

### Task 5: Interview Practice

Explain the difference between:

1. PUT and PATCH.
2. Route and endpoint.
3. Safe and idempotent methods.
4. GET and POST.

---

## 17. Final Revision Checklist

- [ ] Understand HTTP.
- [ ] Understand HTTP requests and responses.
- [ ] Understand GET, POST, PUT, PATCH, DELETE.
- [ ] Understand routes and endpoints.
- [ ] Understand URL structure.
- [ ] Understand REST architecture.
- [ ] Understand safe methods.
- [ ] Understand idempotent methods.
- [ ] Understand CineList route definitions.
- [ ] Understand route ordering.
- [ ] Complete all practical tasks.

---

**Status:** Completed

**Next Topic:** 06. Request and Response Objects
