// projects/customer-app/jest.config.js
/** Jest config for customer-app (project-level) */

module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',

  // DO NOT add ".mjs" here — .mjs is always ESM and Jest will complain.
  // Only add other extensions if you need to treat them as ESM.
  // extensionsToTreatAsEsm: [],

  // Recognize these extensions (include .mjs so Jest can resolve them)
  moduleFileExtensions: ['ts', 'js', 'mjs', 'html', 'json'],

  // Setup file (your setup-jest.ts)
  setupFilesAfterEnv: ['<rootDir>/src/setup-jest.ts'],

  // Transform rules:
  // - transform .mjs and .js with babel-jest so Angular's .mjs ESM bundles can be run in Jest
  // - transform .ts with ts-jest
  transform: {
    '^.+\\.mjs$': 'babel-jest',
    '^.+\\.(js|jsx)$': 'babel-jest',
    '^.+\\.(ts|tsx)$': [
      'ts-jest',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json'
      }
    ],
    '^.+\\.html$': 'ts-jest'
  },

  // Transform node_modules selectively. If packages in node_modules are ESM, add them here.
  transformIgnorePatterns: [
    '/node_modules/(?!(@angular|rxjs|@ngrx|ngx-some-lib|some-esm-lib)/)'
  ],

  moduleNameMapper: {
    '\\.(css|scss|sass|less)$': 'identity-obj-proxy'
  },

  testMatch: ['**/+(*.)+(spec|test).+(ts|js)?(x)'],
  collectCoverage: true,
  coverageDirectory: 'coverage'
};
