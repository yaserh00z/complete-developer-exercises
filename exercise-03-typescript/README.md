# Exercise 3 - Extend Express.js with TypeScript

The server from Exercise 2 rewritten in TypeScript:

- `custom.d.ts` declares the shared types and interface
- typed route handlers, parameters and return values
- a new `GET /api/weather/:zipcode` route

## Run

```bash
npm install
npm run build
npm start
```

## Routes

- `GET /hello`
- `GET /api/names`
- `GET /api/weather/12345`
