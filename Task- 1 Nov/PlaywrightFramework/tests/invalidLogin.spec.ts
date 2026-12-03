import { expect, test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { loginTestData, VWO_BASE_URL } from '../test-data/loginTestData';

test.describe('VWO invalid login', () => {
  let loginPage: LoginPage | undefined;

  const getLoginPage = (): LoginPage => {
    if (!loginPage) {
      throw new Error('Login page was not initialized for this test.');
    }
    return loginPage;
  };

  test.beforeAll(() => {
    try {
      new URL(loginTestData.route, VWO_BASE_URL);
    } catch (error) {
      throw new Error('VWO invalid-login suite setup failed.', { cause: error });
    }
  });

  test.beforeEach(async ({ page }) => {
    try {
      loginPage = new LoginPage(page);
      await loginPage.open();
    } catch (error) {
      throw new Error('Unable to prepare the VWO invalid-login test.', { cause: error });
    }
  });

  test.afterEach(() => {
    loginPage = undefined;
  });

  test.afterAll(async () => {
    try {
      loginPage = undefined;
    } catch (error) {
      throw new Error('Unable to clean up the VWO invalid-login suite.', { cause: error });
    }
  });

  test('displays the authentication error for invalid credentials', async () => {
    try {
      const pageObject = getLoginPage();
      await pageObject.enterCredentials(
        loginTestData.invalidCredentials.email,
        loginTestData.invalidCredentials.password
      );
      await pageObject.submit();
      await expect(pageObject.errorMessage).toHaveText(loginTestData.expectedInvalidCredentialsMessage);
      await expect(pageObject.emailInput).toBeVisible();
    } catch (error) {
      throw new Error('Invalid VWO credential verification failed.', { cause: error });
    }
  });

  test('rejects malformed email input', async ({ page }) => {
    try {
      const pageObject = getLoginPage();
      await pageObject.enterCredentials(loginTestData.malformedEmail, loginTestData.invalidCredentials.password);
      await pageObject.submit();
      await expect(page).toHaveURL(loginTestData.loginUrlPattern);
      expect(await pageObject.isEmailValid()).toBe(false);
    } catch (error) {
      throw new Error('Malformed VWO email verification failed.', { cause: error });
    }
  });
});
