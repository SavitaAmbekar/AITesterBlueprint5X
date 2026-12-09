import { expect, Locator, Page } from '@playwright/test';
import { loginTestData } from '../test-data/loginTestData';

export class LoginPage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly rememberMeInput: Locator;
  readonly rememberMeLabel: Locator;
  readonly signInButton: Locator;
  readonly errorMessage: Locator;

  constructor(private readonly page: Page) {
    this.emailInput = page.locator("xpath=//input[@id='login-username']");
    this.passwordInput = page.locator("xpath=//input[@id='login-password']");
    this.rememberMeInput = page.locator("xpath=//input[@id='checkbox-remember']");
    this.rememberMeLabel = page.locator("xpath=//label[@for='checkbox-remember']");
    this.signInButton = page.locator("xpath=//button[@id='js-login-btn']");
    this.errorMessage = page.locator("xpath=//div[@id='js-notification-box-msg']");
  }

  async open(): Promise<void> {
    try {
      await this.page.goto(loginTestData.route, { waitUntil: 'domcontentloaded' });
      await expect(this.emailInput).toBeVisible();
    } catch (error) {
      throw new Error('Unable to open the VWO login page.', { cause: error });
    }
  }

  async enterCredentials(email: string, password: string): Promise<void> {
    try {
      await this.emailInput.fill(email);
      await this.passwordInput.fill(password);
    } catch (error) {
      throw new Error('Unable to enter login credentials.', { cause: error });
    }
  }

  async setRememberMe(checked: boolean): Promise<void> {
    try {
      const currentState = await this.rememberMeInput.isChecked();
      if (currentState !== checked) {
        await this.rememberMeLabel.click();
      }
      await expect(this.rememberMeInput).toBeChecked({ checked });
    } catch (error) {
      throw new Error(`Unable to set Remember me to ${checked}.`, { cause: error });
    }
  }

  async submit(): Promise<void> {
    try {
      await this.signInButton.click();
    } catch (error) {
      throw new Error('Unable to submit the VWO login form.', { cause: error });
    }
  }

  async isEmailValid(): Promise<boolean> {
    try {
      return await this.emailInput.evaluate((element) => (element as HTMLInputElement).checkValidity());
    } catch (error) {
      throw new Error('Unable to check email format validity.', { cause: error });
    }
  }
}
