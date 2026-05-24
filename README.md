Test automation framework for Najiz using:

- JavaScript
- Playwright
- Page Object Model (POM)
- Allure Reporting


## Prerequisites

Install the following before starting:

- Node.js (LTS version recommended)
- npm

Check installation:

```bash
node -v
npm -v
```

---

## Installation

Clone or download the project.

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

---

## Run Tests

Run all tests:

```bash
npx playwright test
or
npm test
```

Run specific test file:

```bash
npx playwright test tests/login.spec.js
```

Run tests in headed mode (browser visible):

```bash
npx playwright test --headed
```

Run specific browser:

```bash
npx playwright test --project=chromium
```

---

## Allure Reporting

### Generate report

After running tests:

```bash
npm run allure:generate
or
allure generate allure-results --clean -o allure-report


```

### Open report

```bash
npm run allure:open
or
allure open allure-report
```

Or generate + open in one command:

```bash
allure serve allure-results
```

---

## Test Features

Current framework supports:

- Page Object Model (POM)
- Step reporting in Allure
- Test descriptions
- Success & failure screenshots
- Login navigation validation

Example Allure report includes:

- Test case title
- Description
- Steps
- Screenshots
- Execution status

---

## Example Test Flow

Current automation:

1. Navigate to Najiz landing page
2. Hover on **أفراد** card
3. Click **تسجيل الدخول**
4. Verify national login page is visible

---

## Playwright Commands

Run tests:

```bash
npx playwright test
```

Open Playwright UI mode:

```bash
npx playwright test --ui
```

Debug mode:

```bash
npx playwright test --debug
```

Show report:

```bash
npx playwright show-report
```

---

## Allure History (Execution Trend)

To preserve execution history between runs:

Copy previous history:

```bash
cp -r allure-report/history allure-results/history
```

Then generate report again:

```bash
allure generate allure-results --clean -o allure-report
```

This enables:

- Execution trend
- Pass/fail history
- Duration trend
- Stability tracking

---

## Troubleshooting

### No tests found

Make sure:

```bash
npx playwright test
```

is executed from project root.

Also verify test files follow:

```text
*.spec.js
```

Example:

```text
login.spec.js
```

---

### Allure command not found

Install Allure CLI:

Mac:

```bash
brew install allure
```

Windows:

```bash
npm install -g allure-commandline
```

Verify:

```bash
allure --version
```

---

## Useful Commands

```bash
npm install
npx playwright install
npm test
npx playwright test
allure serve allure-results
```