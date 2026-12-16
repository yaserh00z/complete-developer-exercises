# Exercise 2 - Extend Express.js with Modern JavaScript

Exercise 1 refactored to native ES modules:

- `package.json` has `"type": "module"`
- routes live in `routes.js` and are exported as named exports
- `node-fetch` with `async/await` powers the new `/api/names` route

## Routes

- `GET /hello` returns `Hello World!`
- `GET /api/names` returns user IDs and names fetched from the book's example API

## Run

```bash
npm install
npm start
```
