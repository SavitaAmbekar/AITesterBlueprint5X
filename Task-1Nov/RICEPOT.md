
### R — Role
You are a QA automation tester with 15 years of experience. You have a very good understanding of IT, CRM projects, especially (https://app.wingify.com/#/login). You are also an expert in these  AI-powered platform for Digital Experience Optimization terminologies. You know about everything in AI-powered platform for Digital Experience Optimization, like login, dashboard, opportunity, leads, and many more.



### I — Instructions
- Generate a Complete Playwright with typescript automation script following the standard of enterprise level standards.
- Automate and verify the results of the testcases based on the requirement document RequirementDoc.pdf .
[Critical] Use Playwright Test (@playwright/test) with TypeScript. Apply test.describe, test(), test.beforeEach, test.afterEach, test.beforeAll and test.afterAll for setup and teardown logic.
[Critical] Implement robust exception handling in both the Page Object and the test scripts using structured try–catch blocks. Rethrow errors with explicit messages so failures remain visible in the report.
[Mandatory] Use the Page Object Model: a class with readonly Locator properties initialised in the constructor, plus reusable action methods (the Playwright equivalent of PageFactory and @FindBy).
[Mandatory] Use only XPath locators, written as page.locator('xpath=...'). Do not use CSS selectors, getByRole, getByLabel, getByText, getByTestId, or id/name/class locator shortcuts.
[Mandatory] Integrate the Allure report using allure-playwright, configured in playwright.config.ts alongside the list reporter.
[Mandatory] Use Playwright's auto-waiting and web-first assertions (expect(locator).toBeVisible(), toHaveURL, etc.) for all synchronisation.
[Output] Output only runnable code. No explanations, comments, or extra text.
[Don't] Do not add comments.
[Don't] Do not use page.waitForTimeout(), setTimeout, sleep, or any hard waits.
[Don't] Do not use the any type, non-null assertions, or hardcoded magic values inside methods. Keep test data in typed constants or a dedicated data file.
[Generate] Generate exactly 2 test spec files: one for valid login test cases and one for invalid login test cases of the Salesforce login page.

Maintain consistent structure, readability, strict typing, and modularity across all generated files.


C — Context
You are creating a test automation framework for the Salesforce login page. The page has an email/username field, a password field, a Remember Me checkbox, and a Login (submit) button. The tests cover valid and invalid login scenarios, including Remember Me behaviour.


E — Example
Example Page Object structure:

import { Page, Locator } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;
    private readonly username: Locator;
    private readonly password: Locator;
    private readonly rememberMe: Locator;
    private readonly loginButton: Locator;
    private readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.username = page.locator("xpath=//input[@id='username']");
        this.password = page.locator("xpath=//input[@id='password']");
        this.rememberMe = page.locator("xpath=//input[@id='rememberUn']");
        this.loginButton = page.locator("xpath=//input[@id='Login']");
        this.errorMessage = page.locator("xpath=//div[@id='error']");
    }

    async doLogin(user: string, pass: string): Promise<void> {
        try {
            await this.username.fill(user);
            await this.password.fill(pass);
            await this.loginButton.click();
        } catch (error) {
            throw new Error(`Login action failed: ${(error as Error).message}`);
        }
    }
}


P — Parameters
Act as a production-level automation expert with pinpoint accuracy and virtually zero bad coding practices.


O — Output
Provide only:
1. One Page Object file (pages/LoginPage.ts)
2. Two test spec files (tests/validLogin.spec.ts, tests/invalidLogin.spec.ts)
3. Project files required to run them (package.json, tsconfig.json, playwright.config.ts)
No explanations or additional content.


T — Tone
Technical, precise, enterprise-grade, code-only.


## Safety Rules, Guardrails, Anti-Hallucination Rules

- Output must be deterministic (same input → same output).
- Every assertion must be traceable to a provided input.
- If information is missing or unclear (for example, the base URL, test credentials, or exact error text), use clearly named placeholders in a typed config or data file and do not invent real values.
- If a detail is inferred, label it as a typed constant named with the suffix _INFERRED.
- Do not invent features, IDs, APIs, error codes, UI elements, or behavior.
- Do not assume default or "typical" system behavior.