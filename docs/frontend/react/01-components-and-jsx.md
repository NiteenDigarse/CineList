# 01 – React Components and JSX

## 1. What is React?

React is a JavaScript library used to build user interfaces (UI).

It allows developers to divide a large user interface into small, reusable pieces called Components.

In CineList, examples of components are:

- Navbar
- Home
- MovieCard

## 2. What is a Component?

A Component is an independent and reusable piece of UI.

In React, we commonly create components using JavaScript functions.

### Example

```jsx
function Welcome() {
    return (
        <h1>Welcome to CineList</h1>
    );
}

export default Welcome;
```

### Explanation

- `function Welcome()` – Defines a React function component.
- `return` – Returns the UI that the component should render.
- `<h1>` – JSX markup.
- `export default Welcome` – Makes the component available for import in another file.

**Important:** React component names should start with an uppercase letter.

## 3. Why do we use Components?

Components provide several benefits:

1. Reusability – Write once and use multiple times.
2. Maintainability – Smaller components are easier to modify.
3. Separation of concerns – Different UI sections can be managed independently.
4. Readability – Code becomes easier to understand.
5. Scalability – Large applications can be divided into manageable parts.

### CineList Example

```text
src/
├── components/
│   ├── Navbar.jsx
│   └── MovieCard.jsx
│
├── pages/
│   └── Home.jsx
│
├── App.jsx
└── main.jsx
```

Each file represents a different responsibility.

## 4. What is JSX?

JSX stands for JavaScript XML.

JSX is a syntax extension for JavaScript that allows us to describe UI using HTML-like markup.

JSX is not actual HTML. Build tools such as Vite transform JSX into JavaScript that the browser can execute.

### Example

```jsx
function Welcome() {
    const name = "Niteen";

    return (
        <h1>Hello {name}</h1>
    );
}
```

Output:

```text
Hello Niteen
```

Here:

- `const name` – JavaScript variable.
- `<h1>` – JSX markup.
- `{name}` – Embeds a JavaScript expression inside JSX.

## 5. JavaScript and JSX in a Component

A React function component commonly has two parts:

### Part 1: JavaScript Logic

Written before the return statement.

```jsx
function Home() {
    const movieName = "Interstellar";
    const releaseYear = 2014;

    return (
        <h1>{movieName}</h1>
    );
}
```

### Part 2: JSX UI

Written inside the return statement.

```jsx
return (
    <div>
        <h1>{movieName}</h1>
        <p>{releaseYear}</p>
    </div>
);
```

JavaScript expressions can also be used inside JSX through curly braces `{}`.

**Important:** JavaScript is not restricted to the code before `return`. Expressions can also be embedded inside JSX using `{}`.

## 6. JSX Rules

### Rule 1: One Parent Element

A component must return one enclosing JSX element.

Incorrect:

```jsx
return (
    <h1>Hello</h1>
    <p>Welcome</p>
);
```

Correct:

```jsx
return (
    <div>
        <h1>Hello</h1>
        <p>Welcome</p>
    </div>
);
```

### Rule 2: React Fragment

If we don't want an additional HTML element, we can use a Fragment.

```jsx
return (
    <>
        <h1>Hello</h1>
        <p>Welcome</p>
    </>
);
```

### Rule 3: Use className Instead of class

HTML:

```html
<div class="container"></div>
```

JSX:

```jsx
<div className="container"></div>
```

### Rule 4: Close Every Element

Correct:

```jsx
<img src="poster.jpg" alt="Movie poster" />
```

JSX requires elements to be properly closed.

## 7. Import and Export Components

React applications are divided into multiple files.

To use one component inside another, we export and import it.

### Export

In `Navbar.jsx`:

```jsx
function Navbar() {
    return <h1>CineList</h1>;
}

export default Navbar;
```

### Import

In `App.jsx`:

```jsx
import Navbar from "./components/Navbar.jsx";

function App() {
    return (
        <Navbar />
    );
}

export default App;
```

### Important

- `export default` – Exports the component.
- `import` – Imports the component.
- `<Navbar />` – Renders the component.

## 8. CineList Rendering Flow

Our application follows this rendering structure:

```text
index.html
    |
    v
main.jsx
    |
    v
App.jsx
    |
    v
Navbar.jsx
    |
    v
Home.jsx
    |
    v
MovieCard.jsx
```

More precisely, `App.jsx` renders both Navbar and Home, while Home renders MovieCard components.

### main.jsx

```jsx
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
    <App />
);
```

`main.jsx` initializes React and mounts the App component inside the HTML root element.

## 9. Common Mistakes

| Mistake | Correct approach |
|---|---|
| Component name starts lowercase | Use uppercase |
| Using `class` in JSX | Use `className` |
| Returning multiple sibling elements without a wrapper | Use a parent or Fragment |
| Forgetting to export a component | Export it before importing |
| Incorrect import path | Verify relative file location |
| Not closing JSX elements | Close every element |

## 10. Interview Questions

1. What is React?
2. What is a React Component?
3. Why do we use reusable components?
4. What is JSX?
5. Is JSX the same as HTML?
6. Why do we use `className` instead of `class`?
7. What is the purpose of a React Fragment?
8. What is the difference between import and export?
9. What is the purpose of `main.jsx`?
10. Why should React component names start with an uppercase letter?

## 11. CineList Practical Implementation

Concepts implemented in our project:

- Created Navbar component.
- Created Home component.
- Created MovieCard component.
- Imported components into App.jsx and Home.jsx.
- Used JSX to define the user interface.
- Used React Fragments where appropriate.
- Separated components into different files.

---

**Status:** Completed

**Project:** CineList

**Category:** Frontend – React Fundamentals