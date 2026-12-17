
# 06. Request and Response Objects

## 1. Introduction

In Express.js, every route handler commonly receives two
important objects:

1. `req` — Request Object
2. `res` — Response Object

Example:

```javascript
app.get("/movies", (req, res) => {
    res.send("Movie list");
});
```

Here:

- `req` represents the incoming HTTP request.
- `res` represents the outgoing HTTP response.

### Basic Request-Response Flow

```text
Client (React)
      |
      | HTTP Request
      v
Express Backend
      |
      | req object
      v
Route / Controller
      |
      | Process Request
      v
res object
      |
      | HTTP Response
      v
Client (React)
```

---

## 2. What is the Request Object (req)?

The request object represents the HTTP request received
by the Express server.

It contains information sent by the client.

Important properties include:

| Property | Purpose |
|---|---|
| `req.method` | HTTP method |
| `req.url` | Request URL |
| `req.params` | Route parameters |
| `req.query` | Query parameters |
| `req.body` | Request body |
| `req.headers` | Request headers |
| `req.path` | Request path |

### Example

```javascript
app.get("/movies", (req, res) => {
    console.log(req.method);
    console.log(req.url);
    console.log(req.path);

    res.send("Request received");
});
```

Request:

```http
GET /movies
```

Output:

```text
GET
/movies
/movies
```

---

## 3. req.params — Route Parameters

Route parameters are named values captured from
specific positions in a route URL.

They are commonly used to identify a particular resource.

### Example

```javascript
app.get("/movies/:id", (req, res) => {
    console.log(req.params.id);

    res.send("Movie ID received");
});
```

Request:

```http
GET /movies/614
```

Output:

```text
614
```

### Understanding the Syntax

```javascript
"/movies/:id"
```

- `:id` defines a route parameter.
- Express captures the value from the URL.
- We access it using `req.params.id`.

### Multiple Route Parameters

```javascript
app.get("/users/:userId/movies/:movieId", (req, res) => {
    const { userId, movieId } = req.params;

    res.json({
        userId,
        movieId
    });
});
```

Request:

```http
GET /users/10/movies/614
```

Response:

```json
{
    "userId": "10",
    "movieId": "614"
}
```

**Important:** Route parameter values are strings.

### CineList Example

Our actual route:

```javascript
router.get("/:id", getMovieDetails);
```

Inside `getMovieDetails`:

```javascript
const { id } = req.params;
```

When the client requests:

```http
GET /api/movies/614
```

`req.params.id` contains:

```text
614
```

---

## 4. req.query — Query Parameters

Query parameters provide additional information through
the URL query string.

They are commonly used for:

- Searching
- Filtering
- Pagination
- Sorting

### Example

```javascript
app.get("/movies", (req, res) => {
    const { search, page } = req.query;

    res.json({
        search,
        page
    });
});
```

Request:

```http
GET /movies?search=batman&page=2
```

Response:

```json
{
    "search": "batman",
    "page": "2"
}
```

### Understanding the URL

```text
/movies?search=batman&page=2
```

- `?` starts the query string.
- `search=batman` is the first query parameter.
- `&` separates query parameters.
- `page=2` is the second query parameter.

### Important

Query parameter values are generally received as strings.

If you need a number, convert and validate it.

Example:

```javascript
const page = Number(req.query.page) || 1;
```

For production code, validate the value and enforce
reasonable limits.

### CineList Example

Our search endpoint:

```http
GET /api/movies/search?query=batman&page=1&limit=20
```

Inside `searchMovies`:

```javascript
const query = req.query.query;
const page = req.query.page;
const limit = req.query.limit;
```

We use these values to build the Trakt API request.

---

## 5. req.body — Request Body

The request body contains data sent by the client
as part of an HTTP request.

It is commonly used with:

- POST
- PUT
- PATCH

### Example

```javascript
app.use(express.json());

app.post("/users", (req, res) => {
    const { username, email } = req.body;

    res.json({
        username,
        email
    });
});
```

Request:

```http
POST /users
Content-Type: application/json
```

JSON body:

```json
{
    "username": "user123",
    "email": "user@example.com"
}
```

Response:

```json
{
    "username": "user123",
    "email": "user@example.com"
}
```

### Why Do We Use express.json()?

Express needs JSON body-parsing middleware to populate
`req.body` when the client sends JSON.

We register it using:

```javascript
app.use(express.json());
```

Without suitable body-parsing middleware,
`req.body` may be undefined.

**Security:** Never trust incoming request body data.
Validate and sanitize user input before using it.

---

## 6. req.headers — Request Headers

Headers carry additional information about an HTTP request.

Examples:

- Content-Type
- Authorization
- Accept
- User-Agent

### Example

```javascript
app.get("/headers", (req, res) => {
    const contentType = req.headers["content-type"];
    const userAgent = req.headers["user-agent"];

    res.json({
        contentType,
        userAgent
    });
});
```

### Authorization Header Example

A client may send a token:

```http
GET /api/profile
Authorization: Bearer example-token
```

Access it using:

```javascript
const authorization = req.headers.authorization;
```

This is commonly used in authentication systems.

**Note:** The example token is only illustrative.
Real tokens should be validated securely.

---

## 7. req.method and req.path

### req.method

Returns the HTTP method used by the client.

Example:

```javascript
app.use((req, res, next) => {
    console.log(req.method);
    next();
});
```

Possible values:

```text
GET
POST
PUT
PATCH
DELETE
```

### req.path

Returns the URL path without the query string.

Example request:

```http
GET /movies?query=batman&page=1
```

Code:

```javascript
console.log(req.path);
```

Output:

```text
/movies
```

### req.url vs req.path

| Property | Example Result |
|---|---|
| `req.url` | `/movies?query=batman&page=1` |
| `req.path` | `/movies` |

---

## 8. What is the Response Object (res)?

The response object provides methods to send a response
back to the client.

Important methods:

| Method | Purpose |
|---|---|
| `res.send()` | Sends a response |
| `res.json()` | Sends a JSON response |
| `res.status()` | Sets HTTP status code |
| `res.sendStatus()` | Sets status and sends its text |
| `res.set()` | Sets response headers |
| `res.redirect()` | Redirects the client |

---

## 9. res.send() — Sending a Response

`res.send()` sends a response to the client.

Example:

```javascript
app.get("/", (req, res) => {
    res.send("Welcome to CineList!");
});
```

Response:

```text
Welcome to CineList!
```

It can send text, HTML, buffers, and other supported
response content.

---

## 10. res.json() — Sending JSON Data

`res.json()` sends a JSON response.

Example:

```javascript
app.get("/api/status", (req, res) => {
    res.json({
        success: true,
        message: "Backend is running"
    });
});
```

Response:

```json
{
    "success": true,
    "message": "Backend is running"
}
```

### Why Do We Use JSON?

JSON is a lightweight data-interchange format.

It is commonly used for communication between frontend
and backend applications.

CineList sends movie information to React using JSON.

---

## 11. res.status() — Setting HTTP Status Codes

`res.status()` sets the HTTP response status code.

Example:

```javascript
app.get("/api/movies", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Movies fetched successfully"
    });
});
```

### Common Status Codes

| Status | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 204 | No Content |
| 400 | Bad Request |
| 401 | Unauthorized |
| 403 | Forbidden |
| 404 | Not Found |
| 500 | Internal Server Error |
| 503 | Service Unavailable |

We will study status codes and error handling
in detail in Note 13.

### Important: Method Chaining

Express allows us to chain response methods.

```javascript
res.status(200).json({
    success: true
});
```

Here:

1. `res.status(200)` sets the status code.
2. `.json()` sends the JSON response.

---

## 12. res.sendStatus()

`res.sendStatus()` sets the response status code
and sends its standard status message.

Example:

```javascript
app.get("/status", (req, res) => {
    res.sendStatus(200);
});
```

This sends an HTTP 200 response.

Difference:

```javascript
res.status(200).json({
    message: "Success"
});
```

This sends a JSON response with a custom message.

---

## 13. res.set() — Setting Response Headers

We can set custom response headers using `res.set()`.

Example:

```javascript
app.get("/custom-header", (req, res) => {
    res.set("X-App-Name", "CineList");

    res.send("Custom header added");
});
```

The response contains:

```http
X-App-Name: CineList
```

Headers provide metadata about the response.

---

## 14. res.redirect() — Redirecting a Client

`res.redirect()` sends a redirect response.

Example:

```javascript
app.get("/old-page", (req, res) => {
    res.redirect("/new-page");
});
```

The client is instructed to navigate to the new URL.

Redirects are useful when a resource or page has moved.

---

## 15. Difference Between req and res

| req | res |
|---|---|
| Represents incoming request | Represents outgoing response |
| Contains client data | Sends data to client |
| `req.params` | `res.status()` |
| `req.query` | `res.json()` |
| `req.body` | `res.send()` |
| `req.headers` | `res.set()` |

**Remember:**

- `req` = What the client sent.
- `res` = What the server sends back.

---

## 16. CineList Real-World Example

Let's understand how our search controller uses
the request and response objects.

Simplified example:

```javascript
export async function searchMovies(req, res) {
    try {
        const query = req.query.query;

        if (!query) {
            return res.status(400).json({
                success: false,
                message: "Search query is required."
            });
        }

        const movies = [
            {
                id: 1,
                title: "Batman"
            }
        ];

        return res.status(200).json({
            success: true,
            results: movies
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Unable to search movies."
        });
    }
}
```

### Understanding the Flow

1. React sends a search request.
2. Express passes the request to `searchMovies`.
3. `req.query.query` reads the search term.
4. The controller validates the input.
5. The controller processes the request.
6. `res.status(200).json()` sends the result.
7. React receives the response.

**Note:** This is a simplified teaching example.
Our actual controller fetches data from Trakt and
formats the returned movie information.

---

## 17. Common Mistakes

### Mistake 1: Forgetting express.json()

Incorrect setup:

```javascript
const app = express();

app.post("/users", (req, res) => {
    console.log(req.body);
});
```

If JSON body-parsing middleware is missing,
`req.body` may be undefined.

Correct setup:

```javascript
app.use(express.json());
```

### Mistake 2: Treating Query Parameters as Numbers

Incorrect assumption:

```javascript
const page = req.query.page;
```

`page` is generally a string.

Convert and validate it before numerical operations.

```javascript
const page = Number.parseInt(req.query.page, 10) || 1;
```

### Mistake 3: Sending Multiple Responses

Incorrect:

```javascript
app.get("/", (req, res) => {
    res.send("First response");
    res.send("Second response");
});
```

A request should not receive multiple final responses.

Correct:

```javascript
app.get("/", (req, res) => {
    return res.send("Response sent once");
});
```

### Mistake 4: Forgetting return After Validation

Consider:

```javascript
if (!query) {
    res.status(400).json({
        message: "Query required"
    });
}
```

The function may continue executing after sending
the error response.

Better:

```javascript
if (!query) {
    return res.status(400).json({
        message: "Query required"
    });
}
```

The `return` stops further execution of the current
function path.

---

## 18. Interview Questions

### Q1. What is the Express request object?

The request object represents the incoming HTTP request
and contains information sent by the client.

### Q2. What is the Express response object?

The response object provides methods to send HTTP
responses back to the client.

### Q3. What is the difference between req.params and req.query?

`req.params` reads route parameters.

`req.query` reads query string parameters.

### Q4. What is req.body?

It contains the request body sent by the client.

For JSON requests, we generally use `express.json()`
to parse the body.

### Q5. What is the difference between res.send() and res.json()?

`res.send()` sends a response.

`res.json()` specifically sends a JSON response.

### Q6. What does res.status() do?

It sets the HTTP response status code.

### Q7. Why do we use return with res.json()?

It helps stop the current function path after sending
a response and prevents accidental additional responses.

### Q8. What is the difference between req.url and req.path?

`req.url` includes the query string.

`req.path` contains only the URL path.

---

## 19. Quick Revision

| Property / Method | Purpose |
|---|---|
| `req.method` | HTTP method |
| `req.url` | Request URL |
| `req.path` | URL path |
| `req.params` | Route parameters |
| `req.query` | Query parameters |
| `req.body` | Request body |
| `req.headers` | Request headers |
| `res.send()` | Send response |
| `res.json()` | Send JSON |
| `res.status()` | Set status code |
| `res.sendStatus()` | Send status response |
| `res.set()` | Set response header |
| `res.redirect()` | Redirect client |

---

## 20. Practical Tasks

### Task 1: Route Parameters

Create this endpoint:

```http
GET /movies/:id
```

Return the movie ID using `req.params`.

Test:

```text
http://localhost:5000/movies/614
```

### Task 2: Query Parameters

Create this endpoint:

```http
GET /search?query=batman&page=2
```

Return the search query and page number using `req.query`.

### Task 3: Request Body

Create a POST endpoint:

```http
POST /users
```

Read `username` and `email` from `req.body`.

Test it using Postman with a JSON body.

### Task 4: Response Status

Create an endpoint that returns:

- Status code: 200
- JSON property: `success: true`
- Message: `Request completed successfully`

### Task 5: Explain

Answer these questions:

1. What is the difference between `req.params` and `req.query`?
2. Why do we use `express.json()`?
3. What is the difference between `res.send()` and `res.json()`?
4. Why should we use `return` after sending a validation error?
5. How does CineList read the search term from the URL?

---

## 21. Final Revision Checklist

- [ ] Understand request and response objects.
- [ ] Understand req.params.
- [ ] Understand req.query.
- [ ] Understand req.body.
- [ ] Understand req.headers.
- [ ] Understand req.method and req.path.
- [ ] Understand res.send().
- [ ] Understand res.json().
- [ ] Understand res.status().
- [ ] Understand res.sendStatus().
- [ ] Understand res.set() and res.redirect().
- [ ] Understand request-response flow in CineList.
- [ ] Complete practical tasks.

---

**Status:** Completed

**Next Topic:** 07. Middleware — CORS and express.json()
