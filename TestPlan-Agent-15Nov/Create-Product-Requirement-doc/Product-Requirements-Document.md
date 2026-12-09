# Product Requirements Document: Login Functionality

## 1. Document Overview

### 1.1 Document Purpose

This document defines the product and quality requirements for the login functionality of Automation Exercise. It provides a testable requirement baseline for manual and automation QA analysis.

### 1.2 Application Information

| Item | Detail |
|---|---|
| Application name | Automation Exercise |
| Application URL | https://www.automationexercise.com |
| Login URL | https://www.automationexercise.com/login |
| Feature name | Login functionality |
| Document audience | QA engineers, automation engineers, functional testers, business analysts, and product managers |

### 1.3 Scope

This document covers the login form, credential submission, login success and failure behavior, field validation, authentication-related navigation, session behavior observable at the login boundary, and relevant non-functional requirements.

### 1.4 Document Objectives

- Establish clear and testable functional requirements.
- Separate observed behavior from assumptions and recommendations.
- Enable QA teams to derive positive and negative scenarios independently.
- Identify unverified behavior and testing limitations.
- Provide requirement-to-scenario traceability.

### 1.5 Analysis Status Legend

- **Verified**: Directly observed in the application or source HTML.
- **Not Verified**: A valid test account or additional execution was unavailable.
- **Inferred**: Reasonable interpretation, but not directly confirmed.
- **Recommended**: Desired product behavior when stronger behavior is appropriate.

## 2. Feature Overview

### 2.1 Purpose

The login functionality allows a registered user to authenticate with an email address and password and access authenticated application features.

### 2.2 Feature Description

The login page presents a login form and a separate new-user signup form. The login form contains an email field, password field, and Login button. Submission is processed by the `/login` POST endpoint.

### 2.3 User Interactions

- Enter an email address.
- Enter a password.
- Submit the form using the Login button or keyboard submission.
- Receive browser-level validation for blank or malformed values.
- Receive an application-level authentication error for rejected credentials.
- For successful authentication, navigate to the authenticated area or account state.
- Continue or end an authenticated session through application navigation.

### 2.4 Expected Outcomes

- Valid registered credentials should create or use an authenticated session and allow access to protected features.
- Invalid credentials should remain unauthenticated and receive a clear, non-enumerating failure response.
- Blank or malformed fields should not be submitted as valid credentials.
- Authentication state and navigation should remain consistent across refresh and browser history behavior.

## 3. Scope

### 3.1 In Scope

- Login page load and initial state.
- Email and password fields.
- Login button behavior.
- HTML5 and browser validation.
- Server-side invalid-credential response.
- Invalid email, password, empty-field, and combined-input scenarios.
- Successful login behavior, when verifiable.
- Logout and session behavior, when verifiable.
- Refresh, back/forward navigation, and repeated submission, as recommendations or verification targets.
- Security, usability, responsiveness, accessibility, compatibility, and reliability requirements.

### 3.2 Out of Scope

- Creating a permanent test account.
- Signup/account-registration requirements except as they relate to obtaining login credentials.
- Password reset and recovery functionality.
- Social or third-party authentication.
- Account lockout implementation details unless exposed during login.
- CAPTCHA, MFA, and identity-provider configuration unless explicitly visible.
- Authentication API contract details not exposed by the login workflow.

## 4. User Roles and Preconditions

| User or role | Description |
|---|---|
| Registered user | An account exists in the application. |
| Unregistered user | No account exists for the submitted email address. |
| Valid credentials user | A registered email and corresponding password are available. |
| Invalid credentials user | One or both credential values are incorrect or syntactically invalid. |
| Unauthenticated visitor | No valid authenticated session exists. |

### Preconditions

- The login page is available at `/login`.
- The user can access the site over a supported browser.
- JavaScript is either enabled or disabled according to the browser test condition.
- For success, refresh, session, and logout verification, valid test credentials must be available.
- The browser accepts CSRF cookies and the login request includes the same-origin referer.

## 5. UI Components and Field Specifications

| Component | Type | Input type/name | Mandatory | HTML behavior | Observed or expected behavior |
|---|---|---|---|---|---|
| Login heading | Heading | - | - | Static text | Displays “Login to your account”. |
| Email Address | Text input | `email`, `name=email`, `data-qa=login-email` | Required | HTML `required`; browser email syntax validation | Placeholder is “Email Address”. Submitted value is retained after an invalid login response. |
| Password | Password input | `password`, `name=password`, `data-qa=login-password` | Required | HTML `required` | Placeholder is “Password”. The entered value is not masked by the application design; browser masking occurs by input type. |
| Login | Submit button | `button`, `data-qa=login-button`, class `btn btn-default` | - | Submits `/login` with method `POST` | Initiates credential validation. |
| Authentication error | Paragraph | - | - | No dedicated HTML field | Displays an inline red response after credential rejection. |
| CSRF token | Hidden input | `csrfmiddlewaretoken` | Required by server | Hidden from the user | The form includes a current CSRF token. |

### 5.1 Login Page Initial State

- The email and password fields are initially empty.
- The initial page has no login success or login failure message.
- The page includes the Login form and a separate New User Signup form.
- The page is titled “Automation Exercise - Signup / Login”.

### 5.2 Email Field Rules

- The field is required.
- The browser applies HTML email-format validation.
- The browser blocks submission for a missing `@` symbol.
- A valid-format email should be sent to the server for authentication.
- Leading or trailing spaces should be handled consistently; exact server behavior is not verified.
- No application-level minimum or maximum length constraint is observed.

### 5.3 Password Field Rules

- The field is required.
- The field uses password input masking.
- No observed minimum length, maximum length, character rule, or complexity rule is exposed.
- The password is submitted to `/login` using a POST form.
- Password trimming or normalization behavior is not verified.

## 6. Functional Requirements

| Requirement ID | Requirement title | Detailed description | Preconditions | User action | Expected system behavior | Priority | Verification status |
|---|---|---|---|---|---|---|---|
| LOGIN_FR_001 | Login page availability | The system shall expose a login interface at `/login`. | Application is accessible. | Open the login URL. | The page title and “Login to your account” heading are displayed. | High | Verified |
| LOGIN_FR_002 | Email field presence | The system shall provide a required email input named `email`. | Login page is loaded. | View or interact with the email field. | The field is an email input with placeholder “Email Address”. | High | Verified |
| LOGIN_FR_003 | Password field presence | The system shall provide a required password input named `password`. | Login page is loaded. | View or interact with the password field. | The field masks password characters and prevents server submission while empty. | High | Verified |
| LOGIN_FR_004 | Required-field browser validation | Both credential fields shall be marked required. | Login page is loaded. | Submit while one or both fields are empty. | Browser validation shall prevent submission and identify the missing field. | High | Verified |
| LOGIN_FR_005 | Email syntax browser validation | The email field shall use HTML email input behavior. | Login page is loaded. | Enter a value missing `@` or otherwise invalid for the browser. | Browser validation shall prevent submission and explain the syntax issue. | High | Verified |
| LOGIN_FR_006 | Login submission | The system shall submit credentials using a POST request to `/login`. | Both required fields contain values and pass browser validation. | Select Login or keyboard-submit the form. | The server shall evaluate the credentials and return success or failure behavior. | High | Verified |
| LOGIN_FR_007 | CSRF protection | The login form shall include a CSRF token and accept requests only with valid same-site request context. | Login page is loaded. | Submit the login form normally. | The server shall process a CSRF-valid request. A missing referer or invalid CSRF context shall be rejected. | High | Verified |
| LOGIN_FR_008 | Invalid credential rejection | The system shall reject an incorrect email/password combination. | Login page is loaded. | Submit invalid credentials. | The page shall remain unauthenticated and display “Your email or password is incorrect!”. | High | Verified |
| LOGIN_FR_009 | Unregistered email rejection | The system shall reject credentials that do not identify a registered account. | Login page is loaded. | Submit an unregistered email with a password. | The system shall remain unauthenticated and should not reveal account registration status. | High | Recommended |
| LOGIN_FR_010 | Credential value retention | The system shall retain entered credential values after an invalid server response only as permitted by product security policy. | Invalid login submission occurs. | Submit invalid credentials. | Email remains populated and password remains populated in the observed invalid response. | Medium | Verified |
| LOGIN_FR_011 | Successful authentication | A registered user shall be authenticated when the submitted email and password match. | A valid test account is available. | Submit the registered email and password. | The system shall establish authentication and navigate to the authenticated state. | High | Not Verified |
| LOGIN_FR_012 | Post-login navigation | The authenticated session shall direct the user to the intended post-login page and expose the authenticated menu state. | Successful authentication occurs. | Complete login. | The post-login destination and menu state shall be consistent and defined by product behavior. | High | Not Verified |
| LOGIN_FR_013 | Authenticated login-page behavior | An authenticated user shall not receive a conflicting unauthenticated login experience on `/login`. | A valid authenticated session exists. | Open `/login`. | The system shall redirect or present an appropriate authenticated state. | High | Not Verified |
| LOGIN_FR_014 | Logout termination | Logout shall terminate access for the authenticated session. | A successful login session exists. | Log out and access the protected area. | Protected access shall require authentication and the previous session shall no longer remain valid. | High | Not Verified |
| LOGIN_FR_015 | Session refresh behavior | An active authenticated session shall survive an allowed page refresh. | Valid login and active session exist. | Refresh an authenticated page. | Authentication state shall remain unchanged until session expiration or logout. | High | Not Verified |
| LOGIN_FR_016 | Session back/forward behavior | Browser history navigation shall not expose a stale authenticated state after logout or session expiration. | Session state exists. | Use browser Back or Forward. | The system shall enforce current server-side authentication state. | High | Not Verified |
| LOGIN_FR_017 | Protected-route enforcement | Unauthenticated users shall not access protected account resources directly. | No authenticated session exists. | Open a protected URL. | The system shall deny access or redirect to login. | High | Recommended |
| LOGIN_FR_018 | Rate limiting and repeated submissions | The system should protect repeated authentication attempts. | Login endpoint is available. | Submit repeated invalid credentials. | Excessive attempts should be throttled or otherwise protected without exposing account information. | High | Recommended |
| LOGIN_FR_019 | Secure credential transport | Credential submission shall use HTTPS and appropriate request protections. | Login page is available. | Submit credentials. | Credentials shall be transmitted over HTTPS and CSRF protection shall remain effective. | High | Verified for HTTPS and CSRF context |

## 7. Positive Functional Scenarios

| Scenario ID | Scenario description | Preconditions | Input conditions | User action | Expected result |
|---|---|---|---|---|---|
| LOGIN_POS_001 | Open login page | The application is reachable. | No credentials entered. | Navigate to `/login`. | Login page and both credential fields are displayed. |
| LOGIN_POS_002 | Login with valid registered credentials | A valid registered account is available. | Correct registered email and matching password. | Enter both values and select Login. | Authentication succeeds and the authenticated state or post-login page is established. Verification status: Not Verified. |
| LOGIN_POS_003 | Login using keyboard submission | A valid account is available and the login form is focused. | Correct registered email and matching password. | Press Enter in a credential field or activate the form submit control. | The form behaves consistently with Login button submission. Verification status: Not Verified. |
| LOGIN_POS_004 | Refresh after successful login | Successful authentication and active session exist. | Valid session cookie or server-side session. | Refresh the authenticated page. | Authentication remains active. Verification status: Not Verified. |
| LOGIN_POS_005 | Navigate back after successful login | Successful authentication exists. | Valid session is active. | Move back in browser history and then forward. | Authentication state remains consistent and protected content is not presented after it has been invalidated. Verification status: Not Verified. |
| LOGIN_POS_006 | Access login while authenticated | The user is already authenticated. | Valid authenticated session exists. | Open `/login`. | The system redirects or presents an appropriate authenticated view. Verification status: Not Verified. |

## 8. Negative Functional Scenarios

| Scenario ID | Scenario description | Preconditions | Input conditions | User action | Actual observed behavior | Recommended expected behavior |
|---|---|---|---|---|---|---|
| LOGIN_NEG_001 | Both fields empty | Login page loaded. | Email empty; password empty. | Select Login. | Browser required-field validation blocks submission and reports “Please fill out this field.” | Submission is blocked for each missing required field. |
| LOGIN_NEG_002 | Email empty only | Login page loaded. | Email empty; password has a value. | Select Login. | Browser required-field validation blocks submission. | No POST occurs and the missing email is identified. |
| LOGIN_NEG_003 | Password empty only | Login page loaded. | Email is valid format; password empty. | Select Login. | Browser required-field validation blocks submission. | No POST occurs and the missing password is identified. |
| LOGIN_NEG_004 | Missing email at sign | Login page loaded. | `invalid-email`. | Select Login. | Browser reports “Please include an '@' in the email address. 'invalid-email' is missing an '@'.' | Submission is blocked with clear email syntax feedback. |
| LOGIN_NEG_005 | Invalid email domain | Login page loaded. | `user@invalid`. | Select Login. | Exact browser/server behavior not verified. | Browser or server rejects malformed or incomplete domain syntax. |
| LOGIN_NEG_006 | Invalid credentials | Login page loaded. | `invalid.user@example.com` and `wrong-password`. | Select Login. | HTTP 200 login page with exact message “Your email or password is incorrect!” and entered values preserved. | A clear failure should occur without revealing whether email or password is wrong or whether the account exists. |
| LOGIN_NEG_007 | Valid-format unregistered email | Login page loaded. | Unregistered valid-format email and any password. | Select Login. | Not Verified. | Return the same credential-failure response used for invalid credentials. |
| LOGIN_NEG_008 | Valid email with incorrect password | Login page loaded. | Registered-format email; incorrect password. | Select Login. | Not Verified. | Reject authentication and display a non-enumerating failure. |
| LOGIN_NEG_009 | Invalid email with correct password | Login page loaded. | Unregistered or malformed email; password value. | Select Login. | Browser may block malformed format; server behavior for valid-format unregistered email is Not Verified. | Reject authentication. |
| LOGIN_NEG_010 | Invalid email and invalid password | Login page loaded. | Both syntactically or credential-wise invalid. | Select Login. | Not Verified. | Browser validation should run for syntax; server should reject credentials. |
| LOGIN_NEG_011 | Password containing only spaces | Login page loaded. | Password = spaces. | Select Login. | Not Verified. | Browser should either enforce nonblank content or server should reject it as invalid credentials. |
| LOGIN_NEG_012 | Leading or trailing spaces in credentials | Login page loaded. | Email or password with whitespace boundaries. | Select Login. | Not Verified. | Define and consistently apply trimming policy; do not silently alter passwords unless policy explicitly permits it. |
| LOGIN_NEG_013 | Extremely long email | Login page loaded. | Email length far beyond normal values. | Select Login. | Not Verified. | Enforce a safe documented maximum or return validation before authentication. |
| LOGIN_NEG_014 | Extremely long password | Login page loaded. | Password length beyond normal values. | Select Login. | Not Verified. | Enforce or safely process a documented limit without denial of service. |
| LOGIN_NEG_015 | Repeated Login clicks | Login page loaded. | Valid or invalid credentials. | Rapidly activate Login more than once. | Not Verified. | Prevent duplicate submission or make repeated submissions idempotent and protected. |
| LOGIN_NEG_016 | Refresh during login | Login page loaded. | Submission in progress or after failure. | Refresh while submitting or after response. | Not Verified. | Avoid duplicate authentication state changes and present a consistent page. |
| LOGIN_NEG_017 | Back or Forward navigation | Login page loaded or authentication completed. | Any credential state. | Navigate using browser history controls. | Not Verified. | Enforce current authentication state and prevent stale authenticated data from being displayed. |
| LOGIN_NEG_018 | Protected route without login | No authenticated session exists. | Direct protected URL. | Open protected route. | Not Verified. | Redirect to login or return authorization-required response. |
| LOGIN_NEG_019 | Session expiration | An authenticated session existed. | Session cookie or server session expires. | Refresh or open a protected route. | Not Verified. | End authenticated access and redirect or prompt for login. |
| LOGIN_NEG_020 | Authentication service interruption | Login page and network/server are partially unavailable. | Valid credentials. | Select Login. | Not Verified. | Present a safe retryable service error without disclosing credentials or account existence. |

## 9. Field-Level Validation Matrix

| Field name | Validation condition | Input example | Expected behavior | Validation category | Actual observation | Verification status |
|---|---|---|---|---|---|---|
| Email | Required | Empty | Prevent submission and identify required field. | Mandatory | HTML `required`; browser blocks submission. | Verified |
| Email | Email syntax | `invalid-email` | Prevent submission and explain missing `@`. | Format | Browser message: “Please include an '@' in the email address. 'invalid-email' is missing an '@'.' | Verified |
| Email | Missing domain | `user@example` | Browser/server policy determines acceptance. | Format | Not verified. | Not Verified |
| Email | Missing domain dot | `user@example` | Browser may accept while server should apply product policy. | Format | Not verified. | Recommended |
| Email | Unsupported characters | `user<>@example.com` | Reject malformed format. | Format | Not verified. | Not Verified |
| Email | Leading/trailing whitespace | ` user@example.com ` | Apply documented normalization or reject. | Whitespace | No observed limit or trimming behavior. | Not Verified |
| Email | Unregistered account | `new-user@example.com` | Reject without revealing account existence. | Authentication | Not verified. | Recommended |
| Password | Required | Empty | Prevent submission and identify required field. | Mandatory | HTML `required`; browser blocks submission. | Verified |
| Password | Incorrect value | `wrong-password` | Reject authentication. | Authentication | Exact incorrect-credential response displayed. | Verified |
| Password | Spaces only | `   ` | Reject or enforce as invalid. | Whitespace | Not verified. | Recommended |
| Password | Leading/trailing whitespace | ` password ` | Apply documented password policy without accidental trimming. | Whitespace | Not verified. | Recommended |
| Password | Boundary length | Very short or very long value | Apply documented limits and reject unsafe values. | Boundary | No limit observed. | Not Verified |
| Password | Special characters | `P@ss!word#123` | Process safely without URL or script interpretation. | Character handling | Not verified. | Recommended |
| Password | Unicode characters | `пароль` or `密碼` | Apply a consistent encoding and authentication policy. | Encoding | Not verified. | Recommended |

## 10. Business Rules

| Rule ID | Rule | Classification | Status |
|---|---|---|---|
| LOGIN_BR_001 | A login attempt requires both email and password fields. | Mandatory fields | Verified |
| LOGIN_BR_002 | Browser email syntax validation runs before server submission. | Browser validation | Verified |
| LOGIN_BR_003 | Invalid credentials result in “Your email or password is incorrect!”. | Authentication failure | Verified |
| LOGIN_BR_004 | Invalid server responses return HTTP 200 on the observed login attempt, with an inline error in the page. | HTTP behavior | Verified for an invalid credential response |
| LOGIN_BR_005 | The email value is retained after an invalid credential response. | UI behavior | Verified |
| LOGIN_BR_006 | Password value is retained after an invalid credential response in the tested browser workflow. | UI behavior | Verified |
| LOGIN_BR_007 | Authentication state shall be server-side and enforceable for protected resources. | Security | Inferred/Recommended |
| LOGIN_BR_008 | Login failure shall not distinguish between an unregistered email and an incorrect password. | Security | Recommended |
| LOGIN_BR_009 | A valid registered email/password pair shall create an authenticated session. | Authentication | Not Verified |
| LOGIN_BR_010 | CSRF state should remain associated with the browser session and should be rotated after successful authentication. | Security | Inferred/Recommended |
| LOGIN_BR_011 | Logout shall invalidate the active session. | Session | Not Verified |
| LOGIN_BR_012 | Session expiration behavior shall invalidate protected access. | Session | Not Verified |

## 11. Error and Success Messages

| Triggering condition | Actual message | Actual behavior | Recommended message or behavior | Status |
|---|---|---|---|---|
| Empty email | “Please fill out this field.” | Browser native validation, submission blocked. | Clear, accessible required-field message. | Verified |
| Empty password | “Please fill out this field.” | Browser native validation, submission blocked. | Clear, accessible required-field message. | Verified |
| Email missing `@` | “Please include an '@' in the email address. 'invalid-email' is missing an '@'.' | Browser native validation, submission blocked. | Clear email-format guidance. | Verified |
| Invalid or unrecognized credentials | “Your email or password is incorrect!” | Inline red paragraph on login page; HTTP 200 observed; email and password values remain. | The same generic credential failure message should be used for all authentication failures. | Partially Verified |
| Missing CSRF context or referer | Server rendered a 403 CSRF failure page with “CSRF verification failed. Request aborted.” | Direct browser-submission context must include referer and CSRF token. | Normal users should not encounter this because browser form behavior supplies the context; security errors should be logged and presented safely. | Verified for malformed direct POST |
| Successful login | No success message was observed because valid credentials were unavailable. | Not verified. | Success navigation and authenticated menu state should be clearly defined. | Not Verified |
| Account locked or excessive attempts | No message observed. | Not verified. | If implemented, communicate the restriction securely and consistently. | Not Verified |

## 12. User Workflow and Navigation

### 12.1 Textual Workflow

1. User opens `/login`.
2. The login form displays required email and password fields.
3. The browser validates required and email-format constraints.
4. When browser validation passes, the form sends a POST request to `/login` with the CSRF token.
5. For invalid credentials, the server renders the login page and displays “Your email or password is incorrect!”.
6. The user remains unauthenticated and may correct and resubmit credentials.
7. For valid credentials, the server should create or renew an authenticated session and navigate to the authenticated area.
8. Logout or session expiration should remove authenticated access.

### 12.2 Login Flowchart

```mermaid
flowchart TD
    A[Open /login] --> B{Fields entered?}
    B -->|No| C[Browser required-field validation]
    C --> A
    B -->|Yes| D{Email format valid?}
    D -->|No| E[Browser email-format validation]
    E --> A
    D -->|Yes| F[POST /login with CSRF token]
    F --> G{CSRF valid?}
    G -->|No| H[CSRF rejection]
    G -->|Yes| I{Credentials registered and valid?}
    I -->|No| J[Show: Your email or password is incorrect]
    J --> A
    I -->|Yes| K[Create or renew authenticated session]
    K --> L[Navigate to authenticated area]
    L --> M{Logout or session expires?}
    M -->|No| L
    M -->|Yes| N[End authenticated access]
    N --> A
```

## 13. Non-Functional Requirements

| Area | Requirement | Verification classification |
|---|---|---|
| Security | Authentication shall use HTTPS. | Verified for page URL and form transport context |
| Security | CSRF protection shall be included and validated. | Verified |
| Security | Authentication failures shall not reveal whether an email is registered. | Recommended |
| Security | Password values shall not appear in logs or URLs. | Recommended |
| Security | Repeated failures should be throttled or monitored. | Recommended |
| Security | Session identifiers shall be protected and invalidated on logout. | Not Verified |
| Performance | Login response should be timely and provide usable feedback. | Not Verified |
| Usability | Validation should identify missing or malformed fields clearly. | Verified for browser native validation |
| Usability | Invalid credential feedback should be visible near the form. | Verified |
| Usability | The login action should be keyboard accessible. | Recommended |
| Accessibility | Fields shall have programmatic names or labels. | Placeholder/DOM name verified; accessible label quality should be verified in assistive technology |
| Accessibility | Native or custom validation should be usable by keyboard and screen readers. | Recommended |
| Reliability | Network or server interruption shall not produce a misleading authentication success. | Recommended |
| Browser compatibility | Login behavior should be consistent across supported modern browsers. | Not Verified |
| Responsiveness | Login fields and controls should remain usable at mobile and desktop widths. | Not Verified |
| Session management | Refresh, history navigation, logout, and expiration shall preserve the correct authentication state. | Not Verified |
| Observability | Authentication failures and security rejections should be logged without logging passwords. | Recommended |

### 13.1 Observed Browser Compatibility

- The login interface was loaded successfully in a Chromium-based browser.
- Mixed-content console warnings were observed for blocked legacy font stylesheets.
- Those warnings are not directly part of login submission but may affect visual rendering.

## 14. Boundary Conditions and Edge Cases

| Edge condition | Classification | Requirement |
|---|---|---|
| Empty email | Verified | Browser required-field validation blocks submission. |
| Empty password | Verified | Browser required-field validation blocks submission. |
| Missing `@` in email | Verified | Browser email validation blocks submission. |
| Extremely long email | Recommended for testing | System should enforce or safely handle documented limits. |
| Extremely long password | Recommended for testing | System should enforce or safely handle documented limits. |
| Email with leading/trailing spaces | Not Verified | Define normalization behavior and apply consistently. |
| Password with leading/trailing spaces | Not Verified | Preserve or normalize passwords according to an explicit security policy. |
| Password with special characters | Not Verified | Handle characters without SQL, URL, HTML, or script interpretation. |
| Unicode email or password | Not Verified | Apply consistent UTF-8 encoding and authentication policy. |
| Rapid repeated submissions | Not Verified | Prevent duplicate effects and apply abuse controls. |
| Network interruption during login | Recommended for testing | Preserve a safe unauthenticated state and allow retry. |
| Server HTTP 500 or 503 | Recommended for testing | Display a generic retryable error and do not report success. |
| Multiple browser tabs | Not Verified | Authenticate and logout consistently across tabs based on shared session behavior. |
| Session expiration | Not Verified | Require renewed authentication for protected resources. |
| Concurrent login attempts | Not Verified | Session and credential behavior should remain deterministic. |
| Browser refresh after submission | Not Verified | Avoid duplicate login effects and maintain consistent state. |
| Browser refresh after invalid credentials | Recommended for testing | Clearing a stale error or retained values should follow product policy. |
| Back/Forward navigation | Not Verified | Enforce current server-side authentication state. |
| Direct access to protected route | Not Verified | Redirect or deny access for unauthenticated users. |

## 15. Dependencies and Assumptions

### 15.1 Dependencies

- Automation Exercise application availability.
- Registered-user directory or test account service.
- CSRF token generation and cookie handling.
- Server-side authentication and session services.
- DNS and HTTPS connectivity.
- Supported browser and network configuration.

### 15.2 Assumptions

- The login URL and form structure are as observed on the analysis date.
- Valid registered credentials may not be available in a public demo environment.
- Browser native validation wording may differ by browser and locale.
- No success or logout behavior is assumed without verification.
- The generic invalid-credentials message is intended to reduce account disclosure.
- Session timeout duration is not specified and is not verified.

### 15.3 Analysis Limitations

- Successful login was not verified because valid test credentials were unavailable.
- Account creation could not be completed reliably in the command-line HTTP environment.
- Browser automation confirmed invalid credentials, HTML required validation, and email-format validation.
- Browser refresh, browser history, logout, session expiration, and protected-route behavior were not verified.
- Password and email boundaries are not documented in the observed HTML.
- HTTP or network behavior outside the login form was not exhaustively verified.

## 16. Requirement Traceability Matrix

| Requirement ID | Requirement description | Positive Scenario IDs | Negative Scenario IDs |
|---|---|---|---|
| LOGIN_FR_001 | Login page availability | LOGIN_POS_001 | - |
| LOGIN_FR_002 | Email field presence | LOGIN_POS_001 | LOGIN_NEG_001, LOGIN_NEG_002, LOGIN_NEG_004 |
| LOGIN_FR_003 | Password field presence | LOGIN_POS_001 | LOGIN_NEG_001, LOGIN_NEG_003, LOGIN_NEG_011 |
| LOGIN_FR_004 | Required-field browser validation | - | LOGIN_NEG_001, LOGIN_NEG_002, LOGIN_NEG_003 |
| LOGIN_FR_005 | Email syntax browser validation | - | LOGIN_NEG_004, LOGIN_NEG_005, LOGIN_NEG_009 |
| LOGIN_FR_006 | Login submission | LOGIN_POS_002, LOGIN_POS_003 | LOGIN_NEG_006 to LOGIN_NEG_020 |
| LOGIN_FR_007 | CSRF protection | LOGIN_POS_002, LOGIN_POS_003 | LOGIN_NEG_006 |
| LOGIN_FR_008 | Invalid credential rejection | - | LOGIN_NEG_006, LOGIN_NEG_008, LOGIN_NEG_010 |
| LOGIN_FR_009 | Unregistered email rejection | - | LOGIN_NEG_007, LOGIN_NEG_009, LOGIN_NEG_010 |
| LOGIN_FR_010 | Credential value retention | - | LOGIN_NEG_006 |
| LOGIN_FR_011 | Successful authentication | LOGIN_POS_002, LOGIN_POS_003 | - |
| LOGIN_FR_012 | Post-login navigation | LOGIN_POS_002, LOGIN_POS_004, LOGIN_POS_005 | - |
| LOGIN_FR_013 | Authenticated login-page behavior | LOGIN_POS_006 | - |
| LOGIN_FR_014 | Logout termination | - | LOGIN_NEG_018, LOGIN_NEG_019 |
| LOGIN_FR_015 | Session refresh behavior | LOGIN_POS_004 | LOGIN_NEG_016, LOGIN_NEG_019 |
| LOGIN_FR_016 | Session back/forward behavior | LOGIN_POS_005 | LOGIN_NEG_017, LOGIN_NEG_019 |
| LOGIN_FR_017 | Protected-route enforcement | - | LOGIN_NEG_018, LOGIN_NEG_019 |
| LOGIN_FR_018 | Rate limiting and repeated submissions | - | LOGIN_NEG_015, LOGIN_NEG_020 |
| LOGIN_FR_019 | Secure credential transport | LOGIN_POS_002, LOGIN_POS_003 | LOGIN_NEG_006 |
