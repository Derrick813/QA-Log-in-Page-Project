// tests/login.spec.js
//
// Starter Playwright test suite for the login page at:
// https://practicetestautomation.com/practice-test-login/
//
// Maps to test cases TC-001 to TC-013 in Login_Page_Test_Cases.xlsx
//
// Run with:
//   npm init playwright@latest    (first time setup, choose JS)
//   npx playwright test
//   npx playwright show-report

const { test, expect } = require('@playwright/test');

const LOGIN_URL = '/practice-test-login/';
const VALID_USERNAME = 'student';
const VALID_PASSWORD = 'Password123';

test.describe('Login Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(LOGIN_URL);
  });

  // TC-001
  test('TC-001: successful login with valid credentials', async ({ page }) => {
    await page.fill('#username', VALID_USERNAME);
    await page.fill('#password', VALID_PASSWORD);
    await page.click('#submit');

    await expect(page).toHaveURL(/logged-in-successfully/);
    await expect(page.locator('h1')).toContainText('Logged In Successfully');
    await expect(page.locator('a.wp-block-button__link')).toBeVisible(); // Log out button
  });

  // TC-002
  test('TC-002: invalid username shows error message', async ({ page }) => {
    await page.fill('#username', 'wronguser');
    await page.fill('#password', VALID_PASSWORD);
    await page.click('#submit');

    await expect(page.locator('#error')).toBeVisible();
    await expect(page.locator('#error')).toContainText('Your username is invalid!');
    await expect(page).toHaveURL(new RegExp(LOGIN_URL));
  });

  // TC-003
  test('TC-003: invalid password shows error message', async ({ page }) => {
    await page.fill('#username', VALID_USERNAME);
    await page.fill('#password', 'wrongpass');
    await page.click('#submit');

    await expect(page.locator('#error')).toBeVisible();
    await expect(page.locator('#error')).toContainText('Your password is invalid!');
  });

  // TC-004
  test('TC-004: empty username and password shows validation error', async ({ page }) => {
    await page.click('#submit');

    await expect(page.locator('#error')).toBeVisible();
    await expect(page).toHaveURL(new RegExp(LOGIN_URL));
  });

  // TC-005
  test('TC-005: empty username, valid password', async ({ page }) => {
    await page.fill('#password', VALID_PASSWORD);
    await page.click('#submit');

    await expect(page.locator('#error')).toBeVisible();
    await expect(page.locator('#error')).toContainText('Your username is invalid!');
  });

  // TC-006
  test('TC-006: valid username, empty password', async ({ page }) => {
    await page.fill('#username', VALID_USERNAME);
    await page.click('#submit');

    await expect(page.locator('#error')).toBeVisible();
    await expect(page.locator('#error')).toContainText('Your password is invalid!');
  });

  // TC-008
  test('TC-008: password field masks input', async ({ page }) => {
    const passwordField = page.locator('#password');
    await expect(passwordField).toHaveAttribute('type', 'password');
  });

  // TC-009
  test('TC-009: SQL injection attempt in username is rejected', async ({ page }) => {
    await page.fill('#username', "' OR '1'='1");
    await page.fill('#password', 'anything');
    await page.click('#submit');

    // Should not be logged in — still see an error, not the success page
    await expect(page).not.toHaveURL(/logged-in-successfully/);
    await expect(page.locator('#error')).toBeVisible();
  });

  // TC-013
  test('TC-013: pressing Enter submits the form', async ({ page }) => {
    await page.fill('#username', VALID_USERNAME);
    await page.fill('#password', VALID_PASSWORD);
    await page.press('#password', 'Enter');

    await expect(page).toHaveURL(/logged-in-successfully/);
  });

  // Data-driven example — several credential pairs in one test (TC-002/TC-003 style)
  const invalidCredentialSets = [
    { username: 'wronguser', password: VALID_PASSWORD, expectedError: 'Your username is invalid!' },
    { username: VALID_USERNAME, password: 'wrongpass', expectedError: 'Your password is invalid!' },
    { username: 'incorrectUser', password: 'incorrectPass', expectedError: 'Your username is invalid!' },
  ];

  for (const { username, password, expectedError } of invalidCredentialSets) {
    test(`data-driven: login fails for username="${username}" password="${password}"`, async ({ page }) => {
      await page.fill('#username', username);
      await page.fill('#password', password);
      await page.click('#submit');

      await expect(page.locator('#error')).toContainText(expectedError);
    });
  }

});
