


# 01. Backend Architecture & Project Structure

## 1. What is Backend?

Backend is the server-side part of an application. It handles business
logic, processes client requests, communicates with databases or
external APIs, and sends responses to the frontend.

### Example: CineList

When a user searches for a movie:

1. React frontend sends a request to the backend.
2. Backend receives and processes the request.
3. Backend fetches movie data from the Trakt API.
4. Backend fetches movie artwork from the Fanart API.
5. Backend processes and formats the data.
6. Backend sends a JSON response to the frontend.
7. React displays the movies to the user.

---

## 2. Frontend vs Backend

| Frontend | Backend |
|---|---|
| User interface | Server-side logic |
| React | Node.js |
| Components | Controllers |
| CSS | Express.js |
| User interaction | API integration |
| Data presentation | Data processing |

**Remember:**

- Frontend handles what the user sees and interacts with.
- Backend handles how application data is processed and delivered.

---

## 3. CineList Backend Architecture

Our CineList backend follows this request-processing architecture:

```text
React Frontend
      |
      | HTTP Request
      v
Express Server
      |
      v
Routes
      |
      v
Controllers
      |
      +------------------+
      |                  |
      v                  v
   Trakt API          Fanart API
   Movie Data         Movie Artwork
      |                  |
      +--------+---------+
               |
               v
        Data Processing
               |
               v
         JSON Response
               |
               v
        React Frontend
```

### Responsibilities

| Component | Responsibility |
|---|---|
| React | Displays data and handles user interaction |
| Express Server | Receives HTTP requests |
| Routes | Matches URLs with controller functions |
| Controllers | Handles application logic |
| Trakt API | Provides movie information |
| Fanart API | Provides movie artwork |
| Utils | Provides reusable helper functions |

---

## 4. Backend Project Structure

Our current CineList backend structure:

```text
backend/
│
├── src/
│   ├── config/
│   │   ├── trakt.js
│   │   ├── fanart.js
│   │   └── tmdb.js
│   │
│   ├── controllers/
│   │   └── movieController.js
│   │
│   ├── routes/
│   │   └── movieRoutes.js
│   │
│   ├── middleware/
│   │
│   ├── utils/
│   │   └── cache.js
│   │
│   └── server.js
│
├── .env
├── .env.example
├── .gitignore
└── package.json
```

---

## 5. Folder Responsibilities

### 5.1 config/

Stores configuration and external API communication logic.

Current files:

- `trakt.js` - Communicates with the Trakt API.
- `fanart.js` - Fetches movie posters and backdrops.
- `tmdb.js` - Old TMDB configuration; currently unused.

### 5.2 controllers/

Contains application logic for handling incoming requests.

Current file:

- `movieController.js`

Responsibilities:

- Fetch trending movies.
- Fetch popular movies.
- Search movies.
- Fetch movie details.
- Filter movies by genre.
- Format movie data.

### 5.3 routes/

Defines API endpoints and connects them to controller functions.

Current file:

- `movieRoutes.js`

Example endpoints:

```http
GET /api/movies/trending
GET /api/movies/popular
GET /api/movies/search
GET /api/movies/genre/action
GET /api/movies/614
```

### 5.4 middleware/

Contains functions that execute during the request-response lifecycle.

Examples:

- Authentication middleware.
- Request validation.
- Error handling.
- Logging.

### 5.5 utils/

Contains reusable helper functions.

Current file:

- `cache.js`

Responsibilities:

- Store API responses temporarily.
- Check whether cached data exists.
- Remove expired cache entries.
- Reduce unnecessary external API requests.

### 5.6 server.js

Main entry point of the backend application.

Responsibilities:

- Initialize Express.
- Register middleware.
- Register API routes.
- Start the HTTP server.

### 5.7 .env

Stores private environment variables.

Example:

```env
PORT=5000
TRAKT_CLIENT_ID=your_client_id
FANART_API_KEY=your_api_key
```

**Important:** Never upload the real `.env` file to GitHub.

### 5.8 .gitignore

Specifies which files Git should ignore.

Example:

```gitignore
node_modules/
.env
```

### 5.9 package.json

Contains:

- Project metadata.
- Dependencies.
- Development dependencies.
- npm scripts.
- Module configuration.

---

## 6. Request-Response Lifecycle

Let's understand the complete lifecycle using this endpoint:

```http
GET /api/movies/popular
```

Execution flow:

1. React sends an HTTP GET request.
2. Express receives the request.
3. `movieRoutes.js` matches `/popular`.
4. `getPopularMovies()` controller executes.
5. `traktFetch()` requests data from Trakt.
6. `formatMovie()` converts the response into our standard movie format.
7. `addMovieArtwork()` fetches artwork from Fanart.
8. Express sends the final JSON response.
9. React receives and displays the movies.

### Important Concept

A request-response lifecycle describes how a request travels through
the backend and how the server generates a response.

---

## 7. Important Backend Architecture Concepts

### 7.1 Modularity

Modularity means dividing an application into smaller, independent
modules, where each module has a specific responsibility.

Example:

- Routes handle endpoint definitions.
- Controllers handle request logic.
- Config handles external API communication.
- Utils provide reusable functions.

### 7.2 Separation of Concerns (SoC)

Separation of Concerns means keeping different responsibilities
separate instead of mixing all application logic in one file.

Example:

We do not put all movie API logic inside `server.js`.

Instead:

- `server.js` initializes the application.
- `movieRoutes.js` defines movie endpoints.
- `movieController.js` handles movie operations.
- `trakt.js` communicates with Trakt.

**Benefits:**

- Easier debugging.
- Easier maintenance.
- Better code organization.
- Easier testing.

### 7.3 Maintainability

Maintainability means how easily developers can understand, modify,
debug, and improve an application.

### 7.4 Scalability

Scalability means the ability of an application to handle increasing
users, requests, and workload by expanding its resources or architecture.

---

## 8. Why Not Put Everything in server.js?

Putting all application logic inside `server.js` creates problems:

- The file becomes too large.
- Different responsibilities get mixed.
- Debugging becomes difficult.
- Reusing logic becomes harder.
- Testing individual parts becomes difficult.

A modular architecture keeps the application organized and easier
to extend.

---

## 9. Interview Questions

### Q1. What is backend development?

Backend development involves building the server-side logic of an
application, processing requests, handling data, and communicating
with databases or external services.

### Q2. What is the difference between routes and controllers?

Routes define API endpoints and connect them to controller functions.

Controllers contain the application logic that processes requests
and sends responses.

### Q3. Why do we use a separate config folder?

To organize configuration and external service communication logic
in separate modules.

### Q4. What is Separation of Concerns?

It is a software design principle in which different parts of an
application handle different responsibilities.

### Q5. Why is modular architecture useful?

It improves maintainability, code reuse, testing, debugging, and
future development.

---

## 10. Quick Revision

| Concept | Meaning |
|---|---|
| Backend | Server-side application logic |
| Architecture | Overall application design |
| Modularity | Dividing code into modules |
| Separation of Concerns | Keeping responsibilities separate |
| Maintainability | Ease of modifying and debugging code |
| Scalability | Ability to handle increased workload |
| Request Lifecycle | Journey of a request through the backend |

---

## 11. Practice Questions

1. What happens when a user searches for a movie in CineList?
2. What is the responsibility of `movieRoutes.js`?
3. Why do we keep controller logic separate from `server.js`?
4. What is the purpose of the `utils` folder?
5. Explain Separation of Concerns with a CineList example.

### Think Like an Engineer

Suppose tomorrow we add User Authentication to CineList.

Should we write the complete authentication logic inside
`server.js`, or create separate authentication routes and controllers?

Explain WHY.

---

**Status:** Completed
**Next Topic:** 02. Node.js Fundamentals
