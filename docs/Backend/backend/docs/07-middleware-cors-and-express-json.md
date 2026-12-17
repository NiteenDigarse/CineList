
# 07. Middleware — CORS and express.json()

## 1. What is Middleware?

Middleware is a function that executes during the
request-response lifecycle of an Express application.

Middleware functions can:

1. Execute code.
2. Access the request object (`req`).
3. Access the response object (`res`).
4. Modify request or response objects.
5. End the request-response cycle.
6. Pass control to the next middleware using `next()`.

### Simple Understanding

Middleware works like a processing layer between
the incoming request and the final route handler.

```text
       Client Request
             |
             v
        Middleware 1
             |
             v
        Middleware 2
             |
             v
         Route Handler
             |
             v
       Client Response
```

### CineList Example

In our `server.js`:

```javascript
app.use(cors());
app.use(express.json());
```

Both are middleware registrations.

- `cors()` handles Cross-Origin Resource Sharing.
- `express.json()` parses incoming JSON request bodies.

---

## 2. Why Do We Need Middleware?

Middleware helps us perform common operations
before a request reaches its final route handler.

Examples:

- Parsing JSON request bodies.
- Handling CORS.
- Authentication.
- Request validation.
- Logging.
- Error handling.

Instead of repeating the same logic in every route,
we can register middleware centrally.

### Benefits

1. Code reusability.
2. Separation of concerns.
3. Better request processing.
4. Easier maintenance.
5. Centralized application logic.

---

## 3. Middleware Function Structure

A typical Express middleware function receives three arguments:

```javascript
function myMiddleware(req, res, next) {
    // Middleware logic

    next();
}
```

### Understanding the Arguments

| Argument | Purpose |
|---|---|
| `req` | Incoming request object |
| `res` | Outgoing response object |
| `next` | Passes control to the next middleware or route handler |

### What is next()?

`next()` passes control to the next middleware
or route handler in the processing chain.

Example:

```javascript
function logger(req, res, next) {
    console.log("Request received");

    next();
}
```

Register it:

```javascript
app.use(logger);
```

Now the middleware runs for incoming requests
that reach it in the application.

**Important:** If middleware neither sends a response
nor calls `next()`, the request may remain pending.

---

## 4. Creating Custom Middleware

Let's create a simple logging middleware.

```javascript
function requestLogger(req, res, next) {
    console.log("Method:", req.method);
    console.log("URL:", req.url);

    next();
}
```

Register it:

```javascript
app.use(requestLogger);
```

Now send a request:

```http
GET /movies
```

Terminal output:

```text
Method: GET
URL: /movies
```

### Execution Flow

1. Client sends a request.
2. `requestLogger` executes.
3. It prints the HTTP method and URL.
4. `next()` passes control forward.
5. The matching route handler executes.

---

## 5. Types of Express Middleware

Express middleware can be classified into several categories.

### 5.1 Application-Level Middleware

Registered on the Express application using `app.use()`
or an HTTP method.

Example:

```javascript
app.use((req, res, next) => {
    console.log("Application middleware");
    next();
});
```

It can apply to many routes depending on
how it is registered.

### 5.2 Router-Level Middleware

Registered on an Express router using `router.use()`
or a router method.

Example:

```javascript
import express from "express";

const router = express.Router();

router.use((req, res, next) => {
    console.log("Movie router middleware");
    next();
});
```

This middleware applies to requests handled
through that router, according to its registration.

### 5.3 Built-in Middleware

Express provides built-in middleware.

Examples:

```javascript
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
```

### 5.4 Third-Party Middleware

Middleware installed from external npm packages.

Examples:

- `cors`
- `morgan`
- `helmet`

Our CineList backend uses the `cors` package.

### 5.5 Error-Handling Middleware

Special middleware used to handle errors.

It has four parameters:

```javascript
function errorHandler(err, req, res, next) {
    console.error(err);

    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    });
}
```

We will study error handling in detail later.

---

## 6. Middleware Execution Order

Middleware executes in the order in which it is registered.

Example:

```javascript
app.use((req, res, next) => {
    console.log("Middleware 1");
    next();
});

app.use((req, res, next) => {
    console.log("Middleware 2");
    next();
});

app.get("/", (req, res) => {
    console.log("Route Handler");
    res.send("Welcome to CineList");
});
```

Terminal output:

```text
Middleware 1
Middleware 2
Route Handler
```

### Important Rule

Middleware registration order matters.

If a middleware is registered after a route,
it generally will not execute for requests already
handled by that route.

---

## 7. What is CORS?

CORS stands for **Cross-Origin Resource Sharing**.

It is a browser security mechanism that controls
whether a web page from one origin can access resources
from another origin.

### What is an Origin?

An origin consists of three parts:

1. Protocol
2. Hostname
3. Port

Example:

```text
Frontend:
http://localhost:5173

Backend:
http://localhost:5000
```

These are different origins because their ports differ.

Even though both applications run on localhost,
their origins are different.

### Why Does CORS Matter?

Suppose:

- React frontend runs on port 5173.
- Express backend runs on port 5000.

React sends a request:

```javascript
fetch("http://localhost:5000/api/movies/popular");
```

The browser applies its same-origin policy.

The backend must provide appropriate CORS permission
for the browser to allow the frontend to read
the cross-origin response.

---

## 8. What is the Same-Origin Policy?

The Same-Origin Policy is a browser security mechanism
that restricts how documents or scripts from one origin
can interact with resources from another origin.

Two URLs have the same origin only when their:

- Protocol matches.
- Hostname matches.
- Port matches.

Example:

```text
http://localhost:5000
http://localhost:5000
```

These have the same origin.

But:

```text
http://localhost:5173
http://localhost:5000
```

These have different origins.

**Important:** CORS is a controlled mechanism that allows
servers to grant cross-origin access. It does not disable
the browser's same-origin security model.

---

## 9. Installing the CORS Package

We use the `cors` npm package in CineList.

Install it using:

```bash
npm install cors
```

Import it:

```javascript
import cors from "cors";
```

Register it:

```javascript
app.use(cors());
```

### What Does cors() Do?

`cors()` creates Express middleware that adds
appropriate CORS response headers.

By default, the package configuration allows
requests from any origin.

For development, this can be convenient.

For production, configure allowed origins explicitly.

---

## 10. Configuring CORS Properly

### Development Configuration

Our current setup:

```javascript
app.use(cors());
```

This uses the default permissive CORS configuration.

### Specific Origin Configuration

A more restricted configuration:

```javascript
app.use(cors({
    origin: "http://localhost:5173"
}));
```

This allows the specified frontend origin.

### Multiple Allowed Origins

```javascript
const allowedOrigins = [
    "http://localhost:5173",
    "https://cinelist.example.com"
];

app.use(cors({
    origin: allowedOrigins
}));
```

The production URL above is an illustrative example,
not our actual deployed frontend URL.

**Important:**

- CORS is not authentication.
- CORS does not protect API keys.
- Non-browser clients such as curl and Postman
  are not restricted by browser CORS enforcement.
- Never treat CORS as a substitute for server-side security.

---

## 11. What is express.json()?

`express.json()` is built-in Express middleware.

It parses incoming requests containing JSON payloads
and makes the parsed data available through `req.body`.

Example:

```javascript
app.use(express.json());
```

### Why Do We Need It?

Suppose the frontend sends:

```json
{
    "username": "user123",
    "email": "user@example.com"
}
```

Without JSON parsing middleware, Express will not
automatically provide the parsed JSON object in `req.body`.

With:

```javascript
app.use(express.json());
```

We can access:

```javascript
req.body.username;
req.body.email;
```

### Important

`express.json()` parses JSON request bodies.

It does not automatically parse every type of request body.

For example, form submissions using URL-encoded data
can be handled using:

```javascript
app.use(express.urlencoded({ extended: true }));
```

---

## 12. Understanding express.urlencoded()

This middleware parses incoming URL-encoded form data.

Example form data:

```text
username=user123&email=user@example.com
```

Register middleware:

```javascript
app.use(express.urlencoded({
    extended: true
}));
```

After parsing:

```javascript
req.body.username;
req.body.email;
```

### Difference Between express.json() and express.urlencoded()

| express.json() | express.urlencoded() |
|---|---|
| Parses JSON payloads | Parses URL-encoded payloads |
| Commonly used with JSON APIs | Commonly used with HTML form submissions |
| `Content-Type: application/json` | `Content-Type: application/x-www-form-urlencoded` |

---

## 13. Middleware and express.json() in CineList

Our actual `server.js` contains:

```javascript
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import movieRoutes from "./routes/movieRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("CineList Backend is running!");
});

app.use("/api/movies", movieRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`CineList server running on port ${PORT}`);
});
```

### Understanding the Middleware

**1. CORS Middleware**

```javascript
app.use(cors());
```

Allows browser-based frontend applications
to access the backend according to the configured
CORS policy.

**2. JSON Parsing Middleware**

```javascript
app.use(express.json());
```

Parses incoming JSON request bodies and makes
the resulting data available in `req.body`.

**3. Registration Order**

Both middleware functions are registered before
the movie routes.

Therefore, they can process applicable requests
before those requests reach the route handlers.

---

## 14. Complete Middleware Execution Example

Consider this code:

```javascript
import express from "express";

const app = express();

function logger(req, res, next) {
    console.log("Request received");
    next();
}

app.use(logger);
app.use(express.json());

app.post("/users", (req, res) => {
    console.log(req.body);

    res.status(201).json({
        success: true,
        message: "User created"
    });
});

app.listen(5000);
```

Client sends:

```http
POST /users
Content-Type: application/json
```

Request body:

```json
{
    "username": "user123"
}
```

### Execution Flow

1. Express receives the request.
2. `logger` middleware executes.
3. `next()` passes control forward.
4. `express.json()` parses the JSON body.
5. The `/users` route executes.
6. `req.body` contains the parsed object.
7. The server sends a JSON response.

---

## 15. Common Middleware Mistakes

### Mistake 1: Forgetting next()

Incorrect:

```javascript
function logger(req, res, next) {
    console.log("Request received");
}
```

Problem:

The middleware neither sends a response nor passes
control forward.

Correct:

```javascript
function logger(req, res, next) {
    console.log("Request received");
    next();
}
```

### Mistake 2: Registering JSON Middleware Too Late

Incorrect order:

```javascript
app.post("/users", (req, res) => {
    console.log(req.body);
    res.json(req.body);
});

app.use(express.json());
```

The earlier route can handle the request before
the JSON middleware is reached.

Correct order:

```javascript
app.use(express.json());

app.post("/users", (req, res) => {
    console.log(req.body);
    res.json(req.body);
});
```

### Mistake 3: Assuming CORS Provides Authentication

CORS does not verify a user's identity.

Authentication and authorization must be implemented
separately on the server.

### Mistake 4: Allowing Every Origin in Production Without Review

Using:

```javascript
app.use(cors());
```

allows every origin by default.

For production applications, configure allowed origins
according to the application's requirements.

---

## 16. Interview Questions

### Q1. What is middleware in Express.js?

Middleware is a function that executes during
the request-response lifecycle and can process
requests, modify objects, send responses, or pass
control to the next middleware.

### Q2. What are the parameters of middleware?

Common middleware receives:

- `req`
- `res`
- `next`

### Q3. What is the purpose of next()?

It passes control to the next middleware or route handler.

### Q4. What is CORS?

CORS stands for Cross-Origin Resource Sharing.
It allows servers to specify which origins can access
their resources through browser-based cross-origin requests.

### Q5. Why do we use the cors package?

It provides Express middleware for configuring
CORS response headers.

### Q6. What is express.json()?

It is built-in Express middleware that parses incoming
JSON request bodies and makes the parsed data available
through `req.body`.

### Q7. What is the difference between express.json()
and express.urlencoded()?

`express.json()` parses JSON payloads.

`express.urlencoded()` parses URL-encoded form payloads.

### Q8. Does CORS provide API security?

No. CORS is a browser cross-origin access mechanism.
It does not replace authentication or authorization.

### Q9. Why does middleware order matter?

Middleware executes in registration order.
Incorrect ordering can prevent a middleware from
processing requests before route handlers.

### Q10. What happens if middleware does not call next()
or send a response?

The request may remain pending because processing
does not continue and no response is sent.

---

## 17. Quick Revision

| Concept | Meaning |
|---|---|
| Middleware | Request-response processing function |
| `req` | Incoming request |
| `res` | Outgoing response |
| `next()` | Passes control forward |
| Application middleware | Registered on Express app |
| Router middleware | Registered on Express router |
| Built-in middleware | Provided by Express |
| Third-party middleware | Installed from external packages |
| CORS | Cross-Origin Resource Sharing |
| Same-Origin Policy | Browser security restriction |
| `cors()` | CORS middleware |
| `express.json()` | Parses JSON request bodies |
| `express.urlencoded()` | Parses URL-encoded form bodies |

---

## 18. Practical Tasks

### Task 1: Create Custom Middleware

Create a middleware named `requestLogger`.

It should print:

- HTTP method.
- Request URL.
- Message: `Request received`.

Register it using `app.use()`.

### Task 2: Test Middleware Order

Create two middleware functions.

Print:

```text
Middleware 1
Middleware 2
Route Handler
```

Use `next()` to pass control forward.

### Task 3: Test express.json()

Create a POST endpoint:

```http
POST /api/test
```

Send this JSON body using Postman:

```json
{
    "title": "Interstellar",
    "year": 2014
}
```

Return the received data using `res.json()`.

### Task 4: Test CORS

Check that your React frontend running on port 5173
can send requests to your backend running on port 5000.

### Task 5: Explain

Answer these questions:

1. What is middleware?
2. Why do we use `next()`?
3. What is the difference between `cors()` and
   `express.json()`?
4. Why should middleware be registered before routes?
5. Why is CORS not an authentication mechanism?

---

## 19. Final Revision Checklist

- [ ] Understand middleware.
- [ ] Understand the request-response lifecycle.
- [ ] Understand req, res, and next.
- [ ] Understand custom middleware.
- [ ] Understand application-level middleware.
- [ ] Understand router-level middleware.
- [ ] Understand built-in middleware.
- [ ] Understand third-party middleware.
- [ ] Understand error-handling middleware.
- [ ] Understand middleware execution order.
- [ ] Understand CORS.
- [ ] Understand Same-Origin Policy.
- [ ] Understand express.json().
- [ ] Understand express.urlencoded().
- [ ] Understand CineList middleware configuration.
- [ ] Complete practical tasks.

---

**Status:** Completed

**Next Topic:** 08. Environment Variables & dotenv
