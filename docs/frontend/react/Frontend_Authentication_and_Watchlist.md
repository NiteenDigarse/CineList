
# CineList Frontend – Authentication and Watchlist System

## 1. Introduction

CineList frontend is built using React.

It communicates with the backend through HTTP requests and displays movie information, authentication forms and personal watchlists.

### Frontend Technologies

| Technology | Purpose |
|---|---|
| React | UI development |
| React Hooks | State and lifecycle management |
| React Router | Client-side navigation |
| Fetch API | Backend communication |
| Context API | Global authentication state |
| localStorage | Persistent token storage |
| CSS | UI styling |

### Frontend Responsibilities

1. Display registration and login forms.
2. Collect user credentials.
3. Communicate with authentication APIs.
4. Store and use JWT tokens.
5. Maintain authentication state.
6. Protect private pages.
7. Display the user's watchlist.
8. Add and remove movies.
9. Toggle watched status.
10. Display loading, error and empty states.

---

# PART 1 – FRONTEND ARCHITECTURE

## 2. React Component Architecture

React applications are built using reusable components.

In CineList, different components handle different responsibilities.

### Important Components

| Component | Responsibility |
|---|---|
| App.jsx | Main application routing |
| main.jsx | React application entry point |
| Navbar.jsx | Navigation and logout |
| Login.jsx | Login and registration forms |
| Register.jsx | Reuses Login component in register mode |
| ProtectedRoute.jsx | Protects private routes |
| Home.jsx | Homepage |
| Discover.jsx | Movie discovery and watchlist actions |
| WatchList.jsx | Displays saved movies |
| MovieCard.jsx | Displays an individual movie |
| MovieGrid.jsx | Displays multiple movie cards |
| SearchBar.jsx | Reusable search input |

### Application Structure

```text
React Application
       |
       v
AuthProvider
       |
       v
App.jsx
       |
       +------------------+
       |                  |
       v                  v
  Public Routes      Protected Routes
       |                  |
       v                  v
  Home / Discover    ProtectedRoute
  Login / Register        |
                          v
                      Watchlist
```

---

# PART 2 – AUTHENTICATION SYSTEM

## 3. React State Management

### 3.1 What is State?

State is data managed by a React component.

When state changes, React re-renders the component so the UI reflects the latest data.

Example:

```jsx
const [email, setEmail] = useState("");
```

Here:

- `email` stores the current email.
- `setEmail` updates the email.
- `useState("")` initializes it with an empty string.

### 3.2 Login Form State

In CineList Login.jsx:

```jsx
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");

const [error, setError] = useState("");
const [submitting, setSubmitting] = useState(false);
```

These states control:

- Name input.
- Email input.
- Password input.
- Error messages.
- Form submission status.

### 3.3 Controlled Components

Example:

```jsx
<input
    type="email"
    value={email}
    onChange={(event) => setEmail(event.target.value)}
/>
```

This is called a controlled input.

React state controls the input value.

When the user types, `onChange` updates the state.

---

## 4. Registration Form

### 4.1 Registration UI

The registration form collects:

- Full name.
- Email address.
- Password.

The same Login.jsx component handles both login and registration.

It uses a mode state:

```jsx
const [mode, setMode] = useState(initialMode);
```

Possible values:

```text
login
register
```

The UI changes according to the selected mode.

### 4.2 Conditional Rendering

Example:

```jsx
{mode === "register" && (
    <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
    />
)}
```

The name field appears only during registration.

This is conditional rendering in React.

### 4.3 Registration API Call

The frontend uses AuthContext:

```jsx
await register(
    name.trim(),
    email.trim(),
    password
);
```

The register function in AuthContext:

```jsx
const register = useCallback(async (name, email, password) => {
    await apiRequest("/auth/register", {
        method: "POST",
        body: { name, email, password },
    });

    return login(email, password);
}, [login]);
```

Important:

Registration is followed by automatic login.

Our backend registration endpoint does not generate a token.

Therefore, after successful registration, the frontend calls the login API to receive a JWT.

### 4.4 Registration Flow

```text
User
 |
 v
Registration Form
 |
 v
Enter Name, Email, Password
 |
 v
Frontend Validation
 |
 v
AuthContext.register()
 |
 v
POST /api/auth/register
 |
 v
Backend Creates User
 |
 v
Registration Successful
 |
 v
AuthContext.login()
 |
 v
POST /api/auth/login
 |
 v
Receive JWT + User
 |
 v
Save Token
 |
 v
Update Authentication State
```

---

## 5. Login System

### 5.1 Login Form

The login form accepts:

- Email.
- Password.

When the user submits the form:

```jsx
async function handleSubmit(event) {
    event.preventDefault();

    try {
        setSubmitting(true);

        await login(email.trim(), password);

        navigate(destination, { replace: true });

    } catch (err) {
        setError(err.message);
    } finally {
        setSubmitting(false);
    }
}
```

### 5.2 Why preventDefault()?

HTML forms normally perform a browser form submission.

This can reload the page.

In React:

```jsx
event.preventDefault();
```

prevents the browser's default form submission behavior.

We handle the request ourselves using JavaScript.

### 5.3 Login Flow

```text
User
 |
 v
Login Form
 |
 v
Enter Email and Password
 |
 v
handleSubmit()
 |
 v
AuthContext.login()
 |
 v
POST /api/auth/login
 |
 v
Backend Verifies Credentials
 |
 v
Receive JWT Token + User
 |
 v
Store JWT in localStorage
 |
 v
Update React Authentication State
 |
 v
Navigate to Destination
```

---

## 6. API Service Layer

### 6.1 Why Do We Need api.js?

Instead of writing fetch() repeatedly in every component, CineList uses a centralized API service.

File:

```text
frontend/src/services/api.js
```

The `apiRequest()` function handles:

1. API base URL.
2. HTTP method.
3. Request headers.
4. JWT authorization.
5. JSON request body.
6. Network errors.
7. Backend error responses.
8. JSON response parsing.

### 6.2 API Base URL

```javascript
const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL ||
    "http://localhost:5000/api";
```

This allows the frontend to use a configured backend URL.

If the environment variable is missing, the local development URL is used.

### 6.3 Authorization Header

Important code:

```javascript
if (token) {
    headers.Authorization = `Bearer ${token}`;
}
```

If a token is supplied, the service automatically attaches it to the request.

Example:

```text
Authorization: Bearer JWT_TOKEN
```

### 6.4 Centralized Request Function

Example:

```javascript
export async function apiRequest(
    endpoint,
    {
        method = "GET",
        token = null,
        body = undefined,
        signal = undefined,
    } = {}
) {
    const headers = {
        Accept: "application/json"
    };

    if (body !== undefined) {
        headers["Content-Type"] = "application/json";
    }

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(
        `${API_BASE_URL}${endpoint}`,
        {
            method,
            headers,
            body:
                body !== undefined
                    ? JSON.stringify(body)
                    : undefined,
            signal,
        }
    );

    // Response handling
}
```

### 6.5 Why JSON.stringify()?

The Fetch API sends request bodies as data.

Our backend expects JSON.

Therefore:

```javascript
JSON.stringify(body)
```

converts a JavaScript object into a JSON string.

Example:

JavaScript object:

```javascript
{
    email: "rahul@example.com",
    password: "password123"
}
```

JSON string:

```json
{
    "email": "rahul@example.com",
    "password": "password123"
}
```

### 6.6 Why response.ok?

```javascript
if (!response.ok) {
    throw new Error(
        data.message || "Request failed."
    );
}
```

`response.ok` is true when the HTTP status is in the successful 200–299 range.

If the response is unsuccessful, the service throws an error that the component can display.

---

## 7. AuthContext – Global Authentication State

### 7.1 What is Context API?

React Context API allows data to be shared across components without manually passing props through every intermediate component.

This avoids unnecessary prop drilling.

### 7.2 Why AuthContext?

In CineList, multiple components need authentication information:

- Navbar
- Login
- Discover
- Watchlist
- ProtectedRoute

Instead of maintaining separate authentication state in each component, we use one global AuthContext.

File:

```text
frontend/src/context/AuthContext.jsx
```

### 7.3 Creating Context

```jsx
const AuthContext = createContext(null);
```

This creates a context object.

### 7.4 AuthProvider

```jsx
export function AuthProvider({ children }) {
    // Authentication state and functions

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
}
```

AuthProvider makes authentication data available to child components.

### 7.5 Authentication State

```jsx
const [token, setToken] = useState(
    () => localStorage.getItem(TOKEN_KEY)
);

const [user, setUser] = useState(null);

const [loading, setLoading] = useState(true);
```

| State | Purpose |
|---|---|
| token | JWT token |
| user | Authenticated user data |
| loading | Session verification status |

### 7.6 Authentication Functions

AuthContext exposes:

| Function | Responsibility |
|---|---|
| login() | Authenticate user |
| register() | Register and automatically login |
| logout() | Clear authentication |
| refreshUser() | Fetch current user again |

### 7.7 isAuthenticated

```jsx
isAuthenticated: Boolean(user && token)
```

This indicates whether the application currently has both a user and a token.

### 7.8 useAuth Custom Hook

```jsx
export function useAuth() {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error(
            "useAuth must be used inside an AuthProvider."
        );
    }

    return context;
}
```

Instead of calling useContext(AuthContext) repeatedly, components use:

```jsx
const {
    user,
    token,
    isAuthenticated,
    login,
    logout
} = useAuth();
```

This is a custom React Hook.

---

## 8. Why main.jsx Uses AuthProvider

File:

```text
frontend/src/main.jsx
```

Code:

```jsx
createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <AuthProvider>
            <App />
        </AuthProvider>
    </BrowserRouter>
);
```

### Execution Order

```text
React Root
    |
    v
BrowserRouter
    |
    v
AuthProvider
    |
    v
App
    |
    v
All Child Components
```

AuthProvider wraps the application so every child component can access authentication context.

BrowserRouter wraps the application so components can use React Router navigation.

---

## 9. JWT Token Storage in localStorage

### 9.1 What is localStorage?

localStorage is a browser storage mechanism that allows data to persist across page refreshes and browser sessions.

In CineList:

```javascript
localStorage.setItem(
    "cinelist_token",
    data.token
);
```

The token is saved after successful login.

### 9.2 Reading Token

```javascript
localStorage.getItem("cinelist_token");
```

This retrieves the saved token.

### 9.3 Removing Token

```javascript
localStorage.removeItem("cinelist_token");
```

This removes the saved token during logout.

### 9.4 Why Store JWT?

Without persistent token storage, refreshing the page would lose the token held only in React memory.

localStorage allows the application to retrieve the token again after refresh.

### 9.5 Security Consideration

JavaScript can access localStorage.

Therefore, an XSS vulnerability could expose a token stored there.

For production systems, secure HttpOnly cookies are another option that reduces direct JavaScript access to authentication tokens.

Our current CineList implementation uses localStorage, so input handling, dependency security and XSS prevention are important.

---

## 10. Session Restoration

### 10.1 The Problem

Suppose:

1. User logs in.
2. JWT is saved in localStorage.
3. User refreshes the browser.

React component state is recreated after refresh.

The user state initially becomes null.

How does CineList restore the session?

### 10.2 AuthContext useEffect

AuthContext uses useEffect to check the stored token.

Simplified flow:

```text
Application Loads
       |
       v
Read Token from localStorage
       |
       | Token Missing?
       |---- YES ---> User = null
       |
      NO
       |
       v
GET /api/auth/me
       |
       v
Send JWT Token
       |
       v
Backend Verifies JWT
       |
       v
Return User Information
       |
       v
Update AuthContext User
       |
       v
isAuthenticated = true
```

### 10.3 Why is Loading Important?

```jsx
const [loading, setLoading] = useState(true);
```

While the session is being verified, the application should not immediately assume that the user is logged out.

After verification, loading becomes false.

This prevents premature redirects.

---

## 11. ProtectedRoute

### 11.1 What is a Protected Route?

A protected route is a page that should only be accessible to authenticated users.

In CineList, Watchlist is protected.

File:

```text
frontend/src/components/ProtectedRoute.jsx
```

### 11.2 ProtectedRoute Logic

```jsx
function ProtectedRoute() {
    const { isAuthenticated, loading } = useAuth();

    if (loading) {
        return <p>Checking your session...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    return <Outlet />;
}
```

### 11.3 Understanding Outlet

`Outlet` is provided by React Router.

It renders the matching child route inside a parent route.

### 11.4 Route Flow

```text
User Opens /watchlist
        |
        v
ProtectedRoute
        |
        v
Check loading
        |
        | Still loading?
        |---- YES ---> Show Loading
        |
       NO
        |
        v
Check isAuthenticated
        |
        | Not authenticated?
        |---- YES ---> Navigate to /login
        |
       YES
        |
        v
Render Outlet
        |
        v
Watchlist Page
```

### 11.5 App.jsx

```jsx
<Route element={<ProtectedRoute />}>
    <Route
        path="/watchlist"
        element={<Watchlist />}
    />
</Route>
```

This nests the Watchlist route inside ProtectedRoute.

Important:

Frontend route protection improves navigation and user experience.

It is not a replacement for backend security.

The backend must still verify JWT on every protected API request.

---

## 12. React Router Navigation

### 12.1 BrowserRouter

BrowserRouter enables client-side routing.

### 12.2 Routes and Route

```jsx
<Routes>
    <Route path="/" element={<Home />} />
    <Route path="/login" element={<Login />} />
    <Route path="/register" element={<Register />} />
</Routes>
```

### 12.3 Navigate

```jsx
navigate("/watchlist");
```

This changes the current route programmatically.

### 12.4 useLocation

```jsx
const location = useLocation();
```

It provides information about the current location.

### 12.5 Remembering the Original Destination

When an unauthenticated user attempts to open Watchlist, ProtectedRoute redirects to Login.

The redirect can preserve the original location in route state.

After login, the application can navigate back to the original page.

Example:

```jsx
const destination =
    location.state?.from?.pathname || "/";
```

Then:

```jsx
navigate(destination, {
    replace: true
});
```

This improves the navigation experience.

---

## 13. Navbar and Logout

File:

```text
frontend/src/components/Navbar.jsx
```

Navbar reads authentication state:

```jsx
const {
    user,
    isAuthenticated,
    logout
} = useAuth();
```

### Conditional Rendering

When authenticated:

- Show user's name.
- Show Logout button.

When unauthenticated:

- Show Login link.
- Show Register link.

### Logout Function

```jsx
function handleLogout() {
    logout();
    navigate("/");
}
```

AuthContext logout:

```jsx
const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);

    setToken(null);
    setUser(null);
}, []);
```

### Logout Flow

```text
User Clicks Logout
       |
       v
handleLogout()
       |
       v
AuthContext.logout()
       |
       v
Remove JWT from localStorage
       |
       v
Set Token = null
       |
       v
Set User = null
       |
       v
Navigate to Home
       |
       v
Protected Routes Become Inaccessible
```

---

# PART 3 – WATCHLIST FRONTEND

## 14. Watchlist Architecture

The frontend communicates with the backend Watchlist APIs.

Main files:

| File | Responsibility |
|---|---|
| watchlistApi.js | Watchlist HTTP requests |
| Discover.jsx | Add and remove movie actions |
| WatchList.jsx | Display saved movies |
| MovieCard.jsx | Individual movie UI |
| MovieGrid.jsx | Movie collection display |
| AuthContext.jsx | Authentication token |

### Architecture

```text
Discover Page
     |
     v
MovieCard
     |
     v
Add to Watchlist
     |
     v
watchlistApi.js
     |
     v
api.js
     |
     v
Backend API
     |
     v
MongoDB


Watchlist Page
     |
     v
watchlistApi.js
     |
     v
Backend API
     |
     v
MongoDB
     |
     v
Watchlist UI
```

---

## 15. Watchlist API Service

File:

```text
frontend/src/services/watchlistApi.js
```

The service separates API communication from UI components.

### 15.1 GET Watchlist

```javascript
export async function getWatchlist(token, signal) {
    const data = await apiRequest("/watchlist", {
        token,
        signal,
    });

    return data.watchlist;
}
```

Purpose:

Fetch all movies saved by the authenticated user.

### 15.2 POST – Add Movie

```javascript
export async function addToWatchlist(movie, token) {
    const data = await apiRequest("/watchlist", {
        method: "POST",
        token,
        body: {
            movieId: movie.id,
            title: movie.title,
            year: movie.year,
            poster: movie.poster || "",
        },
    });

    return data;
}
```

This sends the movie information and JWT token to the backend.

### 15.3 DELETE – Remove Movie

```javascript
export async function removeFromWatchlist(movieId, token) {
    return apiRequest(
        `/watchlist/${encodeURIComponent(movieId)}`,
        {
            method: "DELETE",
            token,
        }
    );
}
```

### 15.4 PATCH – Toggle Watched Status

```javascript
export async function toggleWatched(movieId, token) {
    return apiRequest(
        `/watchlist/${encodeURIComponent(movieId)}/watched`,
        {
            method: "PATCH",
            token,
        }
    );
}
```

The API service does not directly manage React UI state.

It handles communication with the backend.

---

## 16. Discover Page Integration

File:

```text
frontend/src/pages/Discover.jsx
```

Discover allows users to:

1. Search movies.
2. Filter movies by genre.
3. Sort movies.
4. Add movies to watchlist.
5. Remove saved movies.

### 16.1 Authentication Check

```jsx
const {
    token,
    isAuthenticated
} = useAuth();
```

Discover gets authentication information from AuthContext.

### 16.2 Load Watchlist

When the Discover page loads:

1. Check whether the user is authenticated.
2. If authenticated, request the watchlist.
3. Receive the movies array.
4. Normalize each movie's ID.
5. Store the movies in React state.

Example:

```jsx
const normalizedMovies = data.map((movie) => ({
    ...movie,
    id: movie.movieId,
}));

setWatchlist(normalizedMovies);
```

Why normalize?

Movie discovery results use:

```javascript
movie.id
```

MongoDB watchlist documents use:

```javascript
movie.movieId
```

We normalize them to use a common `id` field in frontend operations.

### 16.3 Watchlist IDs

```jsx
const watchlistIds = watchlist.map(
    (movie) => movie.id
);
```

This creates an array of saved movie IDs.

MovieGrid uses this information to determine whether a movie is already saved.

### 16.4 Add or Remove Movie

The same function handles both operations.

```jsx
async function toggleWatchlist(movie) {
    if (!isAuthenticated) {
        navigate("/login", {
            state: { from: location }
        });

        return;
    }

    const isSaved = watchlist.some(
        (item) => item.id === movie.id
    );

    if (isSaved) {
        await removeFromWatchlist(movie.id, token);

        setWatchlist((current) =>
            current.filter(
                (item) => item.id !== movie.id
            )
        );
    } else {
        await addToWatchlist(movie, token);

        setWatchlist((current) => [
            ...current,
            { ...movie, watched: false }
        ]);
    }
}
```

This is a simplified representation of the project logic.

### 16.5 Why Use some()?

```javascript
watchlist.some(
    (item) => item.id === movie.id
);
```

`some()` returns true if at least one array element satisfies the condition.

Here, it checks whether a movie is already in the watchlist.

### 16.6 Why Use filter()?

```javascript
current.filter(
    (item) => item.id !== movie.id
);
```

It creates a new array without the removed movie.

### 16.7 Why Use the Functional State Update?

```jsx
setWatchlist((current) => [
    ...current,
    newMovie
]);
```

This updates state using its previous value.

It helps avoid stale state when multiple state updates occur close together.

---

## 17. WatchList Page

File:

```text
frontend/src/pages/WatchList.jsx
```

This page displays the authenticated user's personal movie collection.

### Responsibilities

1. Fetch saved movies.
2. Display movie cards.
3. Remove movies.
4. Toggle watched status.
5. Show loading state.
6. Display API errors.
7. Display empty state.

### 17.1 Loading Watchlist

```jsx
const data = await getWatchlist(
    token,
    controller.signal
);
```

The page fetches the user's saved movies from the backend.

### 17.2 Normalize Movie IDs

```jsx
const normalizedMovies = data.map((movie) => ({
    ...movie,
    id: movie.movieId,
}));
```

This keeps the movie card interface consistent.

### 17.3 Remove Movie

The frontend sends DELETE request and then removes the movie from React state.

### 17.4 Toggle Watched

The frontend sends PATCH request.

After a successful response, it updates the relevant movie's watched property.

### 17.5 Empty State

When no saved movies exist, the page displays an empty-state message.

An empty watchlist is a valid application state, not an error.

---

## 18. MovieCard Component

File:

```text
frontend/src/components/MovieCard.jsx
```

MovieCard displays an individual movie.

Information:

- Poster
- Title
- Year
- Genre
- Rating
- Overview
- Watchlist action button

### Saved State

```jsx
isSaved={watchlistIds.includes(
    movie.id ?? movie.movieId
)}
```

`includes()` checks whether the movie ID exists in the saved ID array.

### Conditional Button Text

```jsx
{isSaved
    ? "✓ In Watchlist"
    : "+ Add to Watchlist"}
```

The UI changes according to the movie's saved status.

---

## 19. MovieGrid Component

File:

```text
frontend/src/components/MovieGrid.jsx
```

MovieGrid displays multiple MovieCard components.

Example:

```jsx
{movies.map((movie) => (
    <MovieCard
        key={movie.id ?? movie.movieId}
        movie={movie}
        isSaved={watchlistIds.includes(
            movie.id ?? movie.movieId
        )}
        onToggleWatchlist={onToggleWatchlist}
    />
))}
```

### Why key?

React uses keys to identify elements in a rendered list.

A stable key helps React correctly track items when the list changes.

### Empty State

If the movies array is empty, MovieGrid displays a message instead of rendering an empty grid.

---

# PART 4 – REACT HOOKS AND ASYNCHRONOUS OPERATIONS

## 20. Important React Hooks Used

### useState

Stores component state.

Examples:

- Email
- Password
- Movies
- Watchlist
- Loading
- Error

### useEffect

Runs side effects after rendering.

Examples:

- Restore authenticated session.
- Fetch movies.
- Load watchlist.

### useContext

Reads values from React Context.

Used through `useAuth()`.

### useCallback

Caches a function reference between renders unless its dependencies change.

Used for authentication functions in AuthContext.

### useMemo

Caches a computed value until its dependencies change.

Used in Discover for filtered and sorted movies.

---

## 21. useEffect and API Fetching

Example:

```jsx
useEffect(() => {
    const controller = new AbortController();

    async function loadMovies() {
        try {
            setLoading(true);

            const results = await getPopularMovies(
                controller.signal
            );

            setMovies(results);
        } catch (error) {
            if (error.name !== "AbortError") {
                setError(error.message);
            }
        } finally {
            if (!controller.signal.aborted) {
                setLoading(false);
            }
        }
    }

    loadMovies();

    return () => controller.abort();
}, []);
```

### Why AbortController?

It can cancel an in-progress fetch request.

This is useful when:

- A component unmounts.
- Search parameters change.
- An old request is no longer needed.

The `signal` is passed to fetch through the API service.

---

## 22. Debouncing Search

Discover uses a delay before making a search request.

Example:

```jsx
const timeoutId = setTimeout(
    async () => {
        // Fetch movies
    },
    400
);
```

### What is Debouncing?

Debouncing delays an operation until a specified time has passed without another triggering event.

Example:

```text
User types: I
User types: In
User types: Int
User types: Inte
User types: Interstellar
```

Instead of making a separate API request for every character, the application waits for typing to stop.

This reduces unnecessary API requests.

The cleanup function clears the previous timeout.

---

## 23. Loading and Error States

API requests are asynchronous.

A request may take time or fail.

Therefore, CineList uses:

```jsx
const [loading, setLoading] = useState(true);
const [error, setError] = useState("");
```

### Three Common UI States

| State | UI |
|---|---|
| Loading | Loading message |
| Success | Movie data |
| Error | Error message |

Example:

```jsx
{loading ? (
    <p>Loading movies...</p>
) : error ? (
    <p>{error}</p>
) : (
    <MovieGrid movies={movies} />
)}
```

This is conditional rendering.

---

# PART 5 – COMPLETE FRONTEND FLOW

## 24. Complete Authentication Flow

```text
Application Starts
       |
       v
main.jsx
       |
       v
AuthProvider
       |
       v
Read JWT from localStorage
       |
       v
Verify Session using /auth/me
       |
       v
Set User and Authentication State
       |
       v
Navbar and Routes Render
       |
       +-----------------------+
       |                       |
       v                       v
    Login                  Register
       |                       |
       v                       v
POST /auth/login       POST /auth/register
       |                       |
       v                       v
Receive JWT            Registration Success
       |                       |
       |                       v
       |                  Automatic Login
       |                       |
       +-----------+-----------+
                   |
                   v
          Store JWT Token
                   |
                   v
          Update AuthContext
                   |
                   v
           Authenticated
```

---

## 25. Complete Watchlist Flow

```text
User Opens Discover
        |
        v
Fetch Movie Data
        |
        v
Load User Watchlist
        |
        v
Display Movie Cards
        |
        v
User Clicks Add to Watchlist
        |
        v
Check Authentication
        |
        | Not Authenticated?
        |---- YES ---> Navigate to Login
        |
       YES
        |
        v
Call addToWatchlist()
        |
        v
POST /api/watchlist
        |
        v
JWT Authorization
        |
        v
Backend Saves Movie
        |
        v
Update React State
        |
        v
Movie Shows In Watchlist
```

---

## 26. Complete Logout Flow

```text
User Clicks Logout
        |
        v
Navbar handleLogout()
        |
        v
AuthContext logout()
        |
        v
Remove Token from localStorage
        |
        v
Clear User and Token State
        |
        v
Navigate to Home
        |
        v
ProtectedRoute Rejects Access
```

---

# PART 6 – DEBUGGING AND INTERVIEW PREPARATION

## 27. Common Frontend Problems

| Problem | Possible Reason |
|---|---|
| Login does not work | Incorrect credentials or API error |
| Register shows Login mode | Incorrect component mode or route |
| Watchlist redirects to Login | User not authenticated |
| Token disappears after refresh | Token not stored or invalid |
| User name not visible | AuthContext user not restored |
| Movies do not load | Backend or API provider error |
| Add button does nothing | Incorrect handler or API request |
| Watchlist is empty | API response or database issue |
| CORS error | Backend CORS configuration |
| Search sends too many requests | Missing debounce |

### Important Debugging Steps

1. Check browser console.
2. Check Network tab.
3. Inspect request URL.
4. Inspect request method.
5. Inspect Authorization header.
6. Inspect request payload.
7. Inspect response status.
8. Check backend terminal logs.

Never share actual JWT tokens, passwords or API secrets in debugging screenshots.

---

## 28. Important Frontend Interview Questions

**Q1. What is React Context API?**

A mechanism for sharing data across components without passing props through every intermediate component.

**Q2. What is a controlled component?**

A form element whose value is controlled by React state.

**Q3. What is useState?**

A React Hook for storing component state.

**Q4. What is useEffect?**

A Hook used to synchronize components with external systems, such as APIs.

**Q5. What is useContext?**

A Hook used to read values from a React Context.

**Q6. What is prop drilling?**

Passing props through multiple intermediate components that do not necessarily need those values.

**Q7. Why use AuthContext?**

To share authentication information and functions across the application.

**Q8. What is localStorage?**

Browser storage that persists data across page refreshes and sessions.

**Q9. What is the difference between localStorage and React state?**

React state is component/application runtime state. localStorage persists browser data independently of React component lifecycle.

**Q10. What is ProtectedRoute?**

A route wrapper that checks authentication before rendering its child route.

**Q11. What is Outlet?**

A React Router component that renders a matching nested child route.

**Q12. What is conditional rendering?**

Rendering different UI based on conditions.

**Q13. Why use useMemo?**

To cache the result of a calculation between renders until its dependencies change.

**Q14. Why use useCallback?**

To cache a function reference between renders until its dependencies change.

**Q15. What is debouncing?**

Delaying an operation until a specified time has passed without another triggering event.

**Q16. Why use AbortController?**

To cancel unnecessary in-progress fetch requests.

**Q17. What is the Fetch API?**

A browser API for making HTTP requests.

**Q18. Why do we use JSON.stringify()?**

To convert a JavaScript value into a JSON string for transmission.

**Q19. Why do we use response.ok?**

To check whether the HTTP response has a successful status code.

**Q20. What is the purpose of a service layer?**

To separate API communication logic from UI components.

---

## 29. Practical Understanding Checklist

- [ ] Explain the React component architecture.
- [ ] Explain controlled inputs.
- [ ] Explain registration form handling.
- [ ] Explain login form handling.
- [ ] Explain AuthContext.
- [ ] Explain login and register functions.
- [ ] Explain JWT token storage.
- [ ] Explain session restoration.
- [ ] Explain ProtectedRoute.
- [ ] Explain React Router navigation.
- [ ] Explain logout.
- [ ] Explain api.js.
- [ ] Explain watchlistApi.js.
- [ ] Explain Discover watchlist integration.
- [ ] Explain WatchList.jsx.
- [ ] Explain MovieCard and MovieGrid.
- [ ] Explain add and remove operations.
- [ ] Explain watched status.
- [ ] Explain loading and error handling.
- [ ] Explain debounce and AbortController.

---

# 30. Final Summary

CineList frontend handles the complete user interaction layer.

### Authentication

```text
React Forms
    |
    v
AuthContext
    |
    v
API Service
    |
    v
Backend Authentication APIs
    |
    v
JWT and User State
```

### Watchlist

```text
Discover / Watchlist
    |
    v
React State
    |
    v
watchlistApi.js
    |
    v
api.js
    |
    v
Backend Watchlist APIs
    |
    v
MongoDB
```

### Main Learning Outcomes

After completing this implementation, we have worked with:

- React component architecture.
- React Hooks.
- Context API.
- Controlled forms.
- Client-side routing.
- JWT-based authentication.
- Persistent browser storage.
- REST API communication.
- Asynchronous JavaScript.
- State management.
- CRUD operations.
- Protected frontend routes.
- Frontend-backend integration.

**CineList Frontend Authentication and Watchlist System – Completed.**
