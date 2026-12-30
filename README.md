<div align="center">

# The Complete Developer · Exercises 1 to 5

**Five small applications, from `Hello World` to a Next.js full-stack app.**

My solutions to the exercises in *The Complete Developer* by Martin Krause (No Starch Press, 2024).

[![CI](https://github.com/yaserh00z/complete-developer-exercises/actions/workflows/ci.yml/badge.svg)](https://github.com/yaserh00z/complete-developer-exercises/actions/workflows/ci.yml)
[![Node.js](https://img.shields.io/badge/node-%E2%89%A518.18-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-4.x%20%2F%205.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![React](https://img.shields.io/badge/React-18%20%2F%2019-61DAFB?logo=react&logoColor=black)](https://react.dev)
[![Express](https://img.shields.io/badge/Express-4%20%2F%205-000000?logo=express&logoColor=white)](https://expressjs.com)
[![Next.js](https://img.shields.io/badge/Next.js-15-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org)
[![License: MIT](https://img.shields.io/badge/license-MIT-2ea44f)](LICENSE)

</div>

Each exercise builds on the one before, so every folder is a self-contained, runnable snapshot:
same application, one new idea at a time.

## What's inside

| Folder | Exercise | New idea | Endpoints |
| --- | --- | --- | --- |
| [`exercise-01-hello-express`](exercise-01-hello-express) | 1 | Express and CommonJS | `GET /hello` |
| [`exercise-02-modern-javascript`](exercise-02-modern-javascript) | 2 | ES modules, arrow functions, `async`/`await` | `GET /hello`, `GET /api/names` |
| [`exercise-03-typescript`](exercise-03-typescript) | 3 | TypeScript, interfaces, custom types | + `GET /api/weather/:zipcode` |
| [`exercise-04-react-ui`](exercise-04-react-ui) | 4 | React 18, JSX, hooks, Babel in the browser | + `GET /components/weather` |
| [`exercise-05-nextjs`](exercise-05-nextjs) | 5 | Next.js pages router, page and API routes | Same routes, served by Next.js |

### The path from server to full-stack app

```mermaid
flowchart LR
  A["Exercise 1<br/>Express + CommonJS"] --> B["Exercise 2<br/>ES modules + async"]
  B --> C["Exercise 3<br/>TypeScript types"]
  C --> D["Exercise 4<br/>React in the browser"]
  D --> E["Exercise 5<br/>Next.js pages + API routes"]
```

Exercise 4 is where the browser takes over the user interface: Express only serves the static
page, and React renders the weather component. Exercise 5 then removes the hand-written Express
server altogether and lets Next.js file-based routing serve the same pages and API routes.

## Quick start

```bash
git clone https://github.com/yaserh00z/complete-developer-exercises.git
cd complete-developer-exercises

# pick an exercise
cd exercise-05-nextjs
npm install
npm run build   # TypeScript and Next.js exercises only
npm start
```

Then open <http://localhost:3000/hello> (or `/components/weather`, `/api/names`,
`/api/weather/12345` for the other routes). For Exercise 5 development with hot reloading,
use `npm run dev` instead of the build and start commands.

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
├── exercise-05-nextjs/
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

## Requirements

- Node.js 18.18 or newer (CI runs Node 20)
- npm 9 or newer

## Scripts

| Command | Where | What it does |
| --- | --- | --- |
| `npm run dev` | Exercise 5 | Runs Next.js in development mode on port 3000 |
| `npm run build` | Exercises 3, 4 and 5 | Compiles TypeScript / builds the Next.js app |
| `npm start` | every exercise | Runs the server on port 3000 |

## Notes

- The routes and code follow the book listings, with small fixes where the listing needed them.
- Exercise 4 uses the React 18 UMD builds and the standalone Babel transpiler from unpkg, exactly
  as the book does for experimentation. That is not how you would ship a production app.
- Exercise 5 intentionally uses the Next.js `pages` directory, not the newer `app` directory,
  because Chapter 5 teaches file-based routing with `pages`.
- `/api/names` calls the book's example API at `https://www.usemodernfullstack.dev/api/v1/users`.
  If that API is offline, the earlier routes answer with an error instead of a name list, and
  the Next.js route answers `502` with a JSON error.

## Roadmap

- [x] Exercise 5: Next.js (chapter 5)
- [ ] Exercise 6: GraphQL API (chapter 6)
- [ ] A small automated test per exercise instead of a smoke test

## License

[MIT](LICENSE) © Yaser Heydari
