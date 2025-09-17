/** Jest config for order-app */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setup-jest.ts'],
  transform: {
    '^.+\\.(ts|js|html)$': [
      'ts-jest',
      {
        tsconfig: '<rootDir>/tsconfig.spec.json',
        useESM: false
      }
    ],
    '^.+\\.mjs$': 'babel-jest'   // 👈 added so Angular ESM .mjs files are parsed
  },
  transformIgnorePatterns: [
    '/node_modules/(?!@angular|rxjs|zone\\.js)/'
  ],
  moduleFileExtensions: ['ts', 'js', 'html', 'json'],
  moduleNameMapper: {
    '\\.(css|scss|sass|less)$': 'identity-obj-proxy'
  },
  collectCoverage: true,
  coverageDirectory: 'coverage',
};
