# 08 – Array Filtering and Search Logic

## 1. What is filter() in JavaScript?

`filter()` is a JavaScript array method used to create a new array containing only those elements that satisfy a given condition.

In simple words:

**filter() selects matching elements from an array.**

### Example

```javascript
const numbers = [10, 15, 20, 25, 30];

const result = numbers.filter((number) => number > 20);

console.log(result);
```

Output:

```text
[25, 30]
```

Explanation:

- `filter()` checks every element.
- `number > 20` is the condition.
- If the condition is `true`, the element is included.
- If the condition is `false`, the element is excluded.

## 2. How Does filter() Work?

Consider:

```javascript
const numbers = [10, 15, 20, 25];
```

We execute:

```javascript
const result = numbers.filter((number) => number > 15);
```

Dry run:

| Iteration | number | Condition | Included? |
|---|---:|---|---|
| 1 | 10 | 10 > 15 | No |
| 2 | 15 | 15 > 15 | No |
| 3 | 20 | 20 > 15 | Yes |
| 4 | 25 | 25 > 15 | Yes |

Result:

```javascript
[20, 25]
```

## 3. filter() with an Array of Objects

In real applications, we usually filter structured data.

Example:

```javascript
const movies = [
    { id: 1, title: "Interstellar", year: 2014 },
    { id: 2, title: "Inception", year: 2010 },
    { id: 3, title: "Avatar", year: 2009 }
];
```

Suppose we want movies released after 2010.

```javascript
const result = movies.filter((movie) => movie.year > 2010);
```

Result:

```javascript
[
    { id: 1, title: "Interstellar", year: 2014 }
]
```

Here:

- `movie` represents the current object.
- `movie.year` accesses its year property.
- The condition decides whether that movie should be included.

## 4. What is Search Logic?

Search Logic means finding relevant records based on text entered by the user.

For example, in CineList:

- User enters `Interstellar`.
- Application checks movie titles.
- Matching movies are displayed.

We can implement this using `filter()` and `includes()`.

## 5. Understanding includes()

`includes()` checks whether a string contains another string.

Example:

```javascript
const title = "Interstellar";

console.log(title.includes("star"));
```

Output:

```text
true
```

Another example:

```javascript
console.log(title.includes("Avatar"));
```

Output:

```text
false
```

It returns a Boolean value:

- `true` – Matching text exists.
- `false` – Matching text does not exist.

## 6. What is toLowerCase()?

`toLowerCase()` converts a string into lowercase letters.

Example:

```javascript
const title = "INTERSTELLAR";

console.log(title.toLowerCase());
```

Output:

```text
interstellar
```

Why do we use it in search?

Without case normalization:

```javascript
"Interstellar".includes("inter")
```

Returns:

```text
true
```

But:

```javascript
"Interstellar".includes("INTER")
```

Returns:

```text
false
```

Searches should generally be case-insensitive.

We can convert both strings to lowercase before comparing them.

## 7. Complete Search Logic

```javascript
const movies = [
    { id: 1, title: "Interstellar", year: 2014 },
    { id: 2, title: "Inception", year: 2010 },
    { id: 3, title: "The Dark Knight", year: 2008 }
];

const search = "inter";

const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
);

console.log(filteredMovies);
```

Output:

```javascript
[
    { id: 1, title: "Interstellar", year: 2014 }
]
```

### Understanding the Expression

```javascript
movie.title.toLowerCase().includes(search.toLowerCase())
```

Step by step:

1. `movie.title` – Get the current movie title.
2. `.toLowerCase()` – Convert the title to lowercase.
3. `search.toLowerCase()` – Convert the search text to lowercase.
4. `.includes()` – Check whether the title contains the search text.
5. `filter()` – Keep only movies for which the condition is true.

## 8. Search Logic in CineList

Our project uses React state to store the user's search text.

### Step 1: Create Search State

```jsx
const [search, setSearch] = useState("");
```

### Step 2: Read User Input

```jsx
<input
    type="text"
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>
```

### Step 3: Filter Movies

```javascript
const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(search.toLowerCase())
);
```

### Step 4: Render Matching Movies

```jsx
{filteredMovies.map((movie) => (
    <MovieCard
        key={movie.id}
        title={movie.title}
        year={movie.year}
        rating={movie.rating}
    />
))}
```

### Complete Data Flow

```text
User Enters Search Text
          |
          v
React State Updates
          |
          v
filter() Checks Movie Titles
          |
          v
Matching Movies Returned
          |
          v
map() Creates Movie Cards
          |
          v
React Displays Results
```

## 9. filter() vs map()

| filter() | map() |
|---|---|
| Selects matching elements | Transforms every element |
| Uses a condition | Uses a transformation |
| Returns an array of selected elements | Returns an array of transformed values |
| Useful for search and filtering | Useful for dynamic rendering |

Example:

```javascript
const numbers = [1, 2, 3, 4];

const filtered = numbers.filter((number) => number > 2);

const doubled = numbers.map((number) => number * 2);

console.log(filtered); // [3, 4]
console.log(doubled);  // [2, 4, 6, 8]
```

## 10. Important: filter() Does Not Modify the Original Array

```javascript
const numbers = [10, 20, 30];

const result = numbers.filter((number) => number > 15);

console.log(numbers); // [10, 20, 30]
console.log(result);  // [20, 30]
```

`filter()` returns a new array. It does not remove elements from the original array.

## 11. Common Mistakes

| Mistake | Correct approach |
|---|---|
| Using `=` instead of a comparison condition | Use the appropriate comparison operator |
| Forgetting to return a condition in a block callback | Write `return` |
| Ignoring uppercase/lowercase differences | Normalize both strings |
| Filtering the wrong property | Check the object structure |
| Expecting `filter()` to modify the original array | Store its returned array |
| Confusing `filter()` with `map()` | filter selects; map transforms |

## 12. Interview Questions

1. What is `filter()` in JavaScript?
2. What does `filter()` return?
3. Does `filter()` modify the original array?
4. What is the difference between `filter()` and `map()`?
5. What does `includes()` do?
6. What does `toLowerCase()` do?
7. How can you implement case-insensitive search?
8. How can you filter an Array of Objects?
9. How does React state connect with search functionality?
10. How can you render the filtered results using React?

## 13. CineList Practical Implementation

Concepts implemented:

- JavaScript `filter()`.
- Conditional selection of array elements.
- Searching through object properties.
- `includes()` and `toLowerCase()`.
- Case-insensitive search.
- React state integration.
- Rendering filtered results using `map()`.

---

**Status:** Completed

**Project:** CineList

**Category:** Frontend – JavaScript Array Methods and Search