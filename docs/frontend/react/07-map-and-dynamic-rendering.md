# 07 – map() and Dynamic Rendering in React

## 1. What is Dynamic Rendering?

Dynamic Rendering means generating UI based on data instead of manually writing every UI element.

For example, suppose we have 100 movies.

Without dynamic rendering, we would need to write 100 MovieCard components manually.

Instead, React allows us to generate UI from an array of data.

This makes applications easier to maintain and scale.

## 2. What is map() in JavaScript?

`map()` is an array method that creates a new array by applying a function to every element of the original array.

### Syntax

```javascript
const newArray = array.map((item) => {
    return modifiedItem;
});
```

- `array` – Original array.
- `item` – Current element being processed.
- `map()` – Executes the callback for every element.
- `newArray` – New array containing the returned values.

### Example

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((number) => {
    return number * 2;
});

console.log(doubled);
```

Output:

```text
[2, 4, 6]
```

## 3. How Does map() Work?

Consider this array:

```javascript
const movies = ["Interstellar", "Inception", "Avatar"];
```

When we use:

```javascript
const result = movies.map((movie) => {
    return movie;
});
```

JavaScript processes each element:

| Iteration | Current movie | Returned value |
|---|---|---|
| 1 | Interstellar | Interstellar |
| 2 | Inception | Inception |
| 3 | Avatar | Avatar |

The resulting array contains all three returned values.

Important: `map()` does not automatically modify the original array. It returns a new array.

## 4. Dynamic Rendering in React

React allows us to use JavaScript expressions inside JSX through curly braces `{}`.

Example:

```jsx
function App() {
    const movies = ["Interstellar", "Inception", "Avatar"];

    return (
        <div>
            {movies.map((movie) => (
                <h2>{movie}</h2>
            ))}
        </div>
    );
}
```

React renders:

- Interstellar
- Inception
- Avatar

The important part is:

```jsx
{movies.map((movie) => (
    <h2>{movie}</h2>
))}
```

Explanation:

1. `movies.map()` processes every movie.
2. `movie` represents the current array element.
3. `<h2>{movie}</h2>` creates JSX for that movie.
4. React renders the resulting elements.

## 5. Rendering Components Dynamically

We can also generate reusable components using `map()`.

Example:

```jsx
function MovieCard(props) {
    return (
        <div>
            <h2>{props.title}</h2>
            <p>{props.year}</p>
        </div>
    );
}
```

Parent component:

```jsx
function Home() {
    const movies = [
        { id: 1, title: "Interstellar", year: 2014 },
        { id: 2, title: "Inception", year: 2010 },
        { id: 3, title: "Avatar", year: 2009 }
    ];

    return (
        <div>
            {movies.map((movie) => (
                <MovieCard
                    key={movie.id}
                    title={movie.title}
                    year={movie.year}
                />
            ))}
        </div>
    );
}
```

Here:

- `movies.map()` loops through the array.
- Every iteration creates a MovieCard.
- `title` and `year` are passed as props.
- `key` helps React identify each rendered item.

## 6. What is the key Prop?

When rendering lists in React, each sibling element should have a stable and unique `key`.

Example:

```jsx
{movies.map((movie) => (
    <MovieCard
        key={movie.id}
        title={movie.title}
        year={movie.year}
    />
))}
```

Why do we need `key`?

React uses keys to identify which list items have been added, removed, or changed.

This helps React update the UI efficiently and correctly.

### Good Key

```jsx
key={movie.id}
```

### Avoid Array Index as Key When Possible

```jsx
key={index}
```

Array indexes can cause problems when items are inserted, deleted, or reordered.

Prefer a stable unique ID from the data.

## 7. map() with an Array of Objects

Real applications usually render structured data.

Example:

```javascript
const movies = [
    { id: 1, title: "Interstellar", rating: 8.7 },
    { id: 2, title: "Inception", rating: 8.8 }
];
```

We can access object properties inside `map()`:

```jsx
{movies.map((movie) => (
    <div key={movie.id}>
        <h3>{movie.title}</h3>
        <p>Rating: {movie.rating}</p>
    </div>
))}
```

Here, `movie.title` and `movie.rating` access properties of the current object.

## 8. map() in CineList

Our CineList project uses `map()` to generate movie cards.

### Home.jsx

```jsx
<div className="movie-list">
    {filteredMovies.map((movie) => (
        <MovieCard
            key={movie.id}
            title={movie.title}
            year={movie.year}
            rating={movie.rating}
        />
    ))}
</div>
```

### Working Explanation

1. `filteredMovies` contains the movies to display.
2. `map()` processes each movie object.
3. Every iteration creates a MovieCard component.
4. Movie details are passed through props.
5. React renders the movie cards on the page.

The number of rendered cards depends on the number of objects in `filteredMovies`.

## 9. map() vs forEach()

| map() | forEach() |
|---|---|
| Returns a new array | Returns `undefined` |
| Used to transform array elements | Used to perform an operation for each element |
| Useful for React list rendering | Not directly suitable for returning a rendered list |

Example:

```javascript
const numbers = [1, 2, 3];

const result = numbers.map((number) => number * 2);

console.log(result); // [2, 4, 6]
```

```javascript
const numbers = [1, 2, 3];

const result = numbers.forEach((number) => number * 2);

console.log(result); // undefined
```

## 10. Common Mistakes

| Mistake | Correct approach |
|---|---|
| Forgetting to return JSX inside a block callback | Use `return` or an implicit-return expression |
| Forgetting the `key` prop | Provide a stable unique key |
| Using an incorrect property name | Check the object structure |
| Using `forEach()` to generate a JSX array | Use `map()` |
| Forgetting curly braces around a JavaScript expression in JSX | Use `{}` |
| Using unstable keys | Prefer unique IDs from data |

## 11. Interview Questions

1. What is `map()` in JavaScript?
2. Does `map()` modify the original array?
3. What does `map()` return?
4. How is `map()` used in React?
5. What is Dynamic Rendering?
6. Why do we use the `key` prop in React lists?
7. Why should keys be unique among sibling elements?
8. Why should we avoid array indexes as keys when possible?
9. What is the difference between `map()` and `forEach()`?
10. How can we render an Array of Objects in React?

## 12. CineList Practical Implementation

Concepts implemented:

- JavaScript `map()`.
- Dynamic JSX generation.
- Rendering reusable components from an array.
- Passing object properties as props.
- Using unique keys.
- Rendering movie cards dynamically.

---

**Status:** Completed

**Project:** CineList

**Category:** Frontend – React Dynamic Rendering