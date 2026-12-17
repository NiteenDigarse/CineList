
# 04. Express.js & Server Setup

## 1. What is Express.js?

Express.js is a lightweight and flexible web framework for Node.js.

It provides features that make it easier to build web servers
and REST APIs.

Node.js provides the runtime environment, while Express.js
provides tools for handling HTTP requests, routes, middleware,
and responses.

### Simple Understanding

Without Express.js:

We need to use Node.js built-in HTTP module and handle
many server-related tasks manually.

With Express.js:

We can create a server and define API routes using a
simpler programming interface.

### Node.js vs Express.js

| Node.js | Express.js |
|---|---|
| JavaScript runtime | Web framework |
| Executes JavaScript | Helps build web applications and APIs |
| Provides built-in HTTP module | Provides a higher-level routing and middleware API |
| Can create servers | Makes server development easier |

**Remember:** Express.js runs on top of Node.js. It does not
replace Node.js.

---

## 2. Why Do We Use Express.js?

Express.js simplifies backend development.

### Major Features

1. Routing
2. Middleware support
3. HTTP request handling
4. HTTP response handling
5. Error-handling support
6. API development

### CineList Example

Our backend uses Express.js to create endpoints such as:

```http
GET /api/movies/trending
GET /api/movies/popular
GET /api/movies/search
GET /api/movies/614
```

Express receives these requests and connects them to
the appropriate controller functions.

---

## 3. Installing Express.js

First, navigate to the backend folder:

```bash
cd backend
```

Install Express:

```bash
npm install express
```

This installs Express as a project dependency.

After installation, the `package.json` file contains
Express in its dependencies.

Example:

```json
{
    "dependencies": {
        "express": "^5.3.0"
    }
}
```

**Note:** The exact version depends on the version installed
in your project.

---

## 4. Creating an Express Application

To use Express, first import it.

```javascript
import express from "express";
```

Now create an application:

```javascript
const app = express();
```

### Understanding the Code

**Step 1: Import Express**

```javascript
import express from "express";
```

Imports the Express package into our file.

**Step 2: Create an Express Application**

```javascript
const app = express();
```

Calls the Express function and creates an application instance.

The `app` object provides methods for configuring the
server and handling requests.

Important methods include:

| Method | Purpose |
|---|---|
| `app.get()` | Handles GET requests |
| `app.post()` | Handles POST requests |
| `app.put()` | Handles PUT requests |
| `app.delete()` | Handles DELETE requests |
| `app.use()` | Registers middleware |
| `app.listen()` | Starts the server |

---

## 5. Creating a Basic Express Server

Let's create a simple Express server.

File: `server.js`

```javascript
import express from "express";

const app = express();

app.get("/", (req, res) => {
    res.send("Hello from CineList Backend!");
});

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

### Understanding the Code

**1. Import Express**

```javascript
import express from "express";
```

Imports the Express framework.

**2. Create Application**

```javascript
const app = express();
```

Creates an Express application instance.

**3. Define a Route**

```javascript
app.get("/", (req, res) => {
    res.send("Hello from CineList Backend!");
});
```

When a client sends a GET request to `/`,
Express executes this callback.

**4. Define the Port**

```javascript
const PORT = 5000;
```

The server will listen on port 5000.

**5. Start the Server**

```javascript
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

Starts the HTTP server and listens for incoming requests.

---

## 6. What is a Port?

A port is a logical communication endpoint used by
applications to receive network traffic.

An IP address identifies a host on a network, while a
port helps identify the application or service receiving
the traffic.

### Example

```text
http://localhost:5000
```

| Part | Meaning |
|---|---|
| `http` | Protocol |
| `localhost` | Local machine |
| `5000` | Port number |

### Common Development Ports

| Port | Common Usage |
|---|---|
| 3000 | React or Node.js development |
| 4000 | Backend development |
| 5000 | Backend development |
| 5173 | Vite development server |
| 8080 | Web applications and development servers |

These are common conventions, not fixed requirements.

### What is localhost?

`localhost` refers to the current machine.

It commonly resolves to the loopback IP address:

```text
127.0.0.1
```

When we open:

```text
http://localhost:5000
```

the browser sends a request to a service running on
port 5000 of our own machine.

---

## 7. Understanding req and res

Express route callbacks commonly receive two important objects:

```javascript
app.get("/", (req, res) => {
    res.send("Hello!");
});
```

### req — Request Object

The `req` object represents the incoming HTTP request.

It contains information such as:

- Request URL
- HTTP method
- Route parameters
- Query parameters
- Request headers
- Request body

### res — Response Object

The `res` object represents the HTTP response.

It provides methods to send data back to the client.

Examples:

```javascript
res.send("Hello!");
res.json({ message: "Success" });
res.status(200);
```

We will study request and response objects in detail
in a later topic.

---

## 8. What is a Route?

A route defines how the server responds to a particular
HTTP method and URL.

Example:

```javascript
app.get("/movies", (req, res) => {
    res.send("Movie list");
});
```

Here:

- `app.get()` defines a GET route.
- `/movies` is the route path.
- `req` represents the incoming request.
- `res` represents the response.

When a client sends:

```http
GET /movies
```

the route callback executes.

### Important

Routes are used to organize API endpoints.

We will study HTTP methods, routes, and endpoints in detail
in Note 05.

---

## 9. What is app.listen()?

`app.listen()` starts an HTTP server and makes it listen
for incoming connections on the specified port.

Syntax:

```javascript
app.listen(port, callback);
```

Example:

```javascript
app.listen(5000, () => {
    console.log("Server started!");
});
```

Here:

- `5000` is the listening port.
- The callback executes after the server starts listening.

**Important:** Defining routes does not automatically start
the server. We need to call `app.listen()`.

---

## 10. Understanding Our Actual CineList server.js

Our current `server.js`:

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

### Understanding Each Part

**1. Importing Packages**

```javascript
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
```

Imports the required packages.

**2. Importing Movie Routes**

```javascript
import movieRoutes from "./routes/movieRoutes.js";
```

Imports the router defined in `movieRoutes.js`.

**3. Loading Environment Variables**

```javascript
dotenv.config();
```

Loads variables from the `.env` file into `process.env`.

**4. Creating the Application**

```javascript
const app = express();
```

Creates the Express application.

**5. Registering Middleware**

```javascript
app.use(cors());
app.use(express.json());
```

Registers middleware that helps handle cross-origin
requests and JSON request bodies.

We will study middleware in detail in Note 07.

**6. Creating a Root Route**

```javascript
app.get("/", (req, res) => {
    res.send("CineList Backend is running!");
});
```

Provides a simple response when someone visits the root URL.

**7. Registering Movie Routes**

```javascript
app.use("/api/movies", movieRoutes);
```

Mounts the movie router under `/api/movies`.

For example, if `movieRoutes.js` contains:

```javascript
router.get("/popular", getPopularMovies);
```

The complete endpoint becomes:

```http
GET /api/movies/popular
```

**8. Selecting the Port**

```javascript
const PORT = process.env.PORT || 5000;
```

Uses the environment variable if available.
Otherwise, it uses port 5000.

**9. Starting the Server**

```javascript
app.listen(PORT, () => {
    console.log(`CineList server running on port ${PORT}`);
});
```

Starts the backend server.

---

## 11. Starting the CineList Backend

Our `package.json` contains:

```json
{
    "scripts": {
        "start": "node src/server.js",
        "dev": "nodemon src/server.js"
    }
}
```

### Development Mode

```bash
npm run dev
```

Uses Nodemon to restart the server automatically
when files change.

### Normal Start

```bash
npm start
```

Starts the server using Node.js directly.

### Expected Terminal Output

```text
CineList server running on port 5000
```

### Testing in Browser

Open:

```text
http://localhost:5000/
```

Expected response:

```text
CineList Backend is running!
```

---

## 12. Common Errors

### Error 1: Cannot find package 'express'

Possible reason:

Express is not installed in the backend project.

Solution:

```bash
npm install express
```

### Error 2: EADDRINUSE

Example:

```text
Error: listen EADDRINUSE: address already in use
```

Meaning:

Another process is already using the requested port.

Solution:

- Check whether another backend server is running.
- Stop the existing process.
- Or use another available port.

### Error 3: Cannot GET /

Possible reasons:

- The root route is not defined.
- The URL is incorrect.
- The server is running on a different port.

### Error 4: SyntaxError or Import Error

Possible reasons:

- Incorrect import path.
- Missing file extension.
- Incorrect named/default import.
- Module configuration problem.

Check the relevant import and export statements.

---

## 13. Interview Questions

### Q1. What is Express.js?

Express.js is a lightweight web framework for Node.js
used to build web applications and REST APIs.

### Q2. Is Express.js a replacement for Node.js?

No. Express.js runs on top of Node.js and provides
a higher-level API for web development.

### Q3. What is an Express application?

It is an application instance created by calling
the Express function.

### Q4. What is app.listen()?

It starts the HTTP server and listens for incoming
connections on a specified port.

### Q5. What is localhost?

It refers to the current machine and is commonly
used for local development.

### Q6. What is a port?

A port is a logical communication endpoint that helps
identify a particular application or service on a host.

### Q7. What is the difference between req and res?

`req` represents the incoming request.

`res` represents the outgoing response.

### Q8. Why do we use Express.js?

It simplifies routing, middleware management,
HTTP request handling, and API development.

---

## 14. Quick Revision

| Concept | Meaning |
|---|---|
| Express.js | Node.js web framework |
| app | Express application instance |
| app.get() | Defines a GET route |
| app.use() | Registers middleware or mounts a router |
| app.listen() | Starts the HTTP server |
| req | Request object |
| res | Response object |
| localhost | Current machine |
| Port | Logical communication endpoint |
| Route | HTTP method and URL handling rule |

---

## 15. Practical Tasks

### Task 1: Create a Test Server

Create a file named `test-server.js`.

Write an Express server that:

1. Runs on port 5001.
2. Defines a GET route `/`.
3. Returns the message `Welcome to Express.js!`.
4. Prints a server-started message in the terminal.

### Task 2: Add Another Route

Create a GET route:

```http
GET /about
```

Return:

```text
This is the CineList backend.
```

### Task 3: Test the Routes

Open these URLs in your browser:

```text
http://localhost:5001/
http://localhost:5001/about
```

Check whether both responses are correct.

### Task 4: Explain

Answer these questions:

1. Why do we call `express()`?
2. What is the purpose of `app.listen()`?
3. What is the difference between `localhost` and a port?
4. What happens when we write `app.use("/api/movies", movieRoutes)`?

---

## 16. Final Revision Checklist

- [ ] Understand Express.js.
- [ ] Understand Node.js vs Express.js.
- [ ] Install Express.js.
- [ ] Create an Express application.
- [ ] Create a basic Express server.
- [ ] Understand localhost and ports.
- [ ] Understand req and res.
- [ ] Understand routes.
- [ ] Understand app.listen().
- [ ] Understand CineList server.js.
- [ ] Complete practical tasks.

---

**Status:** Completed

**Next Topic:** 05. HTTP Methods, Routes & Endpoints
