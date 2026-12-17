# 04 – useState Hook in React

## 1. What is State in React?

State is data managed by a React component that can change over time.

When state changes, React schedules a re-render so the UI can display the updated value.

Examples of state in web applications:

- Search input value
- Login status
- Selected movie
- Watchlist data
- Counter value
- Form input values

## 2. Why Do We Need State?

Consider a normal JavaScript variable:

```javascript
let count = 0;

function increaseCount() {
    count = count + 1;
}
```

The variable value changes, but changing a normal variable does not tell React to update the UI.

React needs a way to track changing data and update the interface.

For this purpose, React provides the `useState` Hook.

## 3. What is useState?

`useState` is a React Hook that allows a function component to declare and manage state.

### Syntax

```jsx
const [state, setState] = useState(initialValue);
```

Explanation:

- `useState` – React Hook used to declare state.
- `state` – Current state value.
- `setState` – Function used to request a state update.
- `initialValue` – Initial value of the state.

## 4. Importing useState

Before using the Hook, import it from React.

```jsx
import { useState } from "react";
```

## 5. Basic Example: Counter

```jsx
import { useState } from "react";

function Counter() {
    const [count, setCount] = useState(0);

    function increaseCount() {
        setCount(count + 1);
    }

    return (
        <div>
            <h1>Counter: {count}</h1>

            <button onClick={increaseCount}>
                Increase
            </button>
        </div>
    );
}

export default Counter;
```

### Working Explanation

Initially:

```text
count = 0
```

When the user clicks the button:

```javascript
setCount(count + 1);
```

React receives the state update and schedules a re-render.

The updated value appears in the UI.

Example:

```text
Initial value: 0
First click:   1
Second click:  2
Third click:   3
```

## 6. How State Updates Work

The state setter function requests an update.

Conceptual flow:

```text
User Interaction
       |
       v
Event Handler
       |
       v
State Setter
       |
       v
React schedules update
       |
       v
Component Re-render
       |
       v
Updated UI
```

Important:

- Do not directly modify the state variable.
- Use its setter function to request updates.
- React may batch multiple state updates.
- State updates are not guaranteed to change the variable immediately inside the currently executing code.

## 7. State and Normal Variables

| Normal Variable | React State |
|---|---|
| Stores a value | Stores a value |
| Can be reassigned | Updated using a setter |
| Does not trigger React re-render | State update can trigger re-render |
| Useful for ordinary local calculations | Useful for data that affects the UI |

## 8. Different Types of State

React state can hold different JavaScript data types.

### String

```jsx
const [name, setName] = useState("");
```

### Number

```jsx
const [count, setCount] = useState(0);
```

### Boolean

```jsx
const [isLoggedIn, setIsLoggedIn] = useState(false);
```

### Array

```jsx
const [movies, setMovies] = useState([]);
```

### Object

```jsx
const [user, setUser] = useState({
    name: "",
    email: ""
});
```

## 9. useState in CineList

In CineList, we use `useState` to store the current movie search text.

### Home.jsx

```jsx
import { useState } from "react";

function Home() {
    const [search, setSearch] = useState("");

    return (
        <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search movies..."
        />
    );
}

export default Home;
```

Explanation:

- `search` stores the current input value.
- `setSearch` updates the search state.
- Initial state is an empty string.
- The input displays the current state using `value={search}`.

When the user types, the state is updated.

## 10. Important Rules of Hooks

1. Call Hooks at the top level of a React function component or custom Hook.
2. Do not call Hooks inside loops, conditions, or nested functions.
3. Call Hooks in the same order on every render.
4. Do not call Hooks from ordinary JavaScript functions that are not React components or custom Hooks.

Correct:

```jsx
function Home() {
    const [search, setSearch] = useState("");

    return <h1>{search}</h1>;
}
```

Incorrect:

```jsx
function Home() {
    if (true) {
        const [search, setSearch] = useState("");
    }

    return <h1>Home</h1>;
}
```

## 11. Common Mistakes

| Mistake | Correct approach |
|---|---|
| Updating state directly | Use the setter function |
| Forgetting to import useState | Import it from React |
| Calling Hooks inside conditions | Call Hooks at component top level |
| Expecting immediate state changes | Understand React's update and render cycle |
| Using normal variables for changing UI data | Use state when the UI depends on that data |

## 12. Interview Questions

1. What is State in React?
2. What is the useState Hook?
3. Why do we use useState?
4. What does useState return?
5. What is the purpose of the state setter function?
6. Why does changing a normal variable not trigger a React re-render?
7. What happens when state changes?
8. Can useState store arrays and objects?
9. What are the Rules of Hooks?
10. Why should we not modify state directly?

## 13. CineList Practical Implementation

Concepts implemented:

- Imported useState from React.
- Created search state.
- Initialized search with an empty string.
- Updated state using setSearch.
- Used state to control the search input.
- Connected state with movie filtering.

---

**Status:** Completed

**Project:** CineList

**Category:** Frontend – React Fundamentals