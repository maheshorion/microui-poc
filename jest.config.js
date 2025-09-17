// jest.config.js (root) - monorepo-friendly base configuration
module.exports = {
  // make sure jest resolves workspace node_modules in monorepo
  moduleDirectories: ['node_modules', '<rootDir>/node_modules'],

  // Use ts-jest for TypeScript files. Project-level configs may override transform.
  transform: {
    '^.+\\.(ts|js|mjs|html)$': 'ts-jest'
  },

  // prefer not to rely on globals for ts-jest in new setups; keep minimal here.
  // If you keep ts-jest options, prefer inline per-project transform options.

  testMatch: ['**/?(*.)+(spec|test).[tj]s?(x)'],
  moduleFileExtensions: ['ts', 'js', 'mjs', 'html', 'json'],

  // map style imports so tests don't choke on css imports
  moduleNameMapper: {
    '\\.(css|scss|sass|less)$': 'identity-obj-proxy'
  },

  // IMPORTANT: allow transformation of Angular, rxjs, and zone.js files from node_modules
  transformIgnorePatterns: [
    '/node_modules/(?!(@angular|rxjs|zone\\.js|tslib)/)'
  ],

  // Do not hardcode a single project's setup here. Remove or point to a generic workspace setup.
  // If you want a workspace-wide setup, create <rootDir>/jest.setup.ts and add it here.
  // setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],

  testEnvironment: 'jsdom',
  collectCoverage: true,
  coverageDirectory: 'coverage'
};
