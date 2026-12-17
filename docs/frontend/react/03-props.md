# 03 – Props in React

## 1. What are Props?

Props stands for Properties.

Props are used to pass data from a Parent Component to a Child Component in React.

They allow components to receive dynamic data instead of using hardcoded values.

### Example

```jsx
function Welcome(props) {
    return (
        <h1>Hello {props.name}</h1>
    );
}
```

Here, `props.name` receives data from the parent component.

## 2. Why Do We Use Props?

Props provide several benefits:

1. Data sharing – Pass data from parent to child.
2. Reusability – Use one component with different data.
3. Dynamic UI – Display different content based on received values.
4. Maintainability – Avoid hardcoding repeated content.
5. Component communication – Establish a clear parent-to-child data flow.

## 3. How Props Work

Consider two components:

- Parent Component: Home
- Child Component: MovieCard

The parent passes movie information to the child through attributes.

### Parent Component – Home.jsx

```jsx
function Home() {
    return (
        <MovieCard
            title="Interstellar"
            year={2014}
            rating={8.7}
        />
    );
}
```

### Child Component – MovieCard.jsx

```jsx
function MovieCard(props) {
    return (
        <div>
            <h3>{props.title}</h3>
            <p>{props.year}</p>
            <p>{props.rating}</p>
        </div>
    );
}
```

### Output

```text
Interstellar
2014
8.7
```

## 4. Understanding the Props Object

When a parent component passes multiple properties, the child component receives them through the `props` object.

Example:

```jsx
<MovieCard
    title="Inception"
    year={2010}
    rating={8.8}
/>
```

Conceptually, the child receives an object like this:

```javascript
{
    title: "Inception",
    year: 2010,
    rating: 8.8
}
```

Therefore:

- `props.title` returns `"Inception"`.
- `props.year` returns `2010`.
- `props.rating` returns `8.8`.

**Important:** Props are passed as an object to the component. The child accesses individual properties using their names.

## 5. Props in CineList

In our CineList project, the Home component stores movie data and passes it to MovieCard.

### Home.jsx

```jsx
<MovieCard
    title="Interstellar"
    year={2014}
    rating={8.7}
/>

<MovieCard
    title="Inception"
    year={2010}
    rating={8.8}
/>

<MovieCard
    title="The Dark Knight"
    year={2008}
    rating={9.0}
/>
```

### MovieCard.jsx

```jsx
function MovieCard(props) {
    return (
        <div className="movie-card">
            <div className="movie-info">
                <h3>{props.title}</h3>
                <p>{props.year}</p>
                <p>⭐ {props.rating}</p>
            </div>
        </div>
    );
}
```

### Result

The same MovieCard component displays different movie information.

| Movie | Year | Rating |
|---|---:|---:|
| Interstellar | 2014 | 8.7 |
| Inception | 2010 | 8.8 |
| The Dark Knight | 2008 | 9.0 |

## 6. Props Are Read-Only

Props should be treated as read-only values.

A child component should not directly modify its received props.

Incorrect:

```jsx
function MovieCard(props) {
    props.title = "New Movie";

    return <h3>{props.title}</h3>;
}
```

Correct:

```jsx
function MovieCard(props) {
    return <h3>{props.title}</h3>;
}
```

If data needs to change, the parent should manage the data or use an appropriate state-management approach.

## 7. Props vs State

Props and State are both used to manage data in React, but they serve different purposes.

| Props | State |
|---|---|
| Passed from parent to child | Managed inside a component |
| Read-only for the receiving component | Updated using a setter or state-management mechanism |
| Used to configure child components | Used to manage changing component data |
| Parent controls the passed value | Component manages its own state |

Example:

```jsx
function Welcome(props) {
    return <h1>Hello {props.name}</h1>;
}
```

Here, `name` is a prop.

```jsx
const [count, setCount] = useState(0);
```

Here, `count` is state.

## 8. Props Destructuring

Instead of writing `props.title`, `props.year`, and `props.rating`, we can destructure the props object.

Example:

```jsx
function MovieCard({ title, year, rating }) {
    return (
        <div>
            <h3>{title}</h3>
            <p>{year}</p>
            <p>{rating}</p>
        </div>
    );
}
```

This is called object destructuring.

Both approaches are valid:

```jsx
function MovieCard(props) {
    return <h3>{props.title}</h3>;
}
```

```jsx
function MovieCard({ title }) {
    return <h3>{title}</h3>;
}
```

Destructuring is often preferred when a component receives multiple props because it makes the code shorter and easier to read.

## 9. Common Mistakes

| Mistake | Correct approach |
|---|---|
| Forgetting to pass a required prop | Pass it from the parent |
| Using an incorrect property name | Match the property name |
| Trying to modify props directly | Treat props as read-only |
| Forgetting `{}` around JavaScript values in JSX | Use expressions inside curly braces |
| Hardcoding repeated data | Pass dynamic values through props |

## 10. Interview Questions

1. What are Props in React?
2. Why do we use Props?
3. How does data flow between parent and child components?
4. Are Props mutable or read-only?
5. Can a child component directly modify its Props?
6. What is the difference between Props and State?
7. What is Props destructuring?
8. Can a component receive multiple Props?
9. Why are Props important for component reusability?
10. What happens if a component receives a different Prop value?

## 11. CineList Practical Implementation

Concepts implemented:

- Passed movie title through Props.
- Passed release year through Props.
- Passed movie rating through Props.
- Received Props inside MovieCard.
- Displayed dynamic movie information.
- Reused one MovieCard component with different data.

---

**Status:** Completed

**Project:** CineList

**Category:** Frontend – React Fundamentals