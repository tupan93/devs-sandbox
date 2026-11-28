# devs-sandbox

A minimal TypeScript hello-world project for testing the devs platform workflow.

Requires Node.js 26.8.2 or newer and npm. Node runs the TypeScript files directly.

```sh
npm ci
npm start
```

Expected output:

```text
Hello, world!
```

Pass an optional name as the first argument:

```sh
npm start -- Ada
# Hello, Ada!

npm start -- "Ada Lovelace"
# Hello, Ada Lovelace!
```

Omit the argument to keep the default `Hello, world!` greeting.

Run the output test and check TypeScript types:

```sh
npm test
npm run typecheck
```

The test launches the application and checks its exact output. There are no runtime dependencies.
