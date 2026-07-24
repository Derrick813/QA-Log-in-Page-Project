# Login Page QA Practice Project

Practice project testing the login page at
https://practicetestautomation.com/practice-test-login/

## Contents
- `Login_Page_Test_Cases.xlsx` — manual test case list (20 cases) with a Summary tab
- `tests/login.spec.js` — Playwright automated tests covering the core cases
- `playwright.config.js` — Playwright config (Chromium, screenshots/video on failure)

## Setup
```bash
npm init playwright@latest
# choose: JavaScript, tests folder = tests, GitHub Actions = optional
npx playwright test
npx playwright show-report
```

## Valid test credentials (practicetestautomation.com)
- username: `student`
- password: `Password123`

## Next steps
- [ ] Log manual bugs found as GitHub Issues, with OBS/Loom recordings attached
- [ ] Build a Postman collection against https://reqres.in/api/login (TC-019, TC-020)
- [ ] Set up a local MySQL `users` table in Workbench/DBeaver to practice DB verification queries
- [ ] Record a short Loom walkthrough summarizing the test plan and automation run
