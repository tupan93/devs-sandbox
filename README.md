# devs-sandbox

A minimal TypeScript hello-world project for testing the devs platform workflow.

Requires Node.js 26.8.2 or newer and npm. Node runs the TypeScript files directly.

```sh
npm ci
npm start
```

Use `npm start` after installing dependencies to print `Hello, world!` and exit.

Expected output:

```text
Hello, world!
```

## Running tests

For a clean local setup, run `npm ci` before `npm test`.

Run the output test and check TypeScript types:

```sh
npm test
npm run typecheck
```

Run `npm run typecheck` to check TypeScript types without starting the app.

The test launches the application and checks its exact output. There are no runtime dependencies.

Local QA smoke test: run `npm test`.
