# 02 – Component Composition and Reusability

## 1. What is Component Composition?

Component Composition means building a larger user interface by combining smaller React components.

Instead of writing an entire application inside one component, we divide it into smaller components and combine them.

### Example

A movie application may contain:

- Navbar
- Home
- MovieCard
- Footer

Each component handles a particular part of the UI.

## 2. Why Do We Use Component Composition?

Component Composition provides several benefits:

1. Reusability – Existing components can be used in multiple places.
2. Maintainability – Each component has a focused responsibility.
3. Readability – Application structure becomes easier to understand.
4. Scalability – New features can be added without making one component unnecessarily large.
5. Separation of concerns – Different UI responsibilities stay separated.

## 3. Parent and Child Components

When one component renders another component, they form a parent-child relationship.

Example:

```jsx
function MovieCard() {
    return (
        <div>
            <h2>Interstellar</h2>
        </div>
    );
}

function Home() {
    return (
        <main>
            <MovieCard />
        </main>
    );
}
```

Here:

- `Home` is the Parent Component.
- `MovieCard` is the Child Component.

The parent renders the child using JSX component syntax.

## 4. Component Reusability

A component can be rendered multiple times.

Example:

```jsx
function MovieCard() {
    return (
        <div className="movie-card">
            <h3>Interstellar</h3>
        </div>
    );
}

function Home() {
    return (
        <main>
            <MovieCard />
            <MovieCard />
            <MovieCard />
        </main>
    );
}
```

The same component is rendered three times.

However, all three cards currently display identical hardcoded content.

To display different data, we use Props.

## 5. Component Composition in CineList

Our CineList project uses the following component structure:

```text
App
│
├── Navbar
│
└── Home
    │
    └── Popular Movies
        │
        ├── MovieCard
        ├── MovieCard
        └── MovieCard
```

Explanation:

- `App` combines the main application components.
- `Navbar` displays the navigation interface.
- `Home` manages the Home Page.
- `MovieCard` displays individual movie information.

## 6. Importing Components

Components can be maintained in separate files and imported wherever required.

### MovieCard.jsx

```jsx
function MovieCard() {
    return (
        <div className="movie-card">
            <h3>Interstellar</h3>
        </div>
    );
}

export default MovieCard;
```

### Home.jsx

```jsx
import MovieCard from "../components/MovieCard.jsx";

function Home() {
    return (
        <main>
            <MovieCard />
        </main>
    );
}

export default Home;
```

The import path depends on the relative location of the files.

## 7. Difference Between Component Composition and Reusability

| Component Composition | Component Reusability |
|---|---|
| Combines components to build a UI | Uses the same component multiple times |
| Focuses on application structure | Focuses on avoiding duplicated UI code |
| Example: App combines Navbar and Home | Example: Home renders MovieCard multiple times |

Both concepts work together in React applications.

## 8. Best Practices

1. Keep components focused on a clear responsibility.
2. Avoid putting the entire application inside one component.
3. Extract repeated UI into reusable components.
4. Keep component names descriptive.
5. Organize components into meaningful folders.
6. Pass different data through Props instead of hardcoding repeated content.

## 9. Common Mistakes

| Mistake | Better approach |
|---|---|
| Repeating the same JSX many times | Create a reusable component |
| Putting all UI into App.jsx | Divide UI into components |
| Forgetting to import a component | Add the correct import |
| Incorrect relative import path | Verify folder locations |
| Creating components for every tiny element unnecessarily | Extract components when reuse or clarity benefits justify it |

## 10. Interview Questions

1. What is Component Composition in React?
2. What is a Parent Component?
3. What is a Child Component?
4. How can one component render another component?
5. What is component reusability?
6. Why should we avoid writing the entire application in one component?
7. What is the difference between Component Composition and Reusability?
8. How does component composition improve maintainability?

## 11. CineList Practical Implementation

Concepts implemented:

- App renders Navbar and Home.
- Home renders MovieCard.
- MovieCard is reused multiple times.
- Components are maintained in separate files.
- Component imports and exports are used to connect the application.

---

**Status:** Completed

**Project:** CineList

**Category:** Frontend – React Fundamentals