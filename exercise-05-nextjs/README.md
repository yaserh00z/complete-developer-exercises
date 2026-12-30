# Exercise 5 - Refactor Express.js and React to Next.js

The Express and React application from Exercises 1-4 rebuilt as a Next.js
application with the traditional `pages` router, as in Chapter 5 of
*The Complete Developer*.

## Routes

| Route | What it shows |
| --- | --- |
| `GET /` | Links to every page and API route in the exercise |
| `GET /hello` | Hello World page with `next/head`, `next/link` and `next/image` |
| `GET /components/weather` | Reactive weather component with `useState` and `useEffect` |
| `GET /api/names` | User IDs and names fetched from the book's example API |
| `GET /api/weather/12345` | Dynamic API route returning the zipcode as JSON |

The shared `WeatherProps`, `WeatherDetailType` and `responseItemType`
definitions live in `custom.d.ts`, following the exercise in the book.

## Run

```bash
npm install
npm run dev
```

Open http://localhost:3000/hello.

For a production build:

```bash
npm run build
npm start
```

## Notes

- This exercise intentionally uses the `pages` directory, not the newer
  `app` directory, because Chapter 5 teaches file-based routing with
  `pages`. The book covers the `app` directory in Appendix B.
- `/api/names` calls the book's example API at
  `https://www.usemodernfullstack.dev/api/v1/users`. If that API is offline
  or returns invalid data, the route answers `502` with a JSON error instead
  of leaving the request hanging.
- The custom odd/even counter button from Exercise 4 is kept on the weather
  page, so the Next.js version stays functionally the same as the React
  version it replaces.
