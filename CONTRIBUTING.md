# Contributing

Thanks for looking at this repository. It is a personal set of solutions to the exercises in
*The Complete Developer*, so the nicest contributions are fixes and small improvements.

## Reporting a problem

Open an issue with the template. Include the exercise folder, the Node version, and the exact
command and error output.

## Sending a change

1. Fork the repository and create a branch: `git checkout -b fix/exercise-03-route`
2. Make the change in the smallest scope possible.
3. Check that the exercise still runs:

   ```bash
   cd exercise-03-typescript
   npm install
   npm run build
   npm start
   ```

4. Commit with a clear message, for example `Exercise 3: handle a missing zipcode`.
5. Open a pull request and fill in the template.

CI runs every exercise on Node 20 and starts each server to smoke test one route, so a red check
usually means the server did not answer.

## Code style

- Two spaces, double quotes, semicolons, the same style as the book listings.
- Keep each exercise self-contained: no shared package or workspace between folders.
- TypeScript sources stay strict (`tsconfig.json`) and are compiled before running.
