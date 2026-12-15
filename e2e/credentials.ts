export const testUser = {
  email: 'playwright@example.test',
  password: 'Playwright-test-password-42!',
};

// A separate user for the language spec: the chosen language is saved on the
// user, so sharing `testUser` would change the language of parallel specs.
export const languageTestUser = {
  email: 'playwright-language@example.test',
  password: 'Playwright-test-password-42!',
};
