# 06 – Arrays and Objects in JavaScript

## 1. What is an Array?

An Array is a data structure used to store multiple values in a single variable.

Example:

```javascript
const movies = ["Interstellar", "Inception", "Avatar"];
```

Here:

- `movies` is an array.
- It contains three movie titles.
- Each value has an index.
- Array indexing starts from `0`.

### Accessing Array Elements

```javascript
console.log(movies[0]); // Interstellar
console.log(movies[1]); // Inception
console.log(movies[2]); // Avatar
```

### Array Length

```javascript
console.log(movies.length); // 3
```

The `length` property returns the total number of elements.

## 2. What is an Object?

An Object is a data structure used to store related information in key-value pairs.

Example:

```javascript
const movie = {
    title: "Interstellar",
    year: 2014,
    rating: 8.7
};
```

Here:

| Key | Value |
|---|---|
| title | Interstellar |
| year | 2014 |
| rating | 8.7 |

### Accessing Object Properties

Using dot notation:

```javascript
console.log(movie.title);
console.log(movie.year);
console.log(movie.rating);
```

Using bracket notation:

```javascript
console.log(movie["title"]);
console.log(movie["year"]);
```

Both methods can access object properties.

## 3. Array of Objects

In real applications, we often need to store multiple records, and every record contains multiple properties.

For example, a movie application needs to store multiple movies with their titles, release years, and ratings.

We can use an Array of Objects.

```javascript
const movies = [
    {
        id: 1,
        title: "Interstellar",
        year: 2014,
        rating: 8.7
    },
    {
        id: 2,
        title: "Inception",
        year: 2010,
        rating: 8.8
    },
    {
        id: 3,
        title: "The Dark Knight",
        year: 2008,
        rating: 9.0
    }
];
```

Here:

- `movies` is an array.
- Every array element is an object.
- Each object represents one movie.
- Each movie has its own properties.

## 4. Accessing Data from an Array of Objects

We can access an individual object using its array index.

```javascript
console.log(movies[0]);
```

Output:

```javascript
{
    id: 1,
    title: "Interstellar",
    year: 2014,
    rating: 8.7
}
```

We can access a specific property directly:

```javascript
console.log(movies[0].title);
console.log(movies[1].year);
console.log(movies[2].rating);
```

Output:

```text
Interstellar
2010
9
```

Understand the access pattern:

```javascript
movies[0].title
```

- `movies` – Array
- `[0]` – First element
- `.title` – Title property of that object

## 5. Why Do We Use Arrays of Objects?

Consider a movie application.

We need to store:

- Movie ID
- Movie title
- Release year
- Rating

Instead of creating separate variables for every movie, we can organize all movie records in one array.

Benefits:

1. Related data stays together.
2. Multiple records can be stored.
3. Data can be processed using array methods.
4. Dynamic UI rendering becomes easier.
5. The same structure can represent API response data.

## 6. Important Array Methods

### push()

Adds an element to the end of an array.

```javascript
const numbers = [10, 20];

numbers.push(30);

console.log(numbers);
```

Output:

```text
[10, 20, 30]
```

### pop()

Removes the last element.

```javascript
const numbers = [10, 20, 30];

numbers.pop();

console.log(numbers);
```

Output:

```text
[10, 20]
```

### map()

Creates a new array by transforming each element.

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((number) => number * 2);

console.log(doubled);
```

Output:

```text
[2, 4, 6]
```

### filter()

Creates a new array containing only the elements that satisfy a condition.

```javascript
const numbers = [10, 15, 20, 25];

const result = numbers.filter((number) => number > 15);

console.log(result);
```

Output:

```text
[20, 25]
```

We will study `map()` and `filter()` in more detail in separate documentation files.

## 7. Arrays and Objects in CineList

Our CineList project uses an array of movie objects.

### Home.jsx

```jsx
const movies = [
    { id: 1, title: "Interstellar", year: 2014, rating: 8.7 },
    { id: 2, title: "Inception", year: 2010, rating: 8.8 },
    { id: 3, title: "The Dark Knight", year: 2008, rating: 9.0 }
];
```

Each movie is an object, and all movie objects are stored inside the `movies` array.

We access individual properties like this:

```javascript
movie.id
movie.title
movie.year
movie.rating
```

This structure is also useful when receiving movie data from a backend API.

## 8. Important Note: const with Arrays and Objects

We commonly use `const` to declare arrays and objects.

Example:

```javascript
const movies = ["Interstellar", "Inception"];

movies.push("Avatar"); // Allowed
```

But reassignment is not allowed:

```javascript
movies = ["Avatar"]; // Error
```

Why?

`const` prevents reassignment of the variable binding. It does not automatically make the contents of an array or object immutable.

## 9. Common Mistakes

| Mistake | Correct approach |
|---|---|
| Accessing first element using `movies[1]` | Use `movies[0]` |
| Accessing object property incorrectly | Use `movie.title` |
| Confusing array and object | Array stores elements; object stores key-value pairs |
| Forgetting array indexing starts at 0 | First element has index 0 |
| Reassigning a `const` array | Modify its contents or declare a new variable |

## 10. Interview Questions

1. What is an Array in JavaScript?
2. What is an Object in JavaScript?
3. What is an Array of Objects?
4. What is the difference between an Array and an Object?
5. Why does array indexing start at zero?
6. How can you access a property of an object?
7. What is the difference between dot notation and bracket notation?
8. What is the difference between `map()` and `filter()`?
9. Can we modify a `const` array?
10. Why are Arrays of Objects useful when working with APIs?

## 11. CineList Practical Implementation

Concepts implemented:

- Array creation.
- Object creation.
- Array of Objects.
- Accessing object properties.
- Storing multiple movie records.
- Preparing structured data for dynamic rendering.

---

**Status:** Completed

**Project:** CineList

**Category:** Frontend – JavaScript Fundamentals