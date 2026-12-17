# 11. Discover Movies and Reusable Components

## 1. Overview

Implemented the basic Discover Movies feature in CineList using React.

## 2. Concepts Learned

- Controlled inputs using useState.
- Form submission using onSubmit.
- preventDefault() to prevent page reload.
- Updating array state using setMovies().
- Searching movies using filter().
- Dynamic rendering using map().
- Conditional rendering using ternary operators.
- React keys for list elements.
- Reusable components.
- Passing data using Props.
- React component re-rendering.

## 3. Movie Data Structure

Each movie is represented as an object:

```javascript
{
    id: 1,
    title: "Interstellar",
    year: 2014,
    rating: 8.7
}
```

Multiple movie objects are stored inside an array.

## 4. Search Implementation

The filter() method searches movie titles:

```javascript
const filteredMovies = sampleMovies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
);

setMovies(filteredMovies);
```

## 5. Dynamic Rendering

The map() method converts movie objects into JSX elements:

```jsx
{movies.map((movie) => {
    return (
        <MovieCard
            key={movie.id}
            title={movie.title}
            year={movie.year}
            rating={movie.rating}
        />
    );
})}
```

## 6. Component Architecture

- Discover.jsx: Parent component responsible for search and movie state.
- MovieCard.jsx: Child component responsible for displaying movie information.
- Props: Used to transfer movie data from parent to child.

## 7. Conditional Rendering

```jsx
{movies.length === 0 ? (
    <p>No movies found.</p>
) : null}
```

Displays a message when the movie array is empty.

Note: Initial empty state and no-results state currently share the same message. This will be improved later.

## 8. CSS Implementation

Movie cards use:

- CSS Grid
- Flexibility through fractional units
- object-fit: cover
- Border radius
- Hover transitions
- Responsive media queries

## 9. Current Status

Completed:
- Basic Discover search UI.
- Sample movie filtering.
- Dynamic movie rendering.
- MovieCard integration.
- Props-based data transfer.
- Responsive movie grid.

Pending:
- Movie poster integration.
- Loading and error states.
- Backend API integration.
- TMDB integration.

## 10. Important Learning

Discover.jsx manages movie data, while MovieCard.jsx displays that data.

This separation makes React components reusable and easier to maintain.