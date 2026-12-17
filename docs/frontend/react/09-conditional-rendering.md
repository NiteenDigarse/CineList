# 09 – Conditional Rendering in React

## 1. What is Conditional Rendering?

Conditional Rendering means displaying different UI elements based on a condition.

In simple words:

**Condition true hai toh ek UI dikhao, false hai toh doosra UI dikhao.**

Example situations:

- User logged in hai → Dashboard show karo.
- User logged out hai → Login page show karo.
- Data available hai → Data display karo.
- Data loading hai → Loading message show karo.
- Search result empty hai → No results message show karo.

## 2. Conditional Rendering Using if-else

We can use normal JavaScript `if-else` statements to decide what a component should return.

Example:

```jsx
function App() {
    const isLoggedIn = true;

    if (isLoggedIn) {
        return <h1>Welcome Back!</h1>;
    } else {
        return <h1>Please Login</h1>;
    }
}
```

Explanation:

- `isLoggedIn` stores a Boolean value.
- If it is `true`, React renders Welcome Back.
- Otherwise, React renders Please Login.

## 3. Conditional Rendering Using Ternary Operator

The ternary operator is useful when we want to select between two expressions.

### Syntax

```javascript
condition ? valueIfTrue : valueIfFalse;
```

Example:

```jsx
function App() {
    const isLoggedIn = true;

    return (
        <div>
            {isLoggedIn ? (
                <h1>Welcome Back!</h1>
            ) : (
                <h1>Please Login</h1>
            )}
        </div>
    );
}
```

Explanation:

- Condition true → First expression.
- Condition false → Second expression.

## 4. Conditional Rendering Using Logical AND (&&)

The `&&` operator is useful when we want to display something only if a condition is true.

Example:

```jsx
function App() {
    const isLoggedIn = true;

    return (
        <div>
            {isLoggedIn && <h1>Welcome Back!</h1>}
        </div>
    );
}
```

If `isLoggedIn` is true, the heading appears.

If it is false, the heading does not appear.

### Important: Avoid the Number Zero Trap

Consider:

```jsx
{movies.length && <p>Movies Available</p>}
```

If `movies.length` is `0`, React may render the number `0` on the screen.

A safer version is:

```jsx
{movies.length > 0 && <p>Movies Available</p>}
```

Now the condition is explicitly Boolean.

## 5. Conditional Rendering with Variables

We can calculate which UI should appear before the `return` statement.

Example:

```jsx
function App() {
    const isLoading = false;

    let content;

    if (isLoading) {
        content = <p>Loading...</p>;
    } else {
        content = <p>Data Loaded</p>;
    }

    return (
        <div>
            {content}
        </div>
    );
}
```

This approach is useful when rendering logic becomes more complex.

## 6. Conditional Rendering in CineList

Our CineList project filters movies using the search input.

```jsx
const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
);
```

Now consider two situations:

**Situation 1: Matching movies exist**

The application should display the matching movie cards.

**Situation 2: No matching movies exist**

The application should display:

`No movies found.`

### Implementation

Inside the movie list section, use:

```jsx
<div className="movie-list">
    {filteredMovies.length > 0 ? (
        filteredMovies.map((movie) => (
            <MovieCard
                key={movie.id}
                title={movie.title}
                year={movie.year}
                rating={movie.rating}
            />
        ))
    ) : (
        <p>No movies found.</p>
    )}
</div>
```

### Understanding the Logic

```jsx
filteredMovies.length > 0
```

Checks whether at least one movie exists.

If true:

```jsx
filteredMovies.map(...)
```

Generates movie cards.

If false:

```jsx
<p>No movies found.</p>
```

Displays the empty-result message.

## 7. Different UI States in Real Applications

Real applications often have multiple states.

For example, a movie search page may have:

| State | UI |
|---|---|
| Loading | Loading movies... |
| Success | Movie cards |
| Empty result | No movies found |
| Error | Something went wrong |

These states make the application easier to understand and use.

Later, when CineList fetches movies from a backend API, we will implement proper loading and error states.

## 8. Common Mistakes

| Mistake | Correct approach |
|---|---|
| Using `if-else` directly inside JSX | Use ternary, `&&`, or calculate a variable before return |
| Forgetting the false branch of a ternary | Provide both expressions |
| Using `movies.length &&` without checking zero | Use `movies.length > 0 &&` |
| Checking the original array instead of filtered results | Check `filteredMovies.length` for search results |
| Returning multiple sibling JSX elements without a wrapper | Use a parent element or Fragment |

## 9. Interview Questions

1. What is Conditional Rendering in React?
2. How can we conditionally render components?
3. What is the ternary operator?
4. How does the logical AND (`&&`) operator work in JSX?
5. What is the difference between ternary and logical AND?
6. Can we use normal `if-else` inside JSX?
7. Why can `array.length &&` sometimes display zero?
8. How would you display a No Results message?
9. What are loading, success, empty, and error states?
10. Why is Conditional Rendering important in real applications?

## 10. CineList Practical Implementation

Concepts covered:

- Conditional Rendering.
- `if-else` statements.
- Ternary operator.
- Logical AND (`&&`).
- Dynamic UI based on conditions.
- Empty search-result handling.
- Loading and error state concepts.

---

**Status:** Concept documented

**Project:** CineList

**Category:** Frontend – React Fundamentals