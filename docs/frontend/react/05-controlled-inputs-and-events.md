# 05 – Controlled Inputs and Events in React

## 1. What are Events in React?

Events are actions or interactions performed by users in a web application.

Examples:

- Clicking a button
- Typing in an input field
- Submitting a form
- Moving the mouse over an element
- Changing a checkbox

React provides event handlers to respond to these interactions.

## 2. React Event Handling

React allows us to handle user interactions through event handler props.

Example:

```jsx
function App() {
    function handleClick() {
        console.log("Button clicked");
    }

    return (
        <button onClick={handleClick}>
            Click Me
        </button>
    );
}
```

Explanation:

- `onClick` – React event handler for click events.
- `handleClick` – Function that runs when the button is clicked.
- `{handleClick}` – Passes the function reference.

### Important: Function Reference vs Function Call

Correct:

```jsx
<button onClick={handleClick}>
    Click
</button>
```

Incorrect for this use case:

```jsx
<button onClick={handleClick()}>
    Click
</button>
```

Difference:

- `onClick={handleClick}` – Passes the function to execute when the event occurs.
- `onClick={handleClick()}` – Calls the function immediately during rendering.

## 3. What is a Controlled Input?

A Controlled Input is a form input whose displayed value is controlled by React state.

React state becomes the source of truth for the input's value.

### Example

```jsx
import { useState } from "react";

function SearchBox() {
    const [search, setSearch] = useState("");

    return (
        <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
        />
    );
}
```

Explanation:

- `value={search}` – Displays the current React state in the input.
- `onChange` – Runs when the input value changes.
- `e.target.value` – Reads the current value from the input element.
- `setSearch()` – Updates React state.

## 4. Understanding the Event Object

React event handlers receive an event object.

Example:

```jsx
function handleChange(e) {
    console.log(e.target.value);
}
```

Here:

- `e` – Event object.
- `e.target` – Element that triggered the event.
- `e.target.value` – Current value of that element.

## 5. What is onChange?

`onChange` is a React event handler used to respond to changes in form controls.

Example:

```jsx
<input
    type="text"
    onChange={(e) => console.log(e.target.value)}
/>
```

When the user enters or changes text, the handler receives the event and can read the updated value.

## 6. Controlled Input Data Flow

```text
User Types Text
       |
       v
onChange Event
       |
       v
Read e.target.value
       |
       v
Call setSearch()
       |
       v
React State Updates
       |
       v
Component Re-renders
       |
       v
Input Displays Updated Value
```

The React state controls what value appears in the input.

## 7. Controlled Input vs Uncontrolled Input

| Controlled Input | Uncontrolled Input |
|---|---|
| Value managed by React state | Value managed by the DOM |
| Uses `value` with a state setter in `onChange` | Commonly uses `defaultValue` or a ref |
| State provides the current value | DOM holds the current value |
| Useful when input changes must affect React UI | Useful for simpler DOM-managed form cases |

## 8. Form Submission

HTML forms can be handled using React's `onSubmit` event.

Example:

```jsx
function SearchForm() {
    function handleSubmit(e) {
        e.preventDefault();

        console.log("Form submitted");
    }

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" />

            <button type="submit">
                Search
            </button>
        </form>
    );
}
```

### What is preventDefault()?

Browsers have default actions for certain events.

For a form submission, the browser normally performs its default form submission behavior, which can cause a page navigation or reload.

`e.preventDefault()` prevents that default behavior.

In React applications, this is commonly used when handling submissions through JavaScript.

## 9. Controlled Inputs in CineList

We use a controlled input for the movie search feature.

### Home.jsx

```jsx
const [search, setSearch] = useState("");

<input
    className="search-input"
    type="text"
    placeholder="Search for movies..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>
```

### Working Explanation

1. Initially, `search` contains an empty string.
2. The input displays that value.
3. The user types a movie title.
4. `onChange` is triggered.
5. `e.target.value` reads the typed text.
6. `setSearch()` updates the state.
7. React re-renders the component.
8. The input displays the updated state.

This makes the input a Controlled Input.

## 10. Common Mistakes

| Mistake | Correct approach |
|---|---|
| Forgetting to pass an event handler | Use `onChange` or another relevant handler |
| Calling a handler during render | Pass its function reference |
| Forgetting `value` in a controlled input | Bind the input to state |
| Forgetting the state setter | Update state in the event handler |
| Using `e.target` incorrectly | Read the correct element property |
| Allowing a form to reload the page unintentionally | Use `preventDefault()` when handling submission in JavaScript |

## 11. Interview Questions

1. What are Events in React?
2. How does React handle user events?
3. What is a Controlled Input?
4. What is the difference between Controlled and Uncontrolled Inputs?
5. What is the purpose of `onChange`?
6. What does `e.target.value` return?
7. Why do we use `value` in a Controlled Input?
8. Why should we use a state setter when an input value changes?
9. What is the difference between `onClick={handleClick}` and `onClick={handleClick()}`?
10. What is the purpose of `e.preventDefault()`?

## 12. CineList Practical Implementation

Concepts implemented:

- React event handling.
- `onChange` event.
- Controlled Search Input.
- Reading input through `e.target.value`.
- Updating state using `setSearch`.
- Connecting user input with movie filtering.

---

**Status:** Completed

**Project:** CineList

**Category:** Frontend – React Fundamentals