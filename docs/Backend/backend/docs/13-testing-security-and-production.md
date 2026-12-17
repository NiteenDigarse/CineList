
# Testing, Security & Production — CineList

> Master Note 13 of 13
>
> Project: CineList — Movie Discovery & Watchlist Application
> Technologies: Node.js, Express.js, Postman, Git, REST API
>
> Topics: Browser Testing, Postman, API Testing, Security, API Key Protection, Environment Variables, .gitignore, CORS, Rate Limiting, Input Validation, Optimization and Production Deployment.

---

# 1. What is Backend Testing?

Backend Testing is the process of checking whether backend functionality works correctly.

It helps us verify:

- API endpoints
- HTTP methods
- Request parameters
- Response data
- HTTP status codes
- Error handling
- External API communication
- Security behavior

### Why is Backend Testing important?

Imagine CineList has a movie search feature.

We expect:

```text
GET /api/movies/search?query=batman
```

The backend should:

1. Receive the request.
2. Read the search query.
3. Fetch data from Trakt.
4. Process movie information.
5. Return JSON data.

Testing verifies whether every part works as expected.

### Types of Backend Testing

| Type | Purpose |
|---|---|
| Manual Testing | Test APIs manually |
| Unit Testing | Test individual functions |
| Integration Testing | Test multiple modules working together |
| End-to-End Testing | Test complete application workflows |
| Performance Testing | Measure speed and behavior under load |
| Security Testing | Identify security weaknesses |

---

# 2. Browser API Testing

A browser can be used to test simple GET API endpoints.

### Example

Start CineList backend:

```bash
npm run dev
```

Open:

```text
http://localhost:5000/
```

Expected response:

```text
CineList Backend is running!
```

### Test Popular Movies

```text
http://localhost:5000/api/movies/popular
```

Expected result:

- JSON response
- Movie information
- Movie identifiers
- Ratings and other available fields
- Artwork fields where available

### Test Trending Movies

```text
http://localhost:5000/api/movies/trending
```

### Test Movie Details

```text
http://localhost:5000/api/movies/614
```

### Test Search

```text
http://localhost:5000/api/movies/search?query=interstellar
```

### Test Genre Filtering

```text
http://localhost:5000/api/movies/genre/war
```

### Advantages of Browser Testing

- Easy to use.
- No additional software required.
- Useful for simple GET requests.
- JSON responses can be inspected.

### Limitations

A browser address bar is not sufficient for testing every API scenario.

For example:

- POST requests with custom JSON bodies
- Custom request headers
- Authorization headers
- PUT and PATCH requests
- DELETE requests
- Complex request testing

For these cases, tools such as Postman are useful.

---

# 3. What is Postman?

Postman is an API development and testing platform.

It allows developers to send HTTP requests and inspect server responses.

### Why use Postman?

We can test:

- GET requests
- POST requests
- PUT requests
- PATCH requests
- DELETE requests
- Request headers
- Query parameters
- Request bodies
- Response status codes
- Response time

### Postman Interface

Important sections:

| Section | Purpose |
|---|---|
| Method | Select HTTP method |
| URL | Enter API endpoint |
| Params | Add query parameters |
| Headers | Add request headers |
| Body | Send request data |
| Authorization | Configure authentication |
| Tests | Write response validation scripts |
| Response | Inspect server response |

### Basic Workflow

1. Open Postman.
2. Create a new HTTP request.
3. Select the HTTP method.
4. Enter the API URL.
5. Click Send.
6. Inspect the response.

---

# 4. Testing CineList APIs with Postman

Our backend runs on:

```text
http://localhost:5000
```

### Test 1 — Root Endpoint

Method:

```text
GET
```

URL:

```text
http://localhost:5000/
```

Expected:

```text
CineList Backend is running!
```

### Test 2 — Popular Movies

Method:

```text
GET
```

URL:

```text
http://localhost:5000/api/movies/popular
```

Check:

- Status code
- Response body
- Movie titles
- Movie IDs
- Artwork fields

### Test 3 — Trending Movies

```text
GET http://localhost:5000/api/movies/trending
```

### Test 4 — Movie Details

```text
GET http://localhost:5000/api/movies/614
```

### Test 5 — Search Movies

```text
GET http://localhost:5000/api/movies/search?query=interstellar
```

### Test 6 — Search with Pagination

```text
GET http://localhost:5000/api/movies/search?query=batman&page=1&limit=10
```

### Test 7 — Genre Filtering

```text
GET http://localhost:5000/api/movies/genre/science-fiction
```

### Test 8 — Missing Search Query

```text
GET http://localhost:5000/api/movies/search
```

Expected behavior:

The controller should reject a missing search query with an appropriate client error response.

### Test 9 — Invalid Genre

```text
GET http://localhost:5000/api/movies/genre/12345
```

Expected behavior:

The genre validation should reject invalid input.

**Important:** The exact response status and body should be checked against the current controller implementation.

---

# 5. Understanding API Responses

When testing an API, we should inspect more than just the response body.

Important response details:

1. Status code
2. Response headers
3. Response body
4. Response time
5. Error message, if any

### Example JSON Response

```json
{
    "results": [
        {
            "id": 614,
            "title": "Interstellar",
            "year": 2014,
            "rating": 8.7,
            "poster": null,
            "backdrop": null
        }
    ]
}
```

This is an illustrative response structure, not a guarantee that every field will have these exact values.

### What should we verify?

| Check | Expected Behavior |
|---|---|
| Status | Appropriate HTTP status |
| Content type | JSON when returning JSON |
| Structure | Expected fields exist |
| Data types | Fields have expected types |
| Errors | Invalid requests return useful errors |
| Response time | Within acceptable limits |

---

# 6. Postman Automated Tests

Postman allows us to write JavaScript tests to validate API responses.

These tests execute after a request is sent.

### Example 1 — Check Status Code

```js
pm.test("Status code is 200", function () {
    pm.response.to.have.status(200);
});
```

### Example 2 — Check JSON Response

```js
pm.test("Response is valid JSON", function () {
    pm.response.to.be.json;
});
```

### Example 3 — Check Response Property

```js
pm.test("Response contains results", function () {
    const data = pm.response.json();

    pm.expect(data).to.have.property("results");
});
```

### Example 4 — Check Array

```js
pm.test("Results is an array", function () {
    const data = pm.response.json();

    pm.expect(data.results).to.be.an("array");
});
```

### Example 5 — Check Response Time

```js
pm.test("Response time is acceptable", function () {
    pm.expect(pm.response.responseTime).to.be.below(3000);
});
```

The 3000 ms threshold is an example. Choose an appropriate threshold based on the API's requirements and testing environment.

---

# 7. What is Unit Testing?

Unit Testing means testing a small, individual unit of code independently.

A unit can be:

- Function
- Method
- Utility
- Module

### Example

Suppose we have:

```js
export function add(a, b) {
    return a + b;
}
```

We can test it:

```js
import { test } from "node:test";
import assert from "node:assert/strict";

import { add } from "./math.js";

test("add returns sum of two numbers", () => {
    assert.equal(add(2, 3), 5);
});
```

Run:

```bash
node --test
```

### Why Unit Testing?

- Detects bugs early.
- Verifies individual functions.
- Makes refactoring safer.
- Helps maintain code quality.

### Future CineList Unit Tests

Possible functions to test:

- `formatMovie()`
- `getCache()`
- `setCache()`
- Genre validation
- Pagination validation

These tests are examples of future work; they are not currently implemented in CineList.

---

# 8. What is Integration Testing?

Integration Testing verifies whether multiple modules work correctly together.

### Example in CineList

Consider:

```text
movieRoutes.js
      |
      v
movieController.js
      |
      v
trakt.js
      |
      v
Trakt API
```

Integration testing can verify that:

1. The route reaches the correct controller.
2. The controller calls the API helper.
3. The API helper processes the response.
4. The controller returns the expected result.

### Unit vs Integration Testing

| Unit Testing | Integration Testing |
|---|---|
| Tests individual units | Tests connected modules |
| Smaller testing scope | Larger testing scope |
| Often isolates dependencies | Verifies interactions |
| Example: formatMovie() | Example: route to controller |

---

# 9. What is End-to-End Testing?

End-to-End Testing checks a complete application workflow from the user's perspective.

### Example: CineList Movie Search

```text
User Opens Discover Page
          |
          v
Types Movie Name
          |
          v
React Sends Request
          |
          v
Express Backend
          |
          v
Trakt API
          |
          v
Backend Processes Data
          |
          v
JSON Response
          |
          v
React Displays Movies
```

An end-to-end test verifies that the complete workflow works correctly.

Possible tools include:

- Playwright
- Cypress

These are possible future tools for CineList.

---

# 10. What is Application Security?

Application Security means protecting software, its users and its data against unauthorized access and attacks.

Backend security is especially important because the backend handles:

- API credentials
- User data
- Database access
- Authentication
- Authorization
- External API communication

### Common Security Risks

| Risk | Description |
|---|---|
| Exposed API Keys | Private credentials become public |
| Injection | Malicious input affects queries or commands |
| Weak Authentication | Unauthorized users gain access |
| Broken Authorization | Users access resources they should not |
| Excessive Requests | APIs receive abusive traffic |
| Sensitive Data Exposure | Private information is leaked |
| Misconfigured CORS | Unwanted browser origins are permitted |

---

# 11. API Key Protection

An API key is a credential used by an API provider to identify or authorize an application.

CineList uses:

- Trakt Client ID
- Fanart API Key

### Bad Practice

Never write actual private credentials directly in source code.

```js
const API_KEY = "actual-private-api-key";
```

This can expose the key when code is published.

### Better Practice

Store keys in environment variables.

`.env`:

```env
PORT=5000
TRAKT_CLIENT_ID=your_private_client_id
FANART_API_KEY=your_private_api_key
```

Access them:

```js
process.env.TRAKT_CLIENT_ID
process.env.FANART_API_KEY
```

### Important Security Rules

1. Never publish actual secret keys.
2. Never commit `.env` to Git.
3. Use separate credentials for development and production where appropriate.
4. Rotate exposed or compromised credentials.
5. Restrict credentials according to provider capabilities.
6. Avoid logging secret values.
7. Keep private API keys on the backend.

### What if an API Key is Exposed?

If a private key is accidentally published:

1. Revoke or rotate the key.
2. Update the `.env` file.
3. Update the production environment variable.
4. Check for unauthorized usage.
5. Remove the secret from the repository history where necessary.

Deleting the key from the latest commit alone does not remove it from Git history.

---

# 12. Environment Variables in Production

Development and production environments often need different configuration values.

### Development

```env
PORT=5000
TRAKT_CLIENT_ID=development_client_id
FANART_API_KEY=development_api_key
```

### Production

Production credentials should be configured through the hosting provider's environment-variable settings.

Do not upload the production `.env` file to GitHub.

### Why use Different Environments?

- Better security.
- Easier configuration.
- Prevents accidental use of development credentials.
- Allows independent production settings.

### Important

Environment variables are configuration values, not a complete security system.

They still need access control and secure handling.

---

# 13. Understanding .gitignore

`.gitignore` is a Git configuration file that specifies intentionally untracked files and directories.

These files should not be added to version control.

### CineList .gitignore

Our current file:

```gitignore
node_modules/
.env
```

### node_modules/

Contains installed npm packages.

We generally do not commit this folder because dependencies can be installed using:

```bash
npm install
```

The dependency information is maintained in:

```text
package.json
package-lock.json
```

### .env

Contains private configuration and API credentials.

It should not be committed to a public repository.

### Recommended Additional Entries

For a typical Node.js project:

```gitignore
node_modules/
.env
.env.*
!.env.example

npm-debug.log*
.DS_Store
coverage/
```

This is a possible improved configuration. Review it before replacing the existing `.gitignore`.

The pattern `!.env.example` allows the example configuration file to remain tracked.

### Important

`.gitignore` prevents future untracked files from being added automatically.

It does not automatically remove a file that Git is already tracking.

If `.env` was previously committed, additional cleanup is required.

---

# 14. What is CORS Security?

CORS stands for Cross-Origin Resource Sharing.

It is a browser security mechanism that controls whether frontend JavaScript can access resources from another origin.

### What is an Origin?

An origin consists of:

- Protocol
- Host
- Port

Example:

```text
Frontend:
http://localhost:5173

Backend:
http://localhost:5000
```

These are different origins because their ports differ.

### CineList CORS Configuration

Our current server uses:

```js
import cors from "cors";

app.use(cors());
```

This enables CORS response headers broadly for browser requests.

### Why Configure CORS?

In production, we should allow only the frontend origins that need access to our backend.

Example:

```js
app.use(cors({
    origin: "https://your-frontend-domain.example"
}));
```

The example domain is a placeholder.

### Important CORS Facts

- CORS is enforced by browsers.
- CORS is not authentication.
- CORS does not prevent direct requests from tools such as curl or Postman.
- CORS does not replace authorization.
- Allowed origins should be configured carefully.

---

# 15. What is Rate Limiting?

Rate Limiting controls how many requests a client can make within a specified time period.

### Example

Suppose we allow:

```text
100 requests per 15 minutes
```

After the limit is exceeded, additional requests may receive:

```text
429 Too Many Requests
```

### Why use Rate Limiting?

1. Reduces abusive traffic.
2. Helps protect API resources.
3. Reduces unnecessary external API usage.
4. Helps mitigate certain automated attacks.
5. Controls request frequency.

### Express Rate Limiting

A commonly used package is:

```bash
npm install express-rate-limit
```

Example:

```js
import rateLimit from "express-rate-limit";

const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 100,
    standardHeaders: "draft-8",
    legacyHeaders: false
});

app.use("/api", limiter);
```

This is an illustrative configuration. The exact limit should be chosen according to application requirements.

### Important

Our current CineList backend does not yet implement this rate limiter.

It is a recommended future security improvement.

---

# 16. What is Input Validation?

Input Validation means checking incoming data before using it.

Users may send:

- Missing values
- Invalid IDs
- Negative page numbers
- Unexpected data types
- Unsupported genre values
- Extremely long search queries

We should validate input before performing expensive operations.

### Example: Search Validation

```js
const query = req.query.query;

if (!query || !query.trim()) {
    return res.status(400).json({
        message: "Search query is required"
    });
}
```

### Example: Pagination Validation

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

### Why Input Validation?

- Prevents invalid requests.
- Improves API reliability.
- Reduces unnecessary processing.
- Helps protect against malformed input.
- Makes error responses predictable.

### Validation Libraries

Common options:

- Zod
- Joi
- express-validator

These are possible future additions to CineList.

---

# 17. Authentication vs Authorization

These are two important backend security concepts.

### Authentication

Authentication answers:

**Who are you?**

It verifies a user's identity.

Examples:

- Email and password login
- Session authentication
- JWT-based authentication

### Authorization

Authorization answers:

**What are you allowed to do?**

It determines whether an authenticated user has permission to access a resource or perform an action.

### Difference

| Authentication | Authorization |
|---|---|
| Verifies identity | Checks permissions |
| Who are you? | What can you access? |
| Happens before protected access | Determines allowed actions |
| Example: Login | Example: Access own watchlist |

### Future CineList Example

A future CineList user may have a personal watchlist.

The backend should verify:

1. The user is authenticated.
2. The requested watchlist belongs to that user.
3. The user is authorized to modify it.

Authentication and authorization are future functionality, not currently implemented in our movie API.

---

# 18. JWT and Password Security — Future Concepts

CineList may later support user accounts.

Two relevant technologies are:

- JWT
- bcrypt

### JWT

JWT stands for JSON Web Token.

It is a compact token format that can carry signed claims.

It is commonly used in authentication systems.

Example conceptual flow:

```text
User Login
    |
    v
Backend Verifies Credentials
    |
    v
Backend Issues Token
    |
    v
Client Stores Token Securely
    |
    v
Client Sends Token with Request
    |
    v
Backend Verifies Token
```

### bcrypt

bcrypt is a password-hashing function.

Passwords should not be stored as plain text.

Conceptually:

```text
Plain Password
      |
      v
bcrypt Hashing
      |
      v
Stored Password Hash
```

During login, the submitted password is checked against the stored hash.

### Important Security Notes

- Passwords should never be stored as plain text.
- Use a suitable password-hashing algorithm.
- Protect authentication tokens.
- Validate permissions on the backend.
- Do not trust user identity supplied only through frontend data.

These are future concepts for CineList.

---

# 19. Backend Optimization

Backend Optimization improves application performance and resource efficiency.

Some important techniques:

### 1. Caching

Store frequently requested data.

CineList already uses in-memory caching with JavaScript Map.

### 2. Batch Processing

Process multiple operations in controlled groups.

CineList uses batches of five for movie artwork processing.

### 3. Promise.all()

Run independent asynchronous operations concurrently.

CineList uses it inside artwork batches.

### 4. Pagination

Return a limited number of records per request.

CineList supports page and limit parameters.

### 5. Avoid Unnecessary API Calls

Do not request external data when valid cached data is already available.

### 6. Efficient Data Transformation

Return only the fields required by the frontend.

CineList uses `formatMovie()` for this purpose.

### 7. Request Cancellation

The frontend can cancel obsolete requests using AbortController.

CineList's Discover page uses this approach.

### 8. Database Indexing

When MongoDB is introduced, indexes can improve query performance.

This is a future improvement because our current movie API does not use MongoDB for movie data retrieval.

---

# 20. Production vs Development

Applications often run in two different environments.

### Development Environment

Used while building and debugging the application.

Typical characteristics:

- Detailed logs
- Local server
- Development API configuration
- Debugging tools
- Frequent code changes

### Production Environment

Used by real users.

Typical characteristics:

- Secure configuration
- Stable deployment
- Error monitoring
- Controlled logging
- Performance optimization
- Proper CORS configuration
- Health checks
- HTTPS

### Difference

| Development | Production |
|---|---|
| Local development | Live application |
| Debugging enabled | Controlled debugging |
| Local environment variables | Hosting environment variables |
| Frequent changes | Stable releases |
| Developer-focused logs | Operational monitoring |

---

# 21. Backend Deployment

Deployment means making an application available in a hosting environment.

CineList's planned deployment architecture:

| Component | Planned Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |

### Basic Deployment Flow

```text
Developer
    |
    v
GitHub Repository
    |
    v
Hosting Platform
    |
    v
Build / Start Application
    |
    v
Live Backend API
    |
    v
Frontend Communicates with Backend
```

### Backend Deployment Preparation

Before deploying:

1. Ensure the server starts correctly.
2. Confirm the production start script.
3. Configure environment variables.
4. Keep `.env` out of Git.
5. Configure allowed frontend origins.
6. Test all important endpoints.
7. Handle errors safely.
8. Check external API availability.
9. Review logging and resource usage.

### package.json Scripts

Our backend currently uses:

```json
{
    "scripts": {
        "start": "node src/server.js",
        "dev": "nodemon src/server.js"
    }
}
```

### Difference

```bash
npm run dev
```

Used during development.

```bash
npm start
```

Starts the application using the production-style start script.

### Important: PORT Configuration

Our server uses:

```js
const PORT = process.env.PORT || 5000;
```

This allows the hosting environment to provide its assigned port.

### Important: CORS

The deployed frontend has a different origin from the backend.

Update the backend CORS configuration to allow the real frontend origin.

### Important: HTTPS

Production applications should use HTTPS so communication is encrypted in transit.

Hosting platforms commonly provide HTTPS support.

---

# 22. Logging and Monitoring

Logging means recording useful information about application behavior.

Examples:

```js
console.log("Server started");
console.error("Trakt API request failed");
```

### Why use Logging?

- Identify errors.
- Debug production problems.
- Understand API behavior.
- Monitor application health.
- Investigate unexpected failures.

### Development vs Production Logs

Development logs can be more detailed.

Production logs should:

- Avoid printing API keys.
- Avoid exposing passwords.
- Avoid exposing authentication tokens.
- Avoid unnecessary personal data.
- Include useful error context.

### Monitoring

Monitoring helps us understand application health over time.

Useful measurements include:

- Request count
- Error rate
- Response time
- Memory usage
- CPU usage
- External API failures

Possible future monitoring tools include:

- Sentry
- OpenTelemetry
- Hosting platform logs and metrics

These are not currently integrated into CineList.

---

# 23. Health Check Endpoint

A health check endpoint allows a monitoring system to verify whether the application is responding.

### Example

```js
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "OK",
        service: "CineList Backend"
    });
});
```

Test:

```text
GET http://localhost:5000/health
```

Expected response:

```json
{
    "status": "OK",
    "service": "CineList Backend"
}
```

This is a suggested future endpoint. Our existing root endpoint already provides a simple server-running message.

### Why Health Checks?

- Verify application availability.
- Support deployment monitoring.
- Help identify server failures.
- Provide a simple operational check.

A production health check may also need to verify critical dependencies separately.

---

# 24. Security Checklist for CineList

Before deploying, verify:

- [ ] No actual API keys in source code.
- [ ] `.env` is excluded from Git.
- [ ] `.env.example` contains placeholders only.
- [ ] Production secrets are configured securely.
- [ ] CORS allows trusted frontend origins.
- [ ] User input is validated.
- [ ] Errors do not expose sensitive details.
- [ ] API keys are not printed in logs.
- [ ] Rate limiting is considered.
- [ ] HTTPS is enabled.
- [ ] Dependencies are reviewed and updated.
- [ ] Authentication and authorization are implemented before adding protected user features.

---

# 25. Complete CineList Backend Architecture

Let's review the complete backend architecture.

```text
CineList Frontend (React)
          |
          | HTTP Request
          v
CineList Backend (Express)
          |
          v
      server.js
          |
          v
    movieRoutes.js
          |
          v
  movieController.js
          |
          |
     +----+----------------+
     |                     |
     v                     v
  trakt.js              fanart.js
     |                     |
     v                     v
  Trakt API             Fanart API
     |                     |
     +----------+----------+
                |
                v
          cache.js
                |
                v
       Processed Movie Data
                |
                v
          JSON Response
                |
                v
         React Frontend
```

### Responsibilities Recap

| Module | Responsibility |
|---|---|
| server.js | Server setup |
| movieRoutes.js | API routes |
| movieController.js | Request handling |
| trakt.js | Trakt API integration |
| fanart.js | Fanart API integration |
| cache.js | In-memory caching |
| .env | Private configuration |
| .gitignore | Excludes selected files from Git |

---

# 26. Final Backend Interview Questions

### Q1. What is Backend Testing?

Testing server-side functionality, API behavior and backend logic.

### Q2. What is Postman?

A tool used to send HTTP requests and inspect API responses.

### Q3. What is Unit Testing?

Testing individual functions or modules independently.

### Q4. What is Integration Testing?

Testing whether multiple components work together correctly.

### Q5. What is End-to-End Testing?

Testing a complete workflow from the user's perspective.

### Q6. What is API Security?

Protecting APIs against unauthorized access, misuse and attacks.

### Q7. Why should API keys not be exposed?

Because exposed credentials can be misused by unauthorized parties.

### Q8. What is .gitignore?

A Git file that specifies intentionally untracked files and directories.

### Q9. What is CORS?

A browser mechanism that controls cross-origin access to resources.

### Q10. Is CORS authentication?

No. CORS is not an authentication or authorization mechanism.

### Q11. What is Rate Limiting?

Restricting the number of requests allowed within a specified time window.

### Q12. What is Input Validation?

Checking whether incoming data satisfies application requirements.

### Q13. Authentication vs Authorization?

Authentication verifies identity; authorization checks permissions.

### Q14. What is JWT?

A compact token format commonly used to carry signed claims.

### Q15. Why use bcrypt?

To securely hash passwords rather than storing them as plain text.

### Q16. What is Deployment?

Making an application available in a hosting environment.

### Q17. Development vs Production?

Development is for building and debugging; production serves real users.

### Q18. What is a Health Check?

An endpoint or mechanism used to verify application health.

---

# 27. Final Backend Revision

| Concept | Remember |
|---|---|
| Backend Testing | Verifies server-side behavior |
| Browser Testing | Useful for simple GET requests |
| Postman | Sends and inspects HTTP requests |
| Unit Testing | Tests individual units |
| Integration Testing | Tests connected modules |
| E2E Testing | Tests complete workflows |
| API Security | Protects APIs and data |
| API Key | Identifies or authorizes application |
| Environment Variable | Stores external configuration |
| .gitignore | Excludes selected files from Git |
| CORS | Controls browser cross-origin access |
| Rate Limiting | Restricts request frequency |
| Input Validation | Checks incoming data |
| Authentication | Verifies identity |
| Authorization | Checks permissions |
| JWT | Signed token format |
| bcrypt | Password-hashing function |
| Deployment | Makes application available |
| Production | Live application environment |
| Logging | Records application events |
| Monitoring | Tracks application health |
| Health Check | Checks service availability |

---

# 28. Final Practical Tasks

### Task 1 — Test All CineList Endpoints

Test:

```text
GET /

GET /api/movies/trending

GET /api/movies/popular

GET /api/movies/614

GET /api/movies/search?query=interstellar

GET /api/movies/search?query=batman&page=1&limit=10

GET /api/movies/genre/war

GET /api/movies/genre/western

GET /api/movies/genre/science-fiction
```

Verify the response status, structure and data.

### Task 2 — Test Error Scenarios

Try:

```text
GET /api/movies/search

GET /api/movies/genre/12345
```

Observe how the backend responds.

### Task 3 — Test in Postman

Create a collection named:

```text
CineList Backend API
```

Add all existing endpoints to the collection.

Organize them into folders:

```text
CineList Backend API
│
├── General
│   └── Server Health
│
├── Movies
│   ├── Trending
│   ├── Popular
│   └── Details
│
├── Search
│   └── Search Movies
│
└── Genres
    ├── War
    ├── Western
    └── Science Fiction
```

### Task 4 — Review Security

Inspect:

```text
.env
.env.example
.gitignore
```

Confirm that:

- `.env` contains private credentials.
- `.env.example` contains placeholders.
- `.env` is not tracked by Git.

### Task 5 — Explain Production Deployment

Without looking at the notes, explain:

1. What is deployment?
2. Why do we need environment variables?
3. Why should we configure CORS?
4. Why is HTTPS important?
5. What is rate limiting?
6. What is monitoring?

### Task 6 — Final Architecture Explanation

Explain how a request travels from React to Trakt and Fanart and finally returns to React.

---

# 29. Final Completion Checklist

- [ ] I understand Browser API Testing.
- [ ] I understand Postman.
- [ ] I can test CineList endpoints.
- [ ] I understand API response validation.
- [ ] I understand Unit Testing.
- [ ] I understand Integration Testing.
- [ ] I understand End-to-End Testing.
- [ ] I understand Backend Security.
- [ ] I understand API Key Protection.
- [ ] I understand Environment Variables.
- [ ] I understand .gitignore.
- [ ] I understand CORS.
- [ ] I understand Rate Limiting.
- [ ] I understand Input Validation.
- [ ] I understand Authentication.
- [ ] I understand Authorization.
- [ ] I understand JWT.
- [ ] I understand bcrypt.
- [ ] I understand Development vs Production.
- [ ] I understand Deployment.
- [ ] I understand Logging and Monitoring.
- [ ] I understand Health Checks.
- [ ] I have tested all existing CineList endpoints.
- [ ] I can explain the complete backend architecture.

---

# 30. Backend Documentation Complete!

Congratulations!

You have completed the planned CineList Backend Documentation roadmap.

Your backend documentation contains 13 files:

1. 01-backend-architecture.md
2. 02-nodejs-fundamentals.md
3. 03-es-modules-import-export.md
4. 04-expressjs-and-server-setup.md
5. 05-http-methods-routes-and-endpoints.md
6. 06-request-and-response-objects.md
7. 07-middleware-cors-and-express-json.md
8. 08-environment-variables-and-dotenv.md
9. 09-rest-api-architecture.md
10. 10-api-controllers-and-integration.md
11. 11-error-handling-and-data-processing.md
12. 12-caching-and-api-optimization.md
13. 13-testing-security-and-production.md

**Important:** Documentation completion does not mean every future concept is already implemented in CineList. Some topics in these notes are recommendations or future learning concepts.

The next step is to review the actual backend code, test every existing endpoint, and identify any remaining implementation gaps before moving toward production deployment.
