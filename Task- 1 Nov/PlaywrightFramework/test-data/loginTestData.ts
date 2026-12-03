export const VWO_BASE_URL = process.env.VWO_BASE_URL ?? 'https://app.vwo.com';

export const loginTestData = {
  route: '/#/login',
  loginUrlPattern: /#\/login(?:$|[?&])/,
  validCredentials: {
    email: process.env.VWO_USERNAME ?? '',
    password: process.env.VWO_PASSWORD ?? ''
  },
  invalidCredentials: {
    email: 'playwright-invalid@example.invalid',
    password: 'InvalidPasswordForAutomation'
  },
  malformedEmail: 'invalid-email',
  expectedInvalidCredentialsMessage: 'Your email, password, IP address or location did not match'
} as const;
