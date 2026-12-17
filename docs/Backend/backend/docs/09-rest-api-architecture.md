
# 09. REST API Architecture

## 1. What is REST?

REST stands for **Representational State Transfer**.

REST is an architectural style used to design network-based
applications and APIs.

It defines a set of architectural constraints that help
developers build scalable, maintainable, and interoperable
web services.

### Simple Understanding

REST provides guidelines for how clients and servers
should communicate using resources and standard HTTP methods.

Example:

```http
GET /api/movies
GET /api/movies/614
```

These endpoints allow a client to retrieve movie resources.

---

## 2. What is an API?

API stands for **Application Programming Interface**.

An API defines how different software applications
communicate and interact with each other.

### Example: CineList

Our React frontend communicates with our Express backend
through HTTP API endpoints.

```text
React Frontend
      |
      | HTTP Request
      v
Express Backend
      |
      | External API Request
      v
Trakt API / Fanart API
      |
      | Data
      v
Express Backend
      |
      | JSON Response
      v
React Frontend
```

The backend acts as an intermediary between our frontend
and external movie data providers.

---

## 3. What is a REST API?

A REST API is an API designed according to REST
architectural constraints.

It commonly uses:

- HTTP methods.
- Resource-based URLs.
- HTTP status codes.
- Representations such as JSON.
- Stateless communication.

### Example

```http
GET /api/movies/popular
```

The endpoint identifies the movie resource collection
and uses GET to retrieve its data.

---

## 4. What are Resources in REST?

A resource is an identifiable entity or collection of
entities exposed by an API.

Examples in CineList:

- Movies
- Users
- Watchlist
- Reviews

Resources are commonly represented using nouns
in API URLs.

### Examples

```http
/api/movies
/api/users
/api/watchlist
/api/reviews
```

### Resource Identification

A particular movie can be identified using its ID.

```http
/api/movies/614
```

Here:

- `movies` represents the resource collection.
- `614` identifies a particular movie.

**Important:** REST API URLs generally use nouns
rather than action-oriented verbs.

---

## 5. RESTful URL Design

A RESTful API uses resource-oriented URL structures.

### Good API Design

```http
GET    /api/movies
GET    /api/movies/614
POST   /api/movies
PUT    /api/movies/614
PATCH  /api/movies/614
DELETE /api/movies/614
```

### Less Preferred Design

```http
GET /api/getMovies
GET /api/getMovieById/614
POST /api/createMovie
POST /api/deleteMovie/614
```

The second design puts actions in URL names instead
of using HTTP methods to describe operations.

### Important Rule

Prefer resource names in URLs and use HTTP methods
to describe the intended operation.

---

## 6. REST Constraints

REST defines six architectural constraints.

### 6.1 Client-Server Architecture

Client and server have separate responsibilities.

**Client:**
- Handles the user interface.
- Sends requests.
- Displays responses.

**Server:**
- Handles application logic.
- Processes requests.
- Provides resources.

CineList example:

- React is the client.
- Express is the server.

### 6.2 Statelessness

Each request should contain the information needed
for the server to understand and process it.

The server should not depend on stored client-session
context from previous requests to interpret the current
request.

Example:

```http
GET /api/movies/614
```

The request identifies the movie using its ID.

The server should be able to process the request
without relying on an earlier movie request.

**Important:** Statelessness does not mean the server
cannot store application data.

It means that client session state is not required
to be stored on the server between requests as a
requirement for interpreting each request.

### 6.3 Cacheability

Responses should indicate whether they can be cached.

Caching can reduce repeated work and improve performance.

Example:

```http
Cache-Control: max-age=3600
```

This header indicates that a response can be cached
for 3600 seconds, subject to the caching rules.

CineList also implements application-level caching
using JavaScript Map and TTL.

Our in-memory API cache is separate from HTTP caching.

### 6.4 Uniform Interface

The client and server should communicate through
a consistent interface.

Important ideas include:

- Resource identification.
- Resource representations.
- Self-descriptive messages.
- Hypermedia as the engine of application state (HATEOAS).

Our CineList API uses consistent resource-oriented
endpoints and JSON responses.

### 6.5 Layered System

A client does not need to know whether it communicates
directly with the final server or through intermediate
layers.

Example:

```text
React
  |
  v
API Gateway / Proxy
  |
  v
Express Backend
  |
  v
External APIs
```

The intermediate layers can provide security,
load balancing, caching, and other functionality.

### 6.6 Code on Demand (Optional)

A server may optionally send executable code to a client
to extend its functionality.

JavaScript sent by a web server to a browser is
a common example.

This constraint is optional in REST.

---

## 7. HTTP Methods in REST APIs

REST APIs commonly use standard HTTP methods
to perform operations on resources.

| Method | Operation | Example |
|---|---|---|
| GET | Retrieve | Get movies |
| POST | Create or submit | Register user |
| PUT | Replace | Replace user profile |
| PATCH | Partial update | Update username |
| DELETE | Remove | Delete watchlist entry |

### Example: Movie Resource

```http
GET /api/movies
```

Retrieves the movie collection.

```http
GET /api/movies/614
```

Retrieves a particular movie.

```http
POST /api/movies
```

Submits data to create a movie resource.

```http
PATCH /api/movies/614
```

Partially modifies a movie resource.

```http
DELETE /api/movies/614
```

Requests deletion of a movie resource.

**Note:** These are REST design examples. Our current
CineList movie API mainly fetches data from Trakt;
we have not implemented all these write operations.

---

## 8. JSON Representation

REST APIs can use different representations
to exchange resource data.

JSON is commonly used in modern web APIs.

Example CineList response:

```json
{
    "success": true,
    "result": {
        "id": 614,
        "title": "Home Alone",
        "year": 1990,
        "rating": 8.0,
        "genres": [
            "comedy",
            "family",
            "holiday"
        ]
    }
}
```

### Why JSON?

- Lightweight data format.
- Easy to read.
- Supported by JavaScript.
- Easy to exchange between frontend and backend.

---

## 9. HTTP Status Codes in REST APIs

Status codes communicate the result of an HTTP request.

Important examples:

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

### Example: Successful Response

```javascript
res.status(200).json({
    success: true,
    message: "Movies fetched successfully"
});
```

### Example: Invalid Request

```javascript
res.status(400).json({
    success: false,
    message: "Search query is required"
});
```

Status codes help clients understand what happened
without depending only on response messages.

---

## 10. Stateless vs Stateful Architecture

### Stateful Communication

In a stateful design, the server maintains client-session
state between requests.

Example:

A server stores session information and uses it
to recognize a client in subsequent requests.

### Stateless Communication

In a stateless design, each request contains the
information required to process that request.

Example:

A client sends an authentication token with each
protected API request.

### Comparison

| Stateful | Stateless |
|---|---|
| Server maintains client-session state | Request carries required context |
| Subsequent requests may depend on stored session | Requests can be processed independently |
| Session storage is commonly required | No server-side client session is required |
| Session handling adds complexity | Easier horizontal scaling in many designs |

**Important:** Stateless APIs can still use databases
to store users, movies, watchlists, and other resources.

---

## 11. REST API vs SOAP

SOAP and REST are different approaches to building
web services.

| REST | SOAP |
|---|---|
| Architectural style | Messaging protocol |
| Commonly uses JSON | Commonly uses XML |
| Uses HTTP methods and resource URLs | Uses structured SOAP messages |
| Generally lightweight | Has a more formal message structure |
| Flexible implementation | Defined messaging standards |

SOAP is not limited to HTTP, although HTTP is commonly
used with SOAP services.

---

## 12. REST API vs GraphQL

GraphQL is a query language and runtime for APIs.

It allows clients to request the specific data
they need through queries.

| REST | GraphQL |
|---|---|
| Commonly uses multiple resource endpoints | Commonly uses a single endpoint |
| Server defines response structure per endpoint | Client specifies requested fields |
| May require multiple requests for related resources | Can request related data in one query |
| Uses standard HTTP methods | Commonly uses POST for queries and mutations |

Both approaches can be used to build modern APIs.

---

## 13. How CineList Uses REST Architecture

Our current CineList API uses resource-oriented endpoints.

### Actual Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/movies/trending` | Fetch trending movies |
| GET | `/api/movies/popular` | Fetch popular movies |
| GET | `/api/movies/search` | Search movies |
| GET | `/api/movies/genre/:genre` | Fetch movies by genre |
| GET | `/api/movies/:id` | Fetch movie details |

### Example: Search API

Request:

```http
GET /api/movies/search?query=interstellar
```

Backend:

1. Receives the request.
2. Reads the query parameter.
3. Validates the search term.
4. Fetches movie data from Trakt.
5. Formats the movie information.
6. Adds available Fanart artwork.
7. Sends a JSON response.

Response:

```json
{
    "success": true,
    "results": [
        {
            "id": 123,
            "title": "Interstellar",
            "year": 2014
        }
    ]
}
```

The response above is a simplified illustration
of the structure.

---

## 14. Advantages of REST APIs

1. Separation of client and server responsibilities.
2. Standard HTTP communication.
3. Resource-oriented design.
4. Support for caching.
5. Stateless communication.
6. Multiple clients can consume the same API.
7. Flexible data representations.

### Example

The same CineList backend API can potentially be
consumed by:

- React web application.
- Android application.
- iOS application.
- Other authorized clients.

The backend does not need to be rewritten for every
different frontend.

---

## 15. Common REST API Design Mistakes

### Mistake 1: Using Verbs in Resource URLs

Less preferred:

```http
GET /api/getMovies
```

Preferred:

```http
GET /api/movies
```

### Mistake 2: Using GET to Modify Data

GET should be used for safe retrieval operations.

Use appropriate methods for resource modifications.

### Mistake 3: Ignoring HTTP Status Codes

Do not return status 200 for every possible outcome.

Use suitable status codes for success and errors.

### Mistake 4: Returning Inconsistent Response Structures

Try to maintain a consistent response format.

Example:

```json
{
    "success": true,
    "results": []
}
```

### Mistake 5: Confusing Statelessness with No Database

A stateless REST API can still use a database.

Statelessness concerns client-session state,
not the absence of persistent application data.

---

## 16. Interview Questions

### Q1. What is REST?

REST is an architectural style for designing
network-based applications and APIs.

### Q2. What is a REST API?

A REST API is an API designed according to
REST architectural constraints.

### Q3. What is a resource in REST?

A resource is an identifiable entity or collection
of entities exposed through an API.

### Q4. What is statelessness?

Each request must contain the information needed
for the server to process it without relying on
stored client-session context from previous requests.

### Q5. What are the six REST constraints?

1. Client-Server.
2. Statelessness.
3. Cacheability.
4. Uniform Interface.
5. Layered System.
6. Code on Demand (optional).

### Q6. Why are HTTP methods important in REST?

They describe the intended operation on a resource.

### Q7. Why does REST use resource-oriented URLs?

Resource-oriented URLs make APIs more consistent,
understandable, and easier to maintain.

### Q8. Is REST the same as HTTP?

No. REST is an architectural style.
HTTP is a communication protocol commonly used
to implement REST APIs.

### Q9. Can a REST API use a database?

Yes. Statelessness does not prevent the server
from storing application data in databases.

### Q10. What is the difference between REST and SOAP?

REST is an architectural style, while SOAP is
a messaging protocol with a defined message structure.

---

## 17. Quick Revision

| Concept | Meaning |
|---|---|
| REST | Representational State Transfer |
| API | Application Programming Interface |
| Resource | Entity exposed by an API |
| REST API | API designed using REST constraints |
| Statelessness | No dependence on stored client-session context |
| Cacheability | Responses can indicate caching rules |
| Uniform Interface | Consistent resource interaction |
| Layered System | Communication through intermediate layers |
| Code on Demand | Optional executable code delivery |
| JSON | Common data representation |
| HTTP Status Code | Indicates request outcome |

---

## 18. Practical Tasks

### Task 1: Identify Resources

Identify the resources in these endpoints:

```http
/api/movies
/api/users
/api/watchlist
/api/reviews
```

### Task 2: Design REST Endpoints

Design endpoints for:

1. Fetch all users.
2. Fetch one user by ID.
3. Create a new user.
4. Update a user's email.
5. Delete a user.

Choose the appropriate HTTP methods.

### Task 3: Understand Statelessness

Explain why an API can be stateless while still
using MongoDB to store user and watchlist information.

### Task 4: Analyze CineList

Explain how our endpoint:

```http
GET /api/movies/popular
```

follows resource-oriented API design.

### Task 5: Interview Practice

Explain:

1. What are the six REST constraints?
2. What is the difference between REST and HTTP?
3. What is statelessness?
4. What is cacheability?
5. Why should API URLs generally use nouns?

---

## 19. Final Revision Checklist

- [ ] Understand REST.
- [ ] Understand API and REST API.
- [ ] Understand resources.
- [ ] Understand resource-oriented URLs.
- [ ] Understand REST constraints.
- [ ] Understand statelessness.
- [ ] Understand cacheability.
- [ ] Understand uniform interface.
- [ ] Understand layered system.
- [ ] Understand code on demand.
- [ ] Understand JSON representation.
- [ ] Understand HTTP methods in REST.
- [ ] Understand REST vs SOAP.
- [ ] Understand REST vs GraphQL.
- [ ] Understand CineList REST endpoints.
- [ ] Complete practical tasks.

---

**Status:** Completed

**Next Topic:** 10. Controllers & Separation of Concerns
