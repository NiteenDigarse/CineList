
# 08. Environment Variables & dotenv

## 1. What are Environment Variables?

Environment variables are key-value pairs used to store
configuration values outside the application's source code.

They allow us to configure an application without
hardcoding environment-specific values in our code.

### Example

Instead of writing:

```javascript
const PORT = 5000;
```

We can use:

```javascript
const PORT = process.env.PORT || 5000;
```

Here, `process.env.PORT` reads the PORT environment variable.

### Common Uses

Environment variables are commonly used to store:

- Server port numbers.
- API keys.
- Database connection strings.
- Authentication secrets.
- Application environment settings.

---

## 2. Why Do We Need Environment Variables?

Suppose we directly write an API key inside our JavaScript file:

```javascript
const API_KEY = "my-secret-api-key";
```

This creates problems:

1. Secrets become part of the source code.
2. Accidentally uploading code to GitHub may expose secrets.
3. Changing configuration requires modifying source code.
4. Different environments may need different configurations.

### Better Approach

Store configuration separately:

```env
FANART_API_KEY=your_private_api_key
PORT=5000
```

Read it inside JavaScript:

```javascript
const apiKey = process.env.FANART_API_KEY;
const port = process.env.PORT;
```

**Remember:** Environment variables separate configuration
from application code.

---

## 3. What is process.env?

`process` is a global object provided by Node.js.

`process.env` is an object containing environment variables
available to the running Node.js process.

### Example

```javascript
console.log(process.env.PORT);
console.log(process.env.NODE_ENV);
console.log(process.env.PATH);
```

These statements read the corresponding environment variables.

### Important Points

- `process.env` is provided by Node.js.
- We do not need to import `process`.
- Environment variable values are generally strings.
- If a variable does not exist, its value is `undefined`.

### Example

```javascript
const PORT = process.env.PORT || 5000;
```

If `PORT` is available, it is used.

Otherwise, the application uses 5000.

### String Conversion Example

```javascript
const PORT = Number(process.env.PORT) || 5000;
```

This converts the port value into a number.

For more complex configuration, validate the value
before using it.

---

## 4. What is dotenv?

`dotenv` is an npm package that loads environment variables
from a `.env` file into `process.env`.

It allows developers to manage local configuration
without hardcoding values in JavaScript files.

### Installing dotenv

Run this command inside the backend folder:

```bash
npm install dotenv
```

### Importing dotenv

```javascript
import dotenv from "dotenv";
```

### Loading Environment Variables

```javascript
dotenv.config();
```

This loads variables from the `.env` file.

After loading, we can access them using:

```javascript
process.env.VARIABLE_NAME;
```

---

## 5. What is a .env File?

A `.env` file is a text file commonly used to store
environment-specific configuration.

Example:

```env
PORT=5000
TRAKT_CLIENT_ID=your_trakt_client_id
FANART_API_KEY=your_fanart_api_key
```

### Syntax Rules

1. Use `KEY=VALUE` format.
2. Do not write JavaScript syntax.
3. Do not use commas between variables.
4. Avoid spaces around the assignment operator.
5. Use quotes when a value needs them.
6. Never commit private secrets to a public repository.

### Incorrect Format

```env
PORT = 5000
TRAKT_CLIENT_ID: your_client_id
```

### Correct Format

```env
PORT=5000
TRAKT_CLIENT_ID=your_client_id
```

---

## 6. How dotenv Works

Consider this `.env` file:

```env
PORT=5000
APP_NAME=CineList
```

JavaScript:

```javascript
import dotenv from "dotenv";

dotenv.config();

console.log(process.env.PORT);
console.log(process.env.APP_NAME);
```

Output:

```text
5000
CineList
```

### Execution Flow

```text
       .env File
           |
           v
      dotenv.config()
           |
           v
      process.env
           |
           v
    Application Code
           |
           v
     Configuration
```

### Important

`dotenv.config()` loads variables when it executes.

Therefore, make sure environment variables are loaded
before application code tries to read them.

---

## 7. Understanding Our CineList .env File

Our actual backend uses:

```env
PORT=5000
TRAKT_CLIENT_ID=your_trakt_client_id
FANART_API_KEY=your_fanart_api_key
```

### 7.1 PORT

```env
PORT=5000
```

Defines the port on which our backend server runs.

In `server.js`:

```javascript
const PORT = process.env.PORT || 5000;
```

### 7.2 TRAKT_CLIENT_ID

```env
TRAKT_CLIENT_ID=your_trakt_client_id
```

Stores the Trakt API client ID.

In `trakt.js`:

```javascript
const clientId = process.env.TRAKT_CLIENT_ID;
```

The value is used in the Trakt API request headers.

### 7.3 FANART_API_KEY

```env
FANART_API_KEY=your_fanart_api_key
```

Stores the Fanart API key.

In `fanart.js`:

```javascript
const apiKey = process.env.FANART_API_KEY;
```

The value is used when requesting movie artwork.

**Security:** Never share real API keys in public code,
screenshots, or chat messages.

---

## 8. Understanding .env.example

A `.env.example` file provides a template showing
which environment variables are required by a project.

Example:

```env
PORT=5000
TRAKT_CLIENT_ID=your_trakt_client_id
FANART_API_KEY=your_fanart_api_key
```

### Difference Between .env and .env.example

| .env | .env.example |
|---|---|
| Contains actual local configuration | Contains placeholder values |
| May contain private secrets | Should not contain real secrets |
| Should be ignored by Git | Can be committed to GitHub |
| Used by the application locally | Helps other developers configure the project |

### Why Do We Need It?

Suppose another developer clones CineList from GitHub.

They will not receive our private `.env` file.

But they can see `.env.example` and understand
which variables they need to configure.

They can create their own `.env` file.

---

## 9. Understanding .gitignore

`.gitignore` tells Git which files and directories
should be excluded from version control.

Our backend `.gitignore` contains:

```gitignore
node_modules/
.env
```

### Explanation

**node_modules/**

Prevents installed dependency files from being tracked.

**.env**

Prevents our local environment configuration
and private keys from being committed.

### Why Is This Important?

Suppose we upload our `.env` file to a public GitHub repository.

Someone may obtain our API credentials and misuse them.

Therefore, private secrets must not be committed.

### Important Security Rule

Adding `.env` to `.gitignore` does not remove it
if it was already committed or pushed to Git.

If a secret is exposed:

1. Revoke or rotate the exposed credential.
2. Remove the secret from the repository history
   where appropriate.
3. Update the local `.env` file.
4. Verify that future commits do not include it.

---

## 10. Loading dotenv in Our CineList server.js

Our current setup:

```javascript
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import movieRoutes from "./routes/movieRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("CineList Backend is running!");
});

app.use("/api/movies", movieRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`CineList server running on port ${PORT}`);
});
```

### Important Understanding: ESM Imports

ES module imports are evaluated before the importing
module's normal top-level statements execute.

In our current project, `trakt.js` and `fanart.js`
read environment variables inside their functions,
when those functions are called.

Since `dotenv.config()` executes before the server
starts handling requests, our current setup works.

### Alternative: dotenv/config

We can also load dotenv using:

```javascript
import "dotenv/config";
```

This is a convenient way to load `.env` configuration
when the module is initialized.

For our existing CineList setup, we can continue
using `dotenv.config()`.

---

## 11. Environment-Specific Configuration

Applications commonly run in different environments.

### Development

Used while building and testing the application locally.

Example:

```env
PORT=5000
NODE_ENV=development
```

### Production

Used when the application is deployed for real users.

Example:

```env
PORT=5000
NODE_ENV=production
```

The actual production port is often provided
by the hosting platform.

### Testing

Used while running automated tests.

Example:

```env
NODE_ENV=test
```

### Comparison

| Environment | Purpose |
|---|---|
| Development | Local development |
| Testing | Automated testing |
| Production | Live application |

**Important:** Do not assume that production secrets
will come from a `.env` file.

Deployment platforms commonly provide environment
variables through their configuration dashboards.

---

## 12. Common Mistakes

### Mistake 1: Forgetting dotenv.config()

Incorrect:

```javascript
import dotenv from "dotenv";

console.log(process.env.PORT);
```

If the variable has not already been provided
by the environment, it may be undefined.

Correct:

```javascript
import dotenv from "dotenv";

dotenv.config();

console.log(process.env.PORT);
```

### Mistake 2: Wrong Variable Name

.env:

```env
TRAKT_CLIENT_ID=your_client_id
```

Incorrect:

```javascript
process.env.TRAKT_API_KEY;
```

Correct:

```javascript
process.env.TRAKT_CLIENT_ID;
```

Variable names must match.

### Mistake 3: Wrong .env Location

By default, dotenv looks for `.env` relative
to the current working directory.

For CineList, run backend commands from the backend folder
so that the expected `.env` file is found.

### Mistake 4: Uploading .env to GitHub

Never commit private API keys.

Add `.env` to `.gitignore`.

### Mistake 5: Assuming Environment Variables Are Numbers

Example:

```javascript
const PORT = process.env.PORT;
```

The value is generally a string.

Convert and validate it when numerical operations
or strict type checks are required.

---

## 13. Interview Questions

### Q1. What are environment variables?

They are key-value pairs used to configure an application
outside its source code.

### Q2. What is dotenv?

dotenv is an npm package that loads environment variables
from a `.env` file into `process.env`.

### Q3. What is process.env?

It is a Node.js object containing environment variables
available to the running process.

### Q4. Why should API keys not be hardcoded?

Hardcoding secrets increases the risk of accidental
exposure and makes configuration management difficult.

### Q5. What is the difference between .env and .env.example?

`.env` contains actual local configuration.

`.env.example` contains placeholder values showing
which variables developers need to configure.

### Q6. What is .gitignore?

It specifies files and directories Git should ignore.

### Q7. Does dotenv work automatically?

No. We need to load it, commonly using `dotenv.config()`
or `import "dotenv/config"`.

### Q8. Are environment variable values always strings?

Values exposed through `process.env` are generally strings.
Convert and validate them when another data type is required.

### Q9. Should production applications always use .env files?

No. Production hosting platforms commonly provide
environment variables through their own configuration systems.

---

## 14. Quick Revision

| Concept | Meaning |
|---|---|
| Environment Variable | External application configuration |
| process.env | Node.js environment variables object |
| dotenv | Loads variables from a .env file |
| .env | Local environment configuration |
| .env.example | Configuration template |
| .gitignore | Excludes files from Git tracking |
| API Key | Credential used to access an API |
| NODE_ENV | Common environment identifier |
| PORT | Server listening port |

---

## 15. Practical Tasks

### Task 1: Create a .env File

Inside the backend folder, create:

```text
.env
```

Add:

```env
PORT=5000
APP_NAME=CineList
```

Do not share or upload private API credentials.

### Task 2: Load Environment Variables

Create a file named:

```text
env-test.js
```

Write:

```javascript
import dotenv from "dotenv";

dotenv.config();

console.log("Port:", process.env.PORT);
console.log("Application:", process.env.APP_NAME);
```

Run:

```bash
node env-test.js
```

Expected output:

```text
Port: 5000
Application: CineList
```

### Task 3: Understand .env.example

Create a `.env.example` file containing:

```env
PORT=5000
APP_NAME=your_app_name
```

Understand why this file can be committed
while the actual `.env` should not be committed.

### Task 4: Verify .gitignore

Check that your backend `.gitignore` contains:

```gitignore
node_modules/
.env
```

### Task 5: Explain

Answer these questions:

1. What is the purpose of process.env?
2. Why do we use dotenv?
3. What is the difference between .env and .env.example?
4. Why should .env be added to .gitignore?
5. Why are environment variable values generally strings?
6. How does CineList access the Trakt Client ID?

---

## 16. Final Revision Checklist

- [ ] Understand environment variables.
- [ ] Understand process.env.
- [ ] Understand dotenv.
- [ ] Understand .env syntax.
- [ ] Understand dotenv.config().
- [ ] Understand .env.example.
- [ ] Understand .gitignore.
- [ ] Understand API key security.
- [ ] Understand development and production environments.
- [ ] Understand CineList environment configuration.
- [ ] Complete practical tasks.

---

**Status:** Completed

**Next Topic:** 09. REST API Architecture
