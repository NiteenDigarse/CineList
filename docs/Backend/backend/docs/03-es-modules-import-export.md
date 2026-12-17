
# 03. ES Modules — import/export

## 1. What are Modules?

A module is a reusable and independent piece of code that can
be imported into another JavaScript file.

In a large application, writing all code in a single file
makes the project difficult to manage.

Modules allow us to divide code into multiple files and
reuse functionality wherever required.

### Example: CineList

Our backend contains separate files:

```text
src/
├── config/
│   ├── trakt.js
│   └── fanart.js
│
├── controllers/
│   └── movieController.js
│
├── routes/
│   └── movieRoutes.js
│
├── utils/
│   └── cache.js
│
└── server.js
```

Each file has a specific responsibility.

To use a function from another file, we use:

- `export` to make functionality available.
- `import` to use exported functionality.

---

## 2. What are ES Modules?

ES Modules (ESM) are the standard JavaScript module system.

They use two important keywords:

1. `export`
2. `import`

### Basic Syntax

Export:

```javascript
export const name = "CineList";
```

Import:

```javascript
import { name } from "./app.js";

console.log(name);
```

Output:

```text
CineList
```

**Important:** ES Modules use a static module system.
Imports and exports are defined at the top-level of a module.

---

## 3. Enabling ES Modules in Node.js

Node.js supports ES Modules.

In our CineList `package.json`, we have:

```json
{
    "type": "module"
}
```

This tells Node.js to interpret `.js` files as ES Modules
by default within that package.

Therefore, we can write:

```javascript
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
```

Without the `"type": "module"` setting, `.js` files are
normally interpreted as CommonJS in a standard Node.js package.

**Note:** `.mjs` files are also treated as ES Modules.

---

## 4. Named Export

Named export allows us to export multiple variables,
functions, or classes from a module.

### Example

File: `math.js`

```javascript
export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}

export const PI = 3.14;
```

Here, we are exporting:

- `add()`
- `subtract()`
- `PI`

### Importing Named Exports

File: `app.js`

```javascript
import { add, subtract, PI } from "./math.js";

console.log(add(10, 20));
console.log(subtract(20, 10));
console.log(PI);
```

Output:

```text
30
10
3.14
```

### Important Rules

- Named exports use curly braces during import.
- Imported names must match the exported names.
- We can export multiple named values from one file.
- Named imports are case-sensitive.

---

## 5. Default Export

Default export allows a module to export one default value.

### Example

File: `calculator.js`

```javascript
function multiply(a, b) {
    return a * b;
}

export default multiply;
```

### Importing Default Export

File: `app.js`

```javascript
import multiply from "./calculator.js";

console.log(multiply(5, 4));
```

Output:

```text
20
```

### Important Rules

- A module can have only one default export.
- Default imports do not require curly braces.
- The imported variable can have a different name.

Example:

```javascript
import calculate from "./calculator.js";
```

This works even though the original function is named
`multiply`.

---

## 6. Named Export vs Default Export

| Named Export | Default Export |
|---|---|
| Uses `export` | Uses `export default` |
| Import uses `{ }` | Import does not use `{ }` |
| Multiple named exports allowed | Only one default export |
| Import name must match | Import name can be changed |

### Example

```javascript
// math.js

export const PI = 3.14;

export function add(a, b) {
    return a + b;
}

export default function multiply(a, b) {
    return a * b;
}
```

Import:

```javascript
import multiply, { PI, add } from "./math.js";

console.log(PI);
console.log(add(5, 5));
console.log(multiply(5, 5));
```

Output:

```text
3.14
10
25
```

A module can contain both named exports and one default export.

---

## 7. Importing Multiple Named Exports

Suppose a file exports multiple functions.

File: `movieUtils.js`

```javascript
export function formatMovie(movie) {
    return {
        id: movie.id,
        title: movie.title
    };
}

export function getMovieTitle(movie) {
    return movie.title;
}

export function getMovieYear(movie) {
    return movie.year;
}
```

We can import only the functions we need:

```javascript
import {
    formatMovie,
    getMovieTitle
} from "./movieUtils.js";
```

We do not need to import every exported function.

---

## 8. Renaming Imports Using `as`

Sometimes we want to import an exported function
with a different local name.

We use the `as` keyword.

### Example

File: `math.js`

```javascript
export function add(a, b) {
    return a + b;
}
```

Import:

```javascript
import { add as calculateSum } from "./math.js";

console.log(calculateSum(10, 20));
```

Output:

```text
30
```

Here:

- `add` is the original exported name.
- `calculateSum` is the local imported name.

---

## 9. Importing Everything Using `* as`

We can import all named exports from a module
as a single namespace object.

File: `math.js`

```javascript
export const PI = 3.14;

export function add(a, b) {
    return a + b;
}

export function subtract(a, b) {
    return a - b;
}
```

Import:

```javascript
import * as MathUtils from "./math.js";

console.log(MathUtils.PI);
console.log(MathUtils.add(10, 20));
console.log(MathUtils.subtract(20, 10));
```

Output:

```text
3.14
30
10
```

**Remember:** `import * as` collects named exports.
It does not include the default export as a direct property
of the namespace object.

---

## 10. Default Export vs Named Export in CineList

Let's understand how our actual backend uses ES Modules.

### Example 1: Importing Express

In `server.js`:

```javascript
import express from "express";
```

Express is imported using its default export interface.

We can then create an application:

```javascript
const app = express();
```

### Example 2: Importing Controller Functions

In `movieRoutes.js`:

```javascript
import {
    getTrendingMovies,
    getPopularMovies,
    getMovieDetails,
    searchMovies,
    getMoviesByGenre
} from "../controllers/movieController.js";
```

These are named imports.

They correspond to named exports in `movieController.js`:

```javascript
export async function getTrendingMovies(req, res) {
    // Controller logic
}

export async function getPopularMovies(req, res) {
    // Controller logic
}
```

### Example 3: Exporting Express Router

In `movieRoutes.js`:

```javascript
const router = express.Router();

// Route definitions

export default router;
```

In `server.js`:

```javascript
import movieRoutes from "./routes/movieRoutes.js";
```

This is a default import.

---

## 11. Why Do We Write `.js` in Import Paths?

In Node.js ES Modules, relative imports generally need
the file extension.

Correct:

```javascript
import { getCache } from "./cache.js";
```

Incorrect for standard Node.js ESM resolution:

```javascript
import { getCache } from "./cache";
```

We use:

- `./` for the current directory.
- `../` for the parent directory.
- `.js` for the JavaScript file extension.

### Example from CineList

```javascript
import { getOrSetCache } from "../utils/cache.js";
```

Explanation:

- `..` moves one directory up.
- `utils` enters the utils folder.
- `cache.js` identifies the file.

---

## 12. Absolute Package Imports vs Relative Imports

There are two common import styles.

### Relative Import

Used for files inside our project.

```javascript
import movieRoutes from "./routes/movieRoutes.js";
```

### Package Import

Used for installed packages.

```javascript
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
```

| Relative Import | Package Import |
|---|---|
| Refers to project files | Refers to installed packages or supported package specifiers |
| Usually starts with `./` or `../` | Usually uses a package name |
| Example: `./cache.js` | Example: `express` |

---

## 13. Re-exporting Modules

A module can import functionality from another module
and export it again.

Example:

File: `math.js`

```javascript
export function add(a, b) {
    return a + b;
}
```

File: `index.js`

```javascript
export { add } from "./math.js";
```

Now another file can import from `index.js`:

```javascript
import { add } from "./index.js";

console.log(add(10, 20));
```

This technique is useful for creating a central export file,
sometimes called a barrel file.

---

## 14. Common ES Module Errors

### Error 1: Missing Named Export

Suppose `math.js` contains:

```javascript
export function add(a, b) {
    return a + b;
}
```

Incorrect import:

```javascript
import { multiply } from "./math.js";
```

Problem:

`multiply` is not exported from `math.js`.

Solution:

Import the actual exported name:

```javascript
import { add } from "./math.js";
```

### Error 2: Missing File Extension

Incorrect:

```javascript
import { add } from "./math";
```

Correct:

```javascript
import { add } from "./math.js";
```

### Error 3: Wrong Relative Path

Incorrect:

```javascript
import { getOrSetCache } from "./utils/cache.js";
```

If the importing file is inside `src/config/`,
the correct path is:

```javascript
import { getOrSetCache } from "../utils/cache.js";
```

### Error 4: Named vs Default Import Mismatch

If a module contains:

```javascript
export default function add(a, b) {
    return a + b;
}
```

Incorrect:

```javascript
import { add } from "./math.js";
```

Correct:

```javascript
import add from "./math.js";
```

Always match the import style with the export type.

---

## 15. Important Interview Questions

### Q1. What are ES Modules?

ES Modules are JavaScript's standard module system
that uses `import` and `export` to share functionality
between files.

### Q2. What is the difference between named and default exports?

Named exports allow multiple exported values and require
matching names during import.

Default export allows one default value per module and
does not require curly braces during import.

### Q3. Can a module have multiple default exports?

No. A module can have only one default export.

### Q4. Can a module have multiple named exports?

Yes. A module can have multiple named exports.

### Q5. Why do we use `type: module` in package.json?

It tells Node.js to interpret `.js` files as ES Modules
by default within that package.

### Q6. What is the purpose of the `as` keyword?

It allows us to rename an imported or exported binding.

### Q7. What is the difference between `./` and `../`?

- `./` refers to the current directory.
- `../` refers to the parent directory.

### Q8. Why do we use modules in backend applications?

Modules improve code organization, reusability,
maintainability, and separation of responsibilities.

---

## 16. Quick Revision

| Syntax | Purpose |
|---|---|
| `export const x = 10` | Named export |
| `export default value` | Default export |
| `import { x } from "./file.js"` | Named import |
| `import value from "./file.js"` | Default import |
| `import { x as y } from "./file.js"` | Rename import |
| `import * as utils from "./file.js"` | Namespace import |
| `export { x } from "./file.js"` | Re-export |
| `"type": "module"` | Enables ESM interpretation for `.js` files |

---

## 17. Practical Tasks

Create the following files inside your backend folder:

```text
backend/
├── practice/
│   ├── math.js
│   └── app.js
```

### Task 1: Named Exports

In `math.js`:

- Create an `add()` function.
- Create a `subtract()` function.
- Export both using named exports.

In `app.js`:

- Import both functions.
- Call them with two numbers.
- Print the results.

### Task 2: Default Export

- Create a `multiply()` function in `math.js`.
- Export it as the default export.
- Import it into `app.js`.
- Call it and print the result.

### Task 3: Rename Import

- Import `add()` using the local name `calculateSum`.
- Call it using that name.

### Task 4: Explain

Write the difference between:

```javascript
import { add } from "./math.js";
```

and

```javascript
import add from "./math.js";
```

---

## 18. Final Revision Checklist

- [ ] Understand what modules are.
- [ ] Understand ES Modules.
- [ ] Understand named exports.
- [ ] Understand default exports.
- [ ] Understand named and default imports.
- [ ] Understand import aliases using `as`.
- [ ] Understand namespace imports.
- [ ] Understand relative import paths.
- [ ] Understand `type: module`.
- [ ] Complete all practical tasks.

---

**Status:** Completed

**Next Topic:** 04. Express.js & Server Setup
