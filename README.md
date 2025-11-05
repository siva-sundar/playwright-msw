# Playwright MSW Sample Project

This project contains a sample HTML page served by a Node.js server and Playwright test cases.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Install Playwright browsers:
```bash
npx playwright install
```

## Running the Server

Start the server in one terminal:
```bash
npm start
```

The server will run on http://localhost:3000

## Running Tests

In another terminal, run the tests:
```bash
npm test
```

Or run tests with UI mode:
```bash
npm run test:ui
```

Or run tests in headed mode (see the browser):
```bash
npm run test:headed
```

## Project Structure

- `index.html` - Sample HTML page with interactive elements
- `server.js` - Simple Node.js HTTP server
- `tests/sample.spec.js` - Playwright test cases
- `playwright.config.js` - Playwright configuration

