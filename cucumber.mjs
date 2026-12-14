// Cucumber profiles. Run with `cucumber-js -p <profile>`; see package.json scripts.
const common = {
  paths: ['features/**/*.feature'],
  requireModule: ['tsx/cjs'],
  require: ['features/support/**/*.ts', 'features/step_definitions/**/*.ts'],
  format: ['progress-bar', 'html:reports/cucumber.html', 'json:reports/cucumber.json'],
  formatOptions: { snippetInterface: 'async-await' },
  retry: process.env.CI ? 2 : 1,
  strict: true,
};

export default common;
export const sanity = { ...common, tags: '@sanity' };
export const integration = { ...common, tags: '@integration' };
export const negative = { ...common, tags: '@negative' };
export const regression = { ...common, tags: '@regression' };
export const ci = {
  ...common,
  format: ['summary', 'html:reports/cucumber.html', 'json:reports/cucumber.json'],
};
