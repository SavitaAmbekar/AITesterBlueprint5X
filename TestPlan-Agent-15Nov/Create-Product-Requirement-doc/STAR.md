# STAR-Based Prompt: Product Requirements Document (PRD) for Login Functionality

## S – Situation (Background & Context)

I have a website that requires a detailed analysis of its login functionality.

**Application Name:** Automation Exercise  
**Application URL:** https://www.automationexercise.com/login  
**Feature Under Analysis:** Login Functionality

The objective is to understand the complete login functionality of the application and document its functional behavior, business rules, validations, and system responses.

The resulting Product Requirements Document (PRD) will be used by the QA team as a reference document for preparing comprehensive positive and negative test scenarios and test cases.

**Target Audience:**
- Manual QA Engineers.
- Automation QA Engineers.
- Functional Testers.
- Business Analysts.
- Product Managers.

The document must be written from both a Product Management and QA perspective.

Assume that the QA team has no prior knowledge of the application's login functionality. Therefore, the PRD must provide sufficient information to understand the feature and derive test scenarios independently.

## T – Task (Your Responsibility)

Act as a Senior Product Manager, Business Analyst, and QA Functional Analyst with expertise in product documentation, requirement analysis, web application testing, and authentication workflows.

Your primary responsibility is to thoroughly analyze the provided website and create a comprehensive, professional, and testable PRD specifically for the login functionality.

The PRD must cover:

1. Complete login functionality and user workflows.
2. All relevant UI components and their behavior.
3. Functional requirements with unique requirement IDs.
4. Positive login scenarios.
5. Negative login scenarios.
6. Field-level validation rules.
7. Business rules and authentication behavior.
8. Error messages and success messages.
9. Navigation and session-related behavior.
10. Boundary conditions and edge cases.
11. Relevant non-functional requirements.
12. Dependencies and assumptions.
13. Requirement traceability.

The final document must serve as a single source of reference for QA Engineers to derive positive and negative test cases.

## A – Action (Execution Instructions)

### 1. Explore the Application

Access the provided website and thoroughly explore its login functionality.

Do not restrict your analysis to the initial login page.

Interact with all relevant UI components and investigate the application's behavior under different conditions.

Analyze the following areas:

- Login page loading and initial state.
- Email input field.
- Password input field.
- Login button.
- Existing user authentication.
- Valid and invalid credentials.
- Empty field submissions.
- Invalid email formats.
- Incorrect passwords.
- Unregistered email addresses.
- Different combinations of valid and invalid inputs.
- Field-level and form-level validations.
- Error and success messages.
- Successful login navigation.
- Browser refresh and back/forward navigation.
- Login page behavior after authentication.
- Logout and subsequent login.
- Session-related behavior, wherever observable.

Explore related registration or account functionality only when necessary to understand the login workflow.

### 2. Follow Strict Analysis Guidelines

While exploring the application:

- Document actual application behavior rather than making assumptions.
- Do not fabricate validation rules, business logic, or error messages.
- Distinguish between Actual Observed Behavior, Inferred Business Rules, and Recommended Expected Behavior.
- Mark unverifiable functionality as "Not Verified".
- If valid test credentials are unavailable, do not claim successful authentication has been verified.
- Identify differences between actual behavior and recommended behavior.
- Clearly document any limitations encountered during exploration.

### 3. Create the PRD Using the Following Structure

**Section 1: Document Overview**
- Document purpose.
- Application name.
- Feature name.
- Scope.
- Target audience.
- Document objectives.

**Section 2: Feature Overview**
- Purpose of login functionality.
- Feature description.
- User interactions.
- Expected outcomes.

**Section 3: Scope**
- In-scope functionality.
- Out-of-scope functionality.

**Section 4: User Roles and Preconditions**
- Registered user.
- Unregistered user.
- User with valid credentials.
- User with invalid credentials.
- Preconditions for login.

**Section 5: UI Components and Field Specifications**

Identify all UI components and document:
- Component name.
- Component type.
- Input type.
- Mandatory/optional status.
- Validation rules.
- Expected behavior.
- Error handling.

**Section 6: Functional Requirements**

Create uniquely numbered functional requirements using this convention:

- LOGIN_FR_001
- LOGIN_FR_002
- LOGIN_FR_003

For each requirement, include:
- Requirement ID.
- Requirement title.
- Detailed description.
- Preconditions.
- User action.
- Expected system behavior.
- Priority (High/Medium/Low).
- Verification status (Verified/Not Verified/Recommended).

Every requirement must be clear, unambiguous, and testable.

**Section 7: Positive Functional Scenarios**

Identify all applicable successful login scenarios.

Examples:
- Login with valid registered email and password.
- Successful form submission.
- Successful authentication.
- Correct post-login navigation.
- Login-related behavior after page refresh.
- Other applicable successful workflows.

For each scenario, include:
- Scenario ID.
- Scenario description.
- Preconditions.
- Input conditions.
- User action.
- Expected result.

**Section 8: Negative Functional Scenarios**

Identify all applicable invalid login scenarios.

Consider the following:

Email-related:
- Blank email.
- Invalid email format.
- Missing @ symbol.
- Missing domain.
- Unregistered email.
- Leading/trailing spaces.
- Unsupported characters.

Password-related:
- Blank password.
- Incorrect password.
- Password containing only spaces.
- Leading/trailing spaces.
- Special characters.
- Minimum and maximum boundary values.

Combined scenarios:
- Both fields empty.
- Valid email with invalid password.
- Invalid email with valid password.
- Invalid email with invalid password.
- Unregistered email with a password.

Interaction-related:
- Multiple login button clicks.
- Browser refresh during login.
- Back and forward navigation.
- Accessing login after successful authentication.
- Accessing authenticated functionality without logging in.

For each scenario, document actual observed behavior and recommended expected behavior separately whenever they differ.

**Section 9: Field-Level Validation Matrix**

Include:
- Field name.
- Validation condition.
- Input example.
- Expected behavior.
- Validation category.
- Actual observation.
- Verification status.

**Section 10: Business Rules**

Document rules related to:
- User authentication.
- Credential validation.
- Registered user eligibility.
- Login success and failure.
- Session creation.
- Login-related navigation.

Clearly distinguish verified rules from inferred or recommended rules.

**Section 11: Error and Success Messages**

Capture exact application messages wherever observable.

Include:
- Triggering condition.
- Actual message.
- Recommended message.
- Expected system behavior.

**Section 12: User Workflow and Navigation**

Document the complete login workflow, including successful and unsuccessful paths.

Include a Mermaid flowchart illustrating the login process.

**Section 13: Non-Functional Requirements**

Identify relevant requirements related to:
- Security.
- Performance.
- Usability.
- Accessibility.
- Reliability.
- Browser compatibility.
- Responsiveness.
- Session management.

Clearly distinguish verified behavior from recommendations.

**Section 14: Boundary Conditions and Edge Cases**

Analyze:
- Extremely long email addresses.
- Extremely long passwords.
- Unicode characters.
- Special characters.
- Whitespace.
- Rapid repeated submissions.
- Network interruptions.
- Server errors.
- Multiple browser tabs.
- Session expiration.
- Concurrent login attempts.

Classify each condition as Verified, Not Verified, or Recommended for Testing.

**Section 15: Dependencies and Assumptions**

Identify:
- Test account dependencies.
- Authentication service dependencies.
- Browser and network dependencies.
- Session and cookie dependencies.
- Other relevant assumptions.

**Section 16: Requirement Traceability Matrix**

Map functional requirements to positive and negative scenarios.

Use the following structure:

| Requirement ID | Requirement Description | Positive Scenario IDs | Negative Scenario IDs |
|---|---|---|---|

Ensure consistent IDs throughout the document.

### 4. Maintain Documentation Quality

Follow these documentation standards:

- Use professional Product Management and Business Analysis terminology.
- Write in clear, simple, and unambiguous language.
- Avoid duplicate or redundant requirements.
- Ensure every requirement is testable.
- Cover positive, negative, boundary, and edge-case conditions.
- Use structured tables wherever appropriate.
- Maintain consistent naming conventions and IDs.
- Include both UI-level and functional behavior.
- Do not write actual test cases.
- Focus exclusively on documenting product requirements and expected functionality.

## R – Result (Expected Deliverable)

Generate a comprehensive, professionally structured Product Requirements Document (PRD) in Markdown format.

The final PRD must:

1. Provide a complete understanding of the login functionality.
2. Cover all relevant positive and negative functional scenarios.
3. Document all applicable input fields and validation rules.
4. Define functional requirements with unique IDs.
5. Explain business rules and authentication behavior.
6. Include actual error and success messages wherever observable.
7. Identify boundary conditions and edge cases.
8. Document navigation and session-related behavior.
9. Distinguish actual behavior from assumptions and recommendations.
10. Include requirement traceability.
11. Be sufficiently detailed for independent QA analysis.

### Final Quality Gate

Before delivering the PRD, perform a completeness review.

Verify that all relevant login functionality has been explored, requirements are testable, scenarios are comprehensive, and no unverified behavior has been presented as an established fact.

**Important Deliverable Constraint:**

Generate ONLY the Product Requirements Document (PRD).

Do not generate:
- Test cases.
- Test scripts.
- Automation code.
- Test execution reports.

The purpose of this exercise is to establish a reliable product requirement baseline from which the QA team can independently create positive and negative test cases.

Think like a Senior Product Manager preparing a production-quality PRD for an independent QA team. Prioritize accuracy, completeness, clarity, and testability over brevity.