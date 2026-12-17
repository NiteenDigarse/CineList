
# 02. Node.js Fundamentals

## 1. What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime environment
that allows us to execute JavaScript code outside a web browser.

Normally, JavaScript runs inside browsers.

Examples:
- Google Chrome
- Firefox
- Microsoft Edge

Node.js allows JavaScript to run on the server side.

### Simple Understanding

```text
Without Node.js:

JavaScript → Browser

With Node.js:

JavaScript → Node.js Runtime → Server
```

**Important:** Node.js is not a programming language or a framework.
It is a JavaScript runtime environment.

---

## 2. Why Do We Use Node.js?

Before Node.js, JavaScript was mainly used for frontend development.

Node.js made it possible to use JavaScript for backend development.

### Major Advantages

1. JavaScript can be used on both frontend and backend.
2. It supports asynchronous operations.
3. It is suitable for I/O-intensive applications.
4. It has a large npm ecosystem.
5. It supports building APIs and server applications.

### CineList Example

Our project uses:

| Technology | Responsibility |
|---|---|
| React | Frontend |
| Node.js | JavaScript runtime |
| Express.js | Backend web framework |
| Trakt API | Movie data |
| Fanart API | Movie artwork |

Node.js executes our backend JavaScript files.

---

## 3. JavaScript vs Node.js

| JavaScript | Node.js |
|---|---|
| Programming language | Runtime environment |
| Defines language syntax | Executes JavaScript outside browsers |
| Used in frontend and backend | Commonly used for backend development |
| Browser APIs depend on browser | Provides server-side APIs |

### Example

JavaScript:

```javascript
const name = "CineList";

console.log(name);
```

This code can run in a browser or Node.js.

Node.js-specific example:

```javascript
console.log(process.version);
```

Here, `process` is a Node.js global object.

It provides information about the running Node.js process.

---

## 4. How Does Node.js Work?

Node.js uses the V8 JavaScript engine to execute JavaScript.

V8 is the JavaScript engine developed by Google.

Node.js also provides additional features for server-side
development, including file system access, networking, and
process management.

### Simplified Architecture

```text
       JavaScript Code
              |
              v
       Node.js Runtime
              |
       +------+------+
       |             |
       v             v
   V8 Engine    Node.js APIs
       |             |
       v             v
  Execute JS    I/O Operations
                     |
                     v
              Operating System
```

### Important Components

**V8 Engine**

- Executes JavaScript code.
- Converts JavaScript into machine code using its execution engine.

**Node.js APIs**

- Provide functionality such as file access and networking.
- Allow JavaScript to interact with system resources.

**Operating System**

- Handles underlying system operations.

---

## 5. What is npm?

npm stands for Node Package Manager.

It is the default package manager distributed with Node.js.

We use npm to install, manage, and run JavaScript packages and scripts.

### Example

```bash
npm install express
```

This command installs Express.js in our project.

### Important npm Commands

| Command | Purpose |
|---|---|
| `npm init -y` | Creates package.json with default values |
| `npm install express` | Installs Express |
| `npm install` | Installs project dependencies |
| `npm install -D nodemon` | Installs nodemon as a development dependency |
| `npm uninstall express` | Removes Express |
| `npm run dev` | Runs the dev script |
| `npm start` | Runs the start script |

### package.json

Our CineList backend uses a `package.json` file.

Example:

```json
{
  "name": "cinelist-backend",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node src/server.js",
    "dev": "nodemon src/server.js"
  },
  "dependencies": {
    "express": "^5.3.0",
    "cors": "^2.8.6",
    "dotenv": "^18.0.10"
  },
  "devDependencies": {
    "nodemon": "^3.1.14"
  }
}
```

**Note:** Package versions may change. The example represents
the versions used when our CineList backend was configured.

---

## 6. What is package.json?

`package.json` is the main metadata and configuration file
of a Node.js project.

It contains:

- Project name and version.
- Dependencies.
- Development dependencies.
- npm scripts.
- Module system configuration.

### Important Fields

**name**

Defines the project name.

**version**

Defines the project version.

**type**

Defines how Node.js interprets `.js` files.

**scripts**

Defines commands that can be executed using npm.

**dependencies**

Contains packages required by the application.

**devDependencies**

Contains packages mainly required during development.

---

## 7. What are Node.js Modules?

A module is a reusable piece of code that can be imported
into another file.

Modules help us organize large applications into smaller
and manageable files.

Node.js supports two major module systems:

1. CommonJS
2. ECMAScript Modules (ES Modules)

### 7.1 CommonJS

CommonJS uses `require()` and `module.exports`.

Example:

```javascript
// math.js

function add(a, b) {
    return a + b;
}

module.exports = add;
```

Import:

```javascript
const add = require("./math");

console.log(add(10, 20));
```

### 7.2 ES Modules (ESM)

ES Modules use `import` and `export`.

Example:

```javascript
// math.js

export function add(a, b) {
    return a + b;
}
```

Import:

```javascript
import { add } from "./math.js";

console.log(add(10, 20));
```

### CineList Uses ES Modules

Our `package.json` contains:

```json
{
  "type": "module"
}
```

Therefore, Node.js treats `.js` files as ES modules by default.

We use:

```javascript
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
```

**Note:** ES Modules will be studied in detail in Note 03.

---

## 8. What is the Node.js Global Object?

Node.js provides certain objects and functions globally.

They can be accessed without importing them.

Important examples:

| Global | Purpose |
|---|---|
| `console` | Prints messages |
| `process` | Provides information about the running process |
| `Buffer` | Handles binary data |
| `__dirname` | Not available directly in ES modules |
| `__filename` | Not available directly in ES modules |

### Example: process

```javascript
console.log(process.version);
console.log(process.platform);
console.log(process.cwd());
```

Explanation:

- `process.version` gives the Node.js version.
- `process.platform` gives the operating system platform.
- `process.cwd()` gives the current working directory.

### CineList Example

```javascript
const PORT = process.env.PORT || 5000;
```

Here:

- `process.env.PORT` reads the PORT environment variable.
- If it is unavailable, the application uses port 5000.

---

## 9. Synchronous vs Asynchronous Operations

### Synchronous Operations

Synchronous operations execute one after another.

The next operation waits until the current operation finishes.

Example:

```javascript
console.log("First");

console.log("Second");

console.log("Third");
```

Output:

```text
First
Second
Third
```

### Asynchronous Operations

Asynchronous operations allow Node.js to continue processing
other work while waiting for an operation to complete.

Example:

```javascript
console.log("First");

setTimeout(() => {
    console.log("Second");
}, 1000);

console.log("Third");
```

Output:

```text
First
Third
Second
```

Why?

The timer callback executes later. Node.js does not stop
the main JavaScript execution while waiting for the timer.

**Important:** Asynchronous programming is especially useful
for I/O operations such as network requests and file access.

---

## 10. Node.js and Fetch API

Modern Node.js versions provide a built-in `fetch()` function.

It allows us to make HTTP requests without installing
an additional HTTP client library.

### Example

```javascript
const response = await fetch(
    "https://example.com"
);

const data = await response.text();

console.log(data);
```

### CineList Example

Our `trakt.js` uses:

```javascript
const response = await fetch(
    `${TRAKT_BASE_URL}${endpoint}`,
    {
        headers: {
            "Content-Type": "application/json",
            "trakt-api-version": "2",
            "trakt-api-key": clientId
        }
    }
);
```

Here, Node.js sends an HTTP request to the Trakt API.

We will study `fetch`, Promises, and `async/await` in detail
in a later note.

---

## 11. Check Your Node.js Environment

Run these commands in your VS Code terminal:

```bash
node --version
npm --version
```

To execute a JavaScript file:

```bash
node app.js
```

To start our CineList backend:

```bash
npm run dev
```

---

## 12. Interview Questions

### Q1. What is Node.js?

Node.js is an open-source, cross-platform JavaScript runtime
environment that executes JavaScript outside a browser.

### Q2. Is Node.js a programming language?

No. JavaScript is the programming language. Node.js is
the runtime environment used to execute it.

### Q3. What is V8?

V8 is Google's JavaScript engine used by Node.js to execute
JavaScript code.

### Q4. What is npm?

npm is the package manager used to install and manage
JavaScript packages.

### Q5. What is package.json?

It is the project configuration and metadata file that
contains dependencies, scripts, and other project settings.

### Q6. What is the difference between CommonJS and ES Modules?

CommonJS uses `require()` and `module.exports`.

ES Modules use `import` and `export`.

### Q7. Why is Node.js useful for backend development?

It provides JavaScript execution outside the browser,
networking capabilities, asynchronous I/O, and a large
package ecosystem.

### Q8. What is the purpose of process.env?

It provides access to environment variables available
to the running Node.js process.

---

## 13. Quick Revision

| Concept | Meaning |
|---|---|
| Node.js | JavaScript runtime |
| V8 | JavaScript engine |
| npm | Node Package Manager |
| package.json | Project configuration file |
| Module | Reusable piece of code |
| CommonJS | `require()` and `module.exports` |
| ES Modules | `import` and `export` |
| process | Node.js global object |
| process.env | Environment variables |
| Synchronous | Blocking execution |
| Asynchronous | Non-blocking operation |

---

## 14. Practice Questions

1. What is the difference between JavaScript and Node.js?
2. What role does V8 play in Node.js?
3. Why do we use npm?
4. What is the purpose of `package.json`?
5. What is the difference between CommonJS and ES Modules?
6. What does `process.env.PORT` do?
7. Why is asynchronous programming useful for API requests?

### Practical Task

Create a file named `node-test.js` inside your backend folder.

Write code to print:

1. Node.js version.
2. Operating system platform.
3. Current working directory.
4. A message: `Welcome to CineList Backend!`

Run it using:

```bash
node node-test.js
```

---

**Status:** Completed

**Next Topic:** 03. ES Modules — import/export
