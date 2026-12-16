# The Complete Developer - Exercises 1 to 4

Solutions to Exercises 1-4 from *The Complete Developer* by Martin Krause (No Starch Press, 2024).

Each exercise builds on the previous one, so every folder is a self-contained, runnable snapshot of that exercise.

## Exercises

| Folder | Exercise | What it shows |
|---|---|---|
| `exercise-01-hello-express` | 1 | A minimal Express.js server with a `/hello` route (CommonJS). |
| `exercise-02-modern-javascript` | 2 | The same server rewritten with ES modules, arrow functions, async/await and a `/api/names` route. |
| `exercise-03-typescript` | 3 | The server rewritten in TypeScript with custom types, interfaces and a `/api/weather/:zipcode` route. |
| `exercise-04-react-ui` | 4 | A React 18 UI (JSX + Babel in the browser) served by Express at `/components/weather`. |

## Requirements

- Node.js 18 or newer (tested with Node 24)
- npm

## Running an exercise

Every folder is its own npm project:

```bash
cd exercise-01-hello-express
npm install
npm start
```

Then open http://localhost:3000/hello in the browser.

Exercises 2 and 3 add:

- http://localhost:3000/api/names
- http://localhost:3000/api/weather/12345 (exercise 3 and 4)

Exercise 4 adds:

- http://localhost:3000/components/weather

### TypeScript exercises (3 and 4)

The TypeScript sources are `index.ts` and `routes.ts`. Compile them before running:

```bash
npm install
npm run build
npm start
```

## Notes

- The routes and code follow the book listings.
- Exercise 4 uses the React 18 UMD builds and the standalone Babel transpiler from unpkg, exactly as the book does for experimentation. This is not a production setup.
- The `/api/names` route calls the book's example API at `https://www.usemodernfullstack.dev/api/v1/users`. If that API is offline, the route returns an error instead of a name list.
