
# CineList Backend – Authentication and Watchlist System

## 1. Introduction

CineList is a full-stack movie discovery and watchlist application.

Backend technologies used:

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express.js | Backend framework |
| MongoDB | Database |
| Mongoose | MongoDB object modeling |
| bcrypt | Password hashing |
| JSON Web Token (JWT) | User authentication |
| Zod | Request validation |

### Backend Responsibilities

1. Register new users.
2. Authenticate existing users.
3. Generate and verify JWT tokens.
4. Protect private API routes.
5. Store user information in MongoDB.
6. Store movies in individual user watchlists.
7. Add, remove and update watched status.
8. Communicate with the frontend through REST APIs.

---

# PART 1 – AUTHENTICATION SYSTEM

## 2. What is Authentication?

Authentication is the process of verifying the identity of a user.

Example:

A user opens CineList and wants to access their personal watchlist.

The backend must verify:

- Who is making the request?
- Is the user registered?
- Has the user provided valid credentials?
- Is the authentication token valid?

If authentication succeeds, the user can access protected resources.

### Authentication vs Authorization

| Authentication | Authorization |
|---|---|
| Verifies user identity | Checks user permissions |
| Who are you? | What can you access? |
| Login process | Protected route access |

Example:

- Login verifies the user's identity.
- Watchlist authorization ensures the request contains valid authentication.

---

## 3. Registration System

### 3.1 What is Registration?

Registration is the process of creating a new user account.

In CineList, a user provides:

- Name
- Email
- Password

The backend validates these details and creates a new MongoDB user document.

### 3.2 Registration Flow

```text
User
 |
 | Enters name, email, password
 v
React Register Form
 |
 | POST /api/auth/register
 v
Express Auth Route
 |
 v
registerUser Controller
 |
 v
Zod Validation
 |
 | Invalid data?
 |---- YES ---> Return 400 Error
 |
 NO
 |
 v
Check Existing Email
 |
 | Already exists?
 |---- YES ---> Return 409 Error
 |
 NO
 |
 v
Create User
 |
 v
User Model
 |
 v
bcrypt Password Hashing
 |
 v
MongoDB
 |
 v
Registration Successful
```

### 3.3 Registration API

Endpoint:

```text
POST /api/auth/register
```

Request body:

```json
{
    "name": "Rahul",
    "email": "rahul@example.com",
    "password": "password123"
}
```

Successful response:

```json
{
    "success": true,
    "message": "Registration successful.",
    "user": {
        "id": "USER_ID",
        "name": "Rahul",
        "email": "rahul@example.com"
    }
}
```

Important: Registration API creates the account but does not generate a JWT token in our current implementation.

The frontend automatically performs login after successful registration.

### 3.4 Registration Controller

File:

```text
backend/src/controllers/authController.js
```

Important operations:

1. Receive registration data.
2. Validate request using Zod.
3. Check whether email already exists.
4. Create a new User document.
5. Save user in MongoDB.
6. Return public user information.

The controller never returns the user's password.

---

## 4. Zod Validation

### 4.1 What is Zod?

Zod is a TypeScript-first schema validation library that also works with JavaScript.

We use Zod to validate incoming API request data.

Why is validation necessary?

Frontend validation alone is not sufficient because API requests can be sent directly without using the frontend.

Backend validation ensures that invalid data does not enter the database.

### 4.2 Registration Validation

File:

```text
backend/src/validators/authValidator.js
```

Our registration rules:

| Field | Validation |
|---|---|
| Name | String |
| Name minimum | 2 characters |
| Name maximum | 50 characters |
| Email | Valid email format |
| Email maximum | 254 characters |
| Password minimum | 8 characters |
| Password maximum | 72 characters |

Example:

```javascript
export const registerSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2)
        .max(50),

    email: z
        .string()
        .trim()
        .email()
        .max(254),

    password: z
        .string()
        .min(8)
        .max(72)
});
```

### 4.3 safeParse()

We use:

```javascript
const validation = registerSchema.safeParse(req.body);
```

`safeParse()` validates the input without throwing a validation exception.

It returns:

- `success: true` when data is valid.
- `success: false` when validation fails.

Example:

```javascript
if (!validation.success) {
    return res.status(400).json({
        success: false,
        message: "Validation failed"
    });
}
```

Important HTTP status:

| Status | Meaning |
|---|---|
| 200 | Successful request |
| 201 | Resource created |
| 400 | Invalid request data |
| 401 | Authentication required or failed |
| 409 | Duplicate resource conflict |
| 500 | Internal server error |

---

## 5. Password Hashing with bcrypt

### 5.1 Why Password Hashing?

We should never store plain-text passwords in a database.

Suppose a user registers with:

```text
password123
```

Saving this directly in MongoDB would expose the actual password if the database were compromised.

Instead, we use bcrypt to generate a password hash.

### 5.2 Hashing Process

```text
Original Password
       |
       v
bcrypt.hash(password, 12)
       |
       v
Generated Password Hash
       |
       v
MongoDB
```

### 5.3 User Model

File:

```text
backend/src/models/User.js
```

Important code:

```javascript
userSchema.pre("save", async function () {
    if (!this.isModified("password")) {
        return;
    }

    this.password = await bcrypt.hash(
        this.password,
        12
    );
});
```

This is a Mongoose pre-save middleware.

It executes before a User document is saved.

### 5.4 What is Salt Rounds?

In:

```javascript
bcrypt.hash(password, 12);
```

`12` represents the bcrypt cost factor, commonly called salt rounds.

A higher cost factor increases the computational work required to generate a hash.

### 5.5 Password Verification

During login:

```javascript
const isMatch = await bcrypt.compare(
    password,
    user.password
);
```

bcrypt compares the entered password with the stored hash.

Important:

- We do not decrypt the stored password.
- bcrypt is a one-way password hashing algorithm.
- Verification uses bcrypt comparison.

### 5.6 Why is Password Hashing in the Model?

The hashing logic is placed inside the User model.

This means password hashing happens whenever a modified password is saved through the Mongoose document save lifecycle.

It keeps password handling close to the database model.

---

## 6. Login System

### 6.1 What is Login?

Login verifies the credentials of an already registered user.

In CineList:

1. User enters email and password.
2. Frontend sends credentials to backend.
3. Backend validates input.
4. Backend searches for the user.
5. bcrypt verifies the password.
6. Backend generates a JWT token.
7. Backend returns token and public user data.

### 6.2 Login Flow

```text
User
 |
 v
Login Form
 |
 | POST /api/auth/login
 v
Express Auth Route
 |
 v
loginUser Controller
 |
 v
Zod Validation
 |
 v
Find User by Email
 |
 v
bcrypt.compare()
 |
 | Password incorrect?
 |---- YES ---> 401 Unauthorized
 |
 NO
 |
 v
jwt.sign()
 |
 v
Generate JWT
 |
 v
Return Token + User
```

### 6.3 Login API

Endpoint:

```text
POST /api/auth/login
```

Request:

```json
{
    "email": "rahul@example.com",
    "password": "password123"
}
```

Successful response:

```json
{
    "success": true,
    "message": "Login successful.",
    "token": "JWT_TOKEN",
    "user": {
        "id": "USER_ID",
        "name": "Rahul",
        "email": "rahul@example.com"
    }
}
```

---

## 7. JSON Web Token (JWT)

### 7.1 What is JWT?

JWT stands for JSON Web Token.

It is a compact token format used to securely transmit claims between parties.

In CineList, JWT is used to authenticate requests after login.

### 7.2 Why Do We Need JWT?

Without a persistent authentication mechanism, the backend would not know which user is making a later request.

JWT allows the frontend to send a signed token with each protected API request.

### 7.3 JWT Generation

File:

```text
backend/src/controllers/authController.js
```

Code:

```javascript
const token = jwt.sign(
    {
        userId: user._id.toString()
    },
    process.env.JWT_SECRET,
    {
        expiresIn: "7d"
    }
);
```

Explanation:

| Argument | Meaning |
|---|---|
| First argument | Payload |
| Second argument | Secret key |
| Third argument | Token options |

Our payload contains:

```json
{
    "userId": "USER_ID"
}
```

The token expires after seven days.

### 7.4 JWT Structure

A JWT generally contains three parts:

```text
HEADER.PAYLOAD.SIGNATURE
```

1. Header – describes the token algorithm and type.
2. Payload – contains claims such as userId and expiration.
3. Signature – verifies token integrity.

Important:

JWT payload is encoded, not encrypted by default.

Do not put passwords or sensitive personal information inside the payload.

### 7.5 JWT Secret

The backend uses:

```env
JWT_SECRET=your_long_random_secret
```

This secret must remain private.

It must never be exposed in frontend code or committed to GitHub.

---

## 8. JWT Authentication Middleware

### 8.1 What is Middleware?

Middleware is a function that executes during the request-response cycle.

It can:

- Read request information.
- Validate authentication.
- Modify request objects.
- Stop requests.
- Pass control to the next function.

### 8.2 Why do We Need Auth Middleware?

We do not want unauthenticated users to access private watchlist APIs.

Instead of verifying JWT separately in every controller, we create reusable middleware.

File:

```text
backend/src/middleware/authMiddleware.js
```

### 8.3 Authorization Header

The frontend sends:

```text
Authorization: Bearer JWT_TOKEN
```

Bearer means the request carries a token that the server can verify.

### 8.4 Middleware Execution

```text
Incoming Request
       |
       v
Read Authorization Header
       |
       v
Check Bearer Prefix
       |
       v
Extract JWT Token
       |
       v
jwt.verify()
       |
       | Invalid / Expired?
       |---- YES ---> 401 Response
       |
      NO
       |
       v
Extract userId
       |
       v
Attach req.user
       |
       v
next()
       |
       v
Protected Controller
```

### 8.5 Important Middleware Code

```javascript
const decoded = jwt.verify(
    token,
    process.env.JWT_SECRET
);

req.user = {
    userId: decoded.userId
};

next();
```

Explanation:

- `jwt.verify()` verifies the signature and expiration.
- `decoded` contains the verified token payload.
- `req.user` stores the authenticated user's ID.
- `next()` passes control to the next middleware or controller.

If the token is missing, invalid or expired, the request is rejected.

### 8.6 Authentication vs JWT Verification

Authentication is the overall process of verifying the user's identity.

JWT verification is one mechanism used by our backend to validate the token presented by the user.

---

## 9. Current User API

Endpoint:

```text
GET /api/auth/me
```

This is a protected API.

It uses the `protect` middleware before calling `getCurrentUser`.

Controller operation:

```javascript
const user = await User.findById(req.user.userId)
    .select("-password");
```

Explanation:

- `findById()` searches for the authenticated user.
- `req.user.userId` comes from verified JWT payload.
- `.select("-password")` excludes password from the result.

Successful response:

```json
{
    "success": true,
    "user": {
        "id": "USER_ID",
        "name": "Rahul",
        "email": "rahul@example.com"
    }
}
```

This endpoint helps the frontend restore the authenticated user's information when the application loads.

---

# PART 2 – WATCHLIST SYSTEM

## 10. What is a Watchlist?

A watchlist is a personal collection of movies that a user wants to watch or has already watched.

CineList stores each user's watchlist in MongoDB.

Every watchlist belongs to one user.

### Watchlist Features

1. Fetch saved movies.
2. Add a movie.
3. Remove a movie.
4. Mark a movie as watched.
5. Mark a movie as unwatched.
6. Preserve data after refreshing the page.

---

## 11. Database Design

### 11.1 User and Watchlist Relationship

Our design uses two MongoDB collections:

```text
Users Collection
       |
       | User ObjectId
       |
       v
Watchlists Collection
       |
       v
Movies Array
```

One User document can have one Watchlist document.

A Watchlist document can contain multiple movie subdocuments.

### 11.2 User Document

Example:

```json
{
    "_id": "USER_ID",
    "name": "Rahul",
    "email": "rahul@example.com",
    "password": "BCRYPT_HASH"
}
```

### 11.3 Watchlist Document

Example:

```json
{
    "_id": "WATCHLIST_ID",
    "user": "USER_ID",
    "movies": [
        {
            "movieId": 12345,
            "title": "Interstellar",
            "year": 2014,
            "poster": "https://example.com/poster.jpg",
            "watched": false
        },
        {
            "movieId": 67890,
            "title": "Inception",
            "year": 2010,
            "poster": "https://example.com/inception.jpg",
            "watched": true
        }
    ]
}
```

The IDs above are illustrative examples.

### 11.4 Watchlist Model

File:

```text
backend/src/models/Watchlist.js
```

Important fields:

| Field | Type | Purpose |
|---|---|---|
| user | ObjectId | Owner of watchlist |
| movieId | Number | Trakt movie ID |
| title | String | Movie title |
| year | Number | Release year |
| poster | String | Poster URL |
| watched | Boolean | Watched status |

### 11.5 Unique User Constraint

```javascript
user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    unique: true
}
```

The unique constraint ensures that a user cannot have multiple Watchlist documents.

The `ref: "User"` describes the relationship to the User model.

### 11.6 Movie Subdocument

```javascript
const movieSchema = new mongoose.Schema(
    {
        movieId: {
            type: Number,
            required: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        year: {
            type: Number,
            default: null
        },

        poster: {
            type: String,
            default: null
        },

        watched: {
            type: Boolean,
            default: false
        }
    },
    {
        _id: false
    }
);
```

`_id: false` means Mongoose does not generate an additional `_id` for each movie subdocument.

We identify movies using their `movieId`.

---

## 12. Watchlist API Routes

All watchlist routes are protected using JWT middleware.

Base URL:

```text
/api/watchlist
```

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/watchlist` | Fetch watchlist |
| POST | `/api/watchlist` | Add movie |
| DELETE | `/api/watchlist/:movieId` | Remove movie |
| PATCH | `/api/watchlist/:movieId/watched` | Toggle watched status |

### 12.1 Protected Routes

File:

```text
backend/src/routes/watchlistRoutes.js
```

Important code:

```javascript
router.use(protect);
```

This applies authentication middleware to all routes declared after it.

Therefore, every watchlist API requires a valid JWT token.

---

## 13. GET – Fetch Watchlist

Endpoint:

```text
GET /api/watchlist
```

Purpose:

Fetch the authenticated user's saved movies.

### Working

1. Frontend sends GET request.
2. JWT middleware verifies token.
3. Controller gets userId from `req.user`.
4. MongoDB searches for that user's watchlist.
5. If no watchlist exists, an empty one is created.
6. Backend returns the movies array.

Important code:

```javascript
let watchlist = await Watchlist.findOne({
    user: req.user.userId
});

if (!watchlist) {
    watchlist = await Watchlist.create({
        user: req.user.userId,
        movies: []
    });
}
```

Successful response:

```json
{
    "success": true,
    "watchlist": []
}
```

When movies exist, the `watchlist` property contains their array.

---

## 14. POST – Add Movie

Endpoint:

```text
POST /api/watchlist
```

Request body:

```json
{
    "movieId": 12345,
    "title": "Interstellar",
    "year": 2014,
    "poster": "https://example.com/poster.jpg"
}
```

### Working

1. Request reaches protected route.
2. JWT middleware identifies the user.
3. Controller validates movie ID and title.
4. Controller finds or creates the user's watchlist.
5. Checks whether the movie already exists.
6. Adds the movie.
7. Saves the watchlist in MongoDB.
8. Returns success response.

### Duplicate Prevention

```javascript
const existingMovie = watchlist.movies.find(
    (movie) => movie.movieId === movieId
);

if (existingMovie) {
    return res.status(409).json({
        success: false,
        message: "Movie already exists in watchlist."
    });
}
```

This prevents adding the same movie again through the normal application flow.

### Watched Default

New movie:

```javascript
watched: false
```

A newly added movie is initially marked as unwatched.

---

## 15. DELETE – Remove Movie

Endpoint:

```text
DELETE /api/watchlist/:movieId
```

Example:

```text
DELETE /api/watchlist/12345
```

### Working

1. Verify JWT.
2. Read movieId from URL parameter.
3. Find user's watchlist.
4. Check whether movie exists.
5. Remove matching movie.
6. Save updated watchlist.
7. Return updated movies array.

Important code:

```javascript
watchlist.movies = watchlist.movies.filter(
    (movie) => movie.movieId !== movieId
);

await watchlist.save();
```

### What is filter()?

`filter()` creates a new array containing only the elements that satisfy a condition.

Here, the movie with the matching movieId is excluded.

---

## 16. PATCH – Toggle Watched Status

Endpoint:

```text
PATCH /api/watchlist/:movieId/watched
```

Example:

```text
PATCH /api/watchlist/12345/watched
```

Purpose:

Change the watched status of a saved movie.

### Working

1. Verify JWT.
2. Find the user's watchlist.
3. Find the requested movie.
4. Reverse the watched Boolean.
5. Save the document.

Important code:

```javascript
movie.watched = !movie.watched;

await watchlist.save();
```

### Boolean Toggle

| Previous Value | New Value |
|---|---|
| false | true |
| true | false |

`!` is the logical NOT operator.

It reverses a Boolean value.

PATCH is appropriate because we are updating an existing resource rather than creating a new one.

---

## 17. Why Does Every User Have a Separate Watchlist?

Consider two users:

```text
User A
 |
 v
Watchlist A
 |
 +-- Interstellar
 +-- Inception


User B
 |
 v
Watchlist B
 |
 +-- The Dark Knight
 +-- Avatar
```

When User A sends a request, backend uses:

```javascript
req.user.userId
```

This ID comes from the verified JWT token.

The controller uses it to find the corresponding watchlist.

The backend does not trust a userId sent by the frontend to decide whose watchlist should be accessed.

This prevents a user from selecting another user's watchlist simply by changing a request parameter.

---

# PART 3 – BACKEND ARCHITECTURE

## 18. Complete Backend Request Flow

### Authentication Request

```text
React Frontend
      |
      | HTTP Request
      v
Express Server
      |
      v
Auth Routes
      |
      v
Auth Controller
      |
      v
Zod Validation
      |
      v
User Model
      |
      v
MongoDB
      |
      v
JSON Response
      |
      v
React Frontend
```

### Protected Watchlist Request

```text
React Frontend
      |
      | Authorization: Bearer TOKEN
      v
Express Server
      |
      v
Watchlist Routes
      |
      v
protect Middleware
      |
      v
JWT Verification
      |
      v
Attach req.user.userId
      |
      v
Watchlist Controller
      |
      v
Watchlist Model
      |
      v
MongoDB
      |
      v
JSON Response
      |
      v
React Frontend
```

---

## 19. Backend File Structure

```text
backend/
|
├── src/
│   |
│   ├── server.js
│   |
│   ├── config/
│   │   ├── database.js
│   │   ├── trakt.js
│   │   └── fanart.js
│   |
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── movieController.js
│   │   └── watchlistController.js
│   |
│   ├── middleware/
│   │   └── authMiddleware.js
│   |
│   ├── models/
│   │   ├── User.js
│   │   └── Watchlist.js
│   |
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── movieRoutes.js
│   │   └── watchlistRoutes.js
│   |
│   ├── utils/
│   │   └── cache.js
│   |
│   └── validators/
│       └── authValidator.js
|
├── .env
├── .env.example
├── .gitignore
└── package.json
```

---

## 20. Environment Variables

File:

```text
backend/.env
```

Our backend uses these environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
TRAKT_CLIENT_ID=your_trakt_client_id
FANART_API_KEY=your_fanart_api_key
```

Never commit the actual `.env` file to GitHub.

The `.env.example` file contains placeholders only.

### Why Use Environment Variables?

They keep configuration and secrets outside application source code.

Examples:

- MongoDB connection string
- JWT secret
- Third-party API credentials
- Server port

---

## 21. Important Security Practices

1. Never store plain-text passwords.
2. Use bcrypt for password hashing.
3. Never expose JWT_SECRET to the frontend.
4. Never commit `.env` to GitHub.
5. Validate incoming data on the backend.
6. Protect private routes using authentication middleware.
7. Never trust a userId supplied by the client for ownership decisions.
8. Do not return passwords in API responses.
9. Use HTTPS in production.
10. Use strong, unique production secrets.

### Important JWT Limitation

JWT verification proves that a token is valid and has not expired.

It does not automatically check whether the user account has since been deleted or disabled.

Our current middleware verifies the token and attaches its userId. Controllers perform database operations using that ID.

---

# PART 4 – COMMON ERRORS

## 22. Common Backend Errors

| Error | Possible reason |
|---|---|
| 400 Bad Request | Invalid input |
| 401 Unauthorized | Missing or invalid JWT |
| 404 Not Found | User or movie not found |
| 409 Conflict | Duplicate email or movie |
| 500 Internal Server Error | Backend processing failure |
| MongoDB connection failure | Invalid URI or database unavailable |
| JWT_SECRET missing | Environment configuration problem |
| Trakt API error | API credentials or provider issue |
| Fanart artwork missing | Artwork unavailable or provider error |

### Error: Invalid or Expired Token

Check:

- Is the token present?
- Does Authorization header start with `Bearer `?
- Is JWT_SECRET correct?
- Has the token expired?

### Error: Movie Already Exists

The movieId is already present in the user's watchlist.

### Error: MongoDB Connection Failed

Check:

- MONGODB_URI
- MongoDB Atlas network access
- Database credentials
- Database availability

---

# PART 5 – INTERVIEW PREPARATION

## 23. Important Interview Questions

### Authentication

**Q1. What is authentication?**

Authentication verifies the identity of a user.

**Q2. What is authorization?**

Authorization determines what an authenticated user is allowed to access.

**Q3. Why do we use bcrypt?**

To securely hash passwords before storing them in the database.

**Q4. Can bcrypt hashes be decrypted?**

No. bcrypt is a one-way password hashing algorithm.

**Q5. What is JWT?**

JSON Web Token is a compact token format used to transmit claims. Our application uses it to authenticate API requests.

**Q6. What is the difference between jwt.sign() and jwt.verify()?**

- `jwt.sign()` creates a signed token.
- `jwt.verify()` verifies the token's signature and expiration.

**Q7. What is middleware in Express?**

A function that executes during the request-response cycle and can inspect or modify requests, end responses or pass control using `next()`.

**Q8. Why do we use Authorization: Bearer?**

To send the authentication token with protected API requests.

**Q9. What is the purpose of `/auth/me`?**

To retrieve the currently authenticated user's public information.

**Q10. Why do we use Zod?**

To validate API input on the backend.

### Watchlist

**Q11. Why do we use MongoDB for watchlists?**

To persist each user's saved movie collection.

**Q12. How do we identify the owner of a watchlist?**

Using the authenticated user's ID from the verified JWT payload.

**Q13. Why is the user field unique?**

To ensure that only one Watchlist document exists per user.

**Q14. What is a subdocument in Mongoose?**

A document embedded inside another document. Our movies are embedded in the Watchlist document.

**Q15. Why do we use PATCH for watched status?**

Because we update an existing resource's watched property.

**Q16. What is the difference between PUT and PATCH?**

- PUT generally replaces a resource.
- PATCH updates selected parts of a resource.

**Q17. How does duplicate movie prevention work?**

The backend checks whether the same movieId already exists before adding the movie.

**Q18. How does the backend prevent one user from accessing another user's watchlist?**

The authenticated userId comes from the verified JWT. Watchlist database queries are scoped to that ID.

---

## 24. Practical Understanding Checklist

Before moving to deployment, make sure you can explain:

- [ ] How registration works.
- [ ] Why Zod validation is needed.
- [ ] How bcrypt hashes passwords.
- [ ] How login verifies credentials.
- [ ] How JWT is generated.
- [ ] How JWT middleware works.
- [ ] What `req.user.userId` represents.
- [ ] How `/auth/me` works.
- [ ] How User and Watchlist are related.
- [ ] How GET, POST, DELETE and PATCH work.
- [ ] How watched status changes.
- [ ] How user-specific data is protected.
- [ ] Why `.env` must remain private.

---

# 25. Final Summary

In CineList, the backend authentication system manages user identity and access.

The Watchlist system manages personal movie collections.

### Authentication Technologies

```text
Express
Zod
bcrypt
JWT
Mongoose
MongoDB
```

### Watchlist Technologies

```text
Express Routes
Authentication Middleware
Watchlist Controller
Mongoose Model
MongoDB
```

### Complete Backend Responsibility

```text
Receive Request
      |
      v
Validate Input
      |
      v
Authenticate User (if required)
      |
      v
Execute Controller
      |
      v
Interact with MongoDB
      |
      v
Return JSON Response
```

**CineList Backend Authentication and Watchlist System – Completed.**
