# 05 – Component-Based CSS Styling

## 1. What is Component-Based Styling?

Component-Based Styling is an approach where CSS styles are organized according to the UI components they belong to.

In a React application, we commonly create separate CSS files for individual components or pages.

Example:

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── MovieCard.jsx
│   └── MovieCard.css
│
├── pages/
│   ├── Home.jsx
│   └── Home.css
│
├── App.jsx
└── index.css
```

Each CSS file contains styles related to its corresponding component or page.

## 2. Why Do We Use Separate CSS Files?

Imagine a project with 30 components.

If all CSS is written in one large file, it becomes difficult to:

- Find component-specific styles.
- Understand which styles belong to which component.
- Maintain the design.
- Debug styling issues.
- Modify one component without affecting unrelated components.

Separate CSS files improve organization and maintainability.

## 3. Importing CSS into React Components

React allows us to import CSS files directly into JavaScript or JSX files.

Example:

### Navbar.jsx

```jsx
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <h1>CineList</h1>
        </nav>
    );
}

export default Navbar;
```

### Navbar.css

```css
.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background-color: #141414;
}
```

The import tells the build tool to include this stylesheet in the application.

Important: Standard CSS imported this way is not automatically scoped to that React component. Its selectors can affect matching elements elsewhere in the application.

## 4. What is className in React?

In HTML, we commonly use the `class` attribute.

In JSX, we use `className`.

Example:

```jsx
<div className="movie-card">
    <h2>Interstellar</h2>
</div>
```

CSS:

```css
.movie-card {
    background-color: #1c1c1c;
    padding: 20px;
    border-radius: 10px;
}
```

Why `className`?

JSX uses JavaScript syntax, and React uses `className` as the property for assigning CSS classes.

## 5. CSS Selectors

CSS selectors identify the HTML elements to which styles should apply.

### A. Element Selector

Targets all elements of a particular type.

```css
p {
    color: white;
}
```

### B. Class Selector

Targets elements having a particular class.

```css
.movie-card {
    padding: 20px;
}
```

### C. ID Selector

Targets an element with a particular ID.

```css
#main-heading {
    font-size: 32px;
}
```

### D. Descendant Selector

Targets matching elements inside another element.

```css
.movie-card h3 {
    font-size: 18px;
}
```

This targets `h3` elements inside elements with the `movie-card` class.

## 6. CSS Specificity

When multiple CSS rules target the same element and property, the browser uses the CSS cascade and specificity to determine which declaration wins.

A simplified specificity order is:

1. Inline styles
2. ID selectors
3. Class, attribute, and pseudo-class selectors
4. Element and pseudo-element selectors

Example:

```css
p {
    color: white;
}

.description {
    color: gray;
}

#movie-description {
    color: red;
}
```

For an element matching all three selectors, the ID selector has higher specificity.

Note: The cascade also considers importance, origin, layers, and source order. Specificity is not the only factor.

## 7. Global CSS vs Component CSS

### Global CSS

Global CSS contains styles intended to apply across the application.

Example: `index.css`

```css
* {
    box-sizing: border-box;
}

body {
    margin: 0;
    background-color: #0f0f0f;
    color: white;
    font-family: Arial, sans-serif;
}
```

Common global styles include:

- Base typography
- Default page background
- Box sizing
- Common reset rules

### Component CSS

Component CSS contains styles associated with a particular UI component.

Example: `MovieCard.css`

```css
.movie-card {
    background-color: #1c1c1c;
    border-radius: 10px;
    overflow: hidden;
}

.movie-info {
    padding: 15px;
}
```

This separation makes styling easier to organize.

## 8. CSS Naming Conventions

Meaningful class names make CSS easier to understand.

Good examples:

```css
.movie-card {}
.movie-title {}
.search-input {}
.nav-links {}
.hero-section {}
```

Avoid unclear names:

```css
.box1 {}
.abc {}
.red-text {}
```

Prefer names that describe the component or purpose of the element.

## 9. What is CSS Modules?

CSS Modules are a way to scope CSS class names locally to a particular module.

Example file:

`MovieCard.module.css`

```css
.movieCard {
    background-color: #1c1c1c;
    padding: 15px;
}
```

React component:

```jsx
import styles from "./MovieCard.module.css";

function MovieCard() {
    return (
        <div className={styles.movieCard}>
            Movie Information
        </div>
    );
}
```

Benefits:

- Reduces accidental class-name conflicts.
- Provides locally scoped class names.
- Helps organize styles in larger applications.

CineList currently uses regular CSS files. CSS Modules are an alternative we can consider if the styling system grows.

## 10. Component-Based Styling in CineList

Our current structure separates styles by component and page.

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Navbar.css
│   ├── MovieCard.jsx
│   └── MovieCard.css
│
├── pages/
│   ├── Home.jsx
│   └── Home.css
│
├── App.jsx
└── index.css
```

### Navbar.jsx

```jsx
import "./Navbar.css";
```

Contains styles for the navigation bar.

### MovieCard.jsx

```jsx
import "./MovieCard.css";
```

Contains styles for movie cards and their information.

### Home.jsx

```jsx
import "./Home.css";
```

Contains styles for the Hero Section, Search Form, and Popular Movies section.

### index.css

Contains application-wide styles.

## 11. Best Practices

1. Keep component-related styles organized.
2. Use meaningful CSS class names.
3. Keep global styles separate from component styles.
4. Avoid unnecessary duplicate CSS rules.
5. Avoid overly broad selectors that unintentionally affect other components.
6. Keep responsive styles close to the component they modify.
7. Use CSS Modules or another scoping approach when global class-name conflicts become difficult to manage.

## 12. Common Mistakes

| Mistake | Better approach |
|---|---|
| Putting all styles into one huge file | Organize CSS by component or page |
| Using unclear class names | Use descriptive class names |
| Forgetting to import a CSS file | Import it into the relevant component |
| Assuming regular CSS is component-scoped | Remember standard CSS selectors are global |
| Repeating the same styling everywhere | Reuse appropriate classes or shared styles |
| Confusing `class` and `className` | Use `className` in JSX |

## 13. Interview Questions

1. What is Component-Based Styling?
2. Why do we create separate CSS files in React?
3. How do we import CSS into a React component?
4. What is the difference between `class` and `className`?
5. What is the difference between Global CSS and Component CSS?
6. What is CSS specificity?
7. What is a CSS selector?
8. What are CSS Modules?
9. Does importing a regular CSS file into a React component automatically scope its selectors?
10. How would you organize CSS in a large React application?

## 14. CineList Practical Implementation

Concepts implemented:

- Component-based CSS organization.
- Separate CSS files for components and pages.
- CSS imports in React.
- JSX `className`.
- Global CSS.
- CSS selectors and specificity.
- Meaningful CSS naming conventions.
- Responsive styles within component stylesheets.

---

**Status:** Documented and used in the project

**Project:** CineList

**Category:** Frontend – CSS Architecture and Styling