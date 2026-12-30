# Changelog

All notable changes to this project are listed here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and the project uses
[Semantic Versioning](https://semver.org/).

## [Unreleased]

### Added

- Exercise 5: the Express and React application refactored to Next.js with the `pages` router,
  page routes for `/hello` and `/components/weather`, and API routes for `/api/names` and
  `/api/weather/:zipcode`.
- GitHub Actions CI that installs, builds and smoke tests all five exercises.
- Dependabot for npm and GitHub Actions updates.
- Issue and pull request templates, CONTRIBUTING, SECURITY and a code of conduct.
- Dependabot alerts, secret scanning with push protection and CodeQL code scanning.

### Changed

- Express 5 in exercises 1 and 2, and GitHub Actions `checkout` and `setup-node` to v7.

## [1.0.0] - 2026-12-16

### Added

- Exercise 1: minimal Express server with a `/hello` route (CommonJS).
- Exercise 2: the same server with ES modules, arrow functions, async/await and `/api/names`.
- Exercise 3: TypeScript rewrite with custom types, interfaces and `/api/weather/:zipcode`.
- Exercise 4: React 18 page (JSX + Babel in the browser) served at `/components/weather`.
- A README for the repository and for each exercise.

[Unreleased]: https://github.com/yaserh00z/complete-developer-exercises/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/yaserh00z/complete-developer-exercises/releases/tag/v1.0.0
