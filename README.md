<div align="center">

# The Complete Developer · Exercises 1 to 4

**Four small Express servers, from `Hello World` to a React UI.**

My solutions to the exercises in *The Complete Developer* by Martin Krause (No Starch Press, 2024).

[![CI](https://github.com/yaserh00z/complete-developer-exercises/actions/workflows/ci.yml/badge.svg)](https://github.com/yaserh00z/complete-developer-exercises/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/node-%E2%89%A518-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Express](https://img.shields.io/badge/Express-4-000000?logo=express&logoColor=white)](https://expressjs.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-2ea44f)](LICENSE)

</div>

Each exercise builds on the one before, so every folder is a self-contained, runnable snapshot:
same server, one new idea at a time.

## What's inside

| Folder | Exercise | New idea | Endpoints |
| --- | --- | --- | --- |
| [`exercise-01-hello-express`](exercise-01-hello-express) | 1 | Express and CommonJS | `GET /hello` |
| [`exercise-02-modern-javascript`](exercise-02-modern-javascript) | 2 | ES modules, arrow functions, `async`/`await` | `GET /hello`, `GET /api/names` |
| [`exercise-03-typescript`](exercise-03-typescript) | 3 | TypeScript, interfaces, custom types | + `GET /api/weather/:zipcode` |
| [`exercise-04-react-ui`](exercise-04-react-ui) | 4 | React 18, JSX, hooks, Babel in the browser | + `GET /components/weather` |

### The path from server to UI

```mermaid
flowchart LR
  A["Exercise 1<br/>Express + CommonJS"] --> B["Exercise 2<br/>ES modules + async"]
  B --> C["Exercise 3<br/>TypeScript types"]
  C --> D["Exercise 4<br/>React in the browser"]
```

Exercise 4 is the interesting one: Express only serves the static page, and the browser does the rest.

```mermaid
sequenceDiagram
  participant B as Browser
  participant E as Express
  participant R as React
  B->>E: GET /components/weather
  E-->>B: public/weather.html
  B->>B: Babel compiles the JSX
  B->>R: ReactDOM.createRoot(#root)
  R-->>B: renders the weather component
```

## Quick start

```bash
git clone https://github.com/yaserh00z/complete-developer-exercises.git
cd complete-developer-exercises

# pick an exercise
cd exercise-04-react-ui
npm install
npm run build   # TypeScript exercises only
npm start
```

Then open <http://localhost:3000/components/weather> (or `/hello`, `/api/names`,
`/api/weather/12345` for the others).

Every folder is its own npm project, so there is nothing to install at the root.

## Repository layout

```text
complete-developer-exercises/
├── .github/
│   ├── workflows/ci.yml        # install, build and smoke test every exercise
│   ├── ISSUE_TEMPLATE/
│   └── PULL_REQUEST_TEMPLATE.md
├── exercise-01-hello-express/
├── exercise-02-modern-javascript/
├── exercise-03-typescript/
├── exercise-04-react-ui/
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Requirements

- Node.js 18 or newer (CI runs Node 20, developed on Node 24)
- npm 9 or newer

## Scripts

| Command | Where | What it does |
| --- | --- | --- |
| `npm start` | every exercise | Runs the Express server on port 3000 |
| `npm run build` | exercises 3 and 4 | Compiles the TypeScript sources with `tsc` |

## Notes

- The routes and code follow the book listings, with small fixes where the listing needed them.
- Exercise 4 uses the React 18 UMD builds and the standalone Babel transpiler from unpkg, exactly
  as the book does for experimentation. That is not how you would ship a production app.
- `/api/names` calls the book's example API at `https://www.usemodernfullstack.dev/api/v1/users`.
  If that API is offline the route answers with an error instead of a name list.

## Roadmap

- [ ] Exercise 5: Next.js (chapter 5)
- [ ] A small automated test per exercise instead of a smoke test

## License

[MIT](LICENSE) © Yaser Heydari
