/** projects/container-app/jest.config.js - project-level Jest config */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  rootDir: '.',

  setupFilesAfterEnv: ['<rootDir>/src/setup-jest.ts'],

  transform: {
    // ts-jest for ts/js/html
    '^.+\\.(ts|js|html)$': [
      'ts-jest',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        useESM: false
      }
    ],
    // babel-jest specifically for .mjs files (node_modules ESM builds)
    '^.+\\.mjs$': 'babel-jest'
  },

  testMatch: ['**/+(*.)+(spec|test).+(ts|js)?(x)'],
  moduleFileExtensions: ['ts', 'js', 'mjs', 'html', 'json'],

  moduleNameMapper: {
    '\\.(css|scss|sass|less)$': 'identity-obj-proxy'
  },

  // Do not ignore Angular/rxjs/zone.js/tslib — we want them transformed when needed
  transformIgnorePatterns: [
    '\\\\node_modules\\\\(?!(@angular|rxjs|zone\\.js|tslib)\\\\)'
  ],

  // Ensure Jest finds top-level/hoisted node_modules in monorepo
  moduleDirectories: ['node_modules', '<rootDir>/../../node_modules'],

  collectCoverage: true,
  coverageDirectory: '<rootDir>/coverage'
};
