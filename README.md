# Overview

> A Playwright automation that fills, submits, and verifies the **"Request a call back"** lead-capture flow on [test.netlify.app](https://test.netlify.app/) — end to end.

## Tech Stack

- **Node.js** (ESM)
- **[Playwright](https://playwright.dev/docs/library) 1.60.0** — used as a _library_ (not the test runner)
- **JavaScript**

## Prerequisites

- **Git** (to clone the repository)
- **Node.js ≥ 18** (developed on v24)

## Installation

```bash
git clone https://github.com/DanielPodolsky/playwright-form-automation.git
cd playwright-form-automation
npm install
npx playwright install chromium
```

The two **install** commands do two different things: `npm install` pulls the Playwright **library** (the driver - the code that knows _how_ to control a browser), and `npx playwright install chromium` downloads the actual **Chromium browser binary** it drives. The browser is large and lives in a shared global cache, so it isn't bundled with the package.

## Usage

```bash
npm run automate
```

A Chromium window opens and you'll watch it: fill the five fields, change **Number of Employees** to `51-500`, capture `screenshots/form-filled-before-submit.png`, click **Request a call back**, land on the thank-you page, and print:

```
Form submitted successfully, navigated to thank-you page.
```

If any step fails, the script logs a clear error and closes the browser cleanly.

## Project Structure

```
src/
  automation.js   # orchestration + browser lifecycle (launch, flow, and guaranteed cleanup)
  formActions.js  # fillContactForm() and submitAndConfirm() - the reusable form actions
  formData.js     # the data entered into the form, separated from the logic
screenshots/      # evidence: the completed form, captured before submitting
```

## Key Decisions

**Library, not the `@playwright/test` runner.** The brief asked for _"a simple automation"_ using the Playwright _library_, and a single linear flow doesn't need a test framework's config, retries, and reporting as that might be over-engineering.

**User-facing locators (`getByLabel` / `getByRole`), not CSS `#id` selectors.** Playwright recommends locating elements the way a user does, by their visible label rather than by implementation details. `getByLabel("Name")` is resilient to a CSS/DOM refactor that renames an id, and it implicitly verifies the form's label-input accessibility wiring (the same association a screen reader follows). The trade-off is coupling to the label _text_, which is acceptable for a stable form.

**Separation of concerns.** Data (`formData.js`), reusable actions (`formActions.js`), and orchestration (`automation.js`) are separated so each has one reason to change so testing different input means swapping one file, untouched logic.

**Centralized error handling.** The whole flow is wrapped in `try / catch / finally`: the browser always closes in `finally` (no leaked/zombie processes), and on failure the script logs the error. Success is confirmed by waiting for the thank-you URL, then logging.
