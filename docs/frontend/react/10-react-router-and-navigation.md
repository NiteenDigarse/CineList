# 10 – React Router and Navigation

## 1. What is React Router?

React Router is a library used to handle navigation between different pages in a React application without reloading the entire browser page.

In CineList, we use it to navigate between:

- Home
- Discover
- Watchlist
- Login
- 404 Not Found

## 2. BrowserRouter

`BrowserRouter` enables routing functionality in our React application.

```jsx
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")).render(
    <BrowserRouter>
        <App />
    </BrowserRouter>
);
```

**Why do we need it?**

It allows React Router to track the browser URL and display the matching page.

## 3. Routes and Route

`Routes` groups all route definitions.

`Route` connects a URL path with a React component.

```jsx
import { Routes, Route } from "react-router-dom";

<Routes>
    <Route path="/" element={<Home />} />
    <Route path="/discover" element={<Discover />} />
    <Route path="/watchlist" element={<Watchlist />} />
    <Route path="/login" element={<Login />} />
    <Route path="*" element={<NotFound />} />
</Routes>
```

### How it works

| URL | Component |
|---|---|
| `/` | Home |
| `/discover` | Discover |
| `/watchlist` | Watchlist |
| `/login` | Login |
| Any unmatched URL | NotFound |

## 4. Link Component

`Link` is used to navigate between pages without a full browser reload.

```jsx
import { Link } from "react-router-dom";

<Link to="/discover">Discover</Link>
<Link to="/watchlist">Watchlist</Link>
```

### Why not use a normal anchor tag?

A normal `<a>` tag generally triggers a full page navigation.

React Router's `Link` performs client-side navigation, preserving the React application.

## 5. NavLink Component

`NavLink` works like `Link`, but it also detects whether its destination is currently active.

```jsx
import { NavLink } from "react-router-dom";

<NavLink to="/discover">Discover</NavLink>
```

When the current URL matches `/discover`, React Router automatically applies the `active` class.

### Exact Home Matching

```jsx
<NavLink to="/" end>
    Home
</NavLink>
```

The `end` prop ensures Home is active only for the exact `/` route, not for other routes.

## 6. Active Link Styling

```css
.nav-links a.active {
    color: #e50914;
    font-weight: bold;
}
```

This highlights the current page's navigation link.

## 7. Wildcard Route – 404 Page

```jsx
<Route path="*" element={<NotFound />} />
```

The `*` pattern matches URLs that do not match any other defined route.

Example:

`/this-page-does-not-exist`

It displays the NotFound component.

## 8. Browser Back and Forward Navigation

React Router works with browser history.

- Back: Returns to the previous history entry.
- Forward: Moves to the next history entry.

The URL and rendered page update together.

## 9. CineList Routing Architecture

```text
index.html
    |
    v
main.jsx
    |
    v
BrowserRouter
    |
    v
App.jsx
    |
    +---- Navbar
    |
    +---- Routes
             |
             +---- /          -> Home
             +---- /discover  -> Discover
             +---- /watchlist -> Watchlist
             +---- /login     -> Login
             +---- *          -> NotFound
```

## 10. Key Takeaways

- `BrowserRouter` enables routing.
- `Routes` groups route definitions.
- `Route` maps a URL to a component.
- `Link` provides client-side navigation.
- `NavLink` supports active route styling.
- `end` enables exact matching for the Home route.
- `path="*"` handles unmatched URLs.
- Browser Back and Forward work with browser history.

## Interview Questions

1. What is React Router, and why do we use it in a React application?
2. What is the difference between `Link` and `NavLink`?
3. What is the purpose of a wildcard route (`path="*"`)?