const nextJest = require('next/jest');
const createJestConfig = nextJest({ dir: './' });

const customJestConfig = {
  setupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
  testEnvironment: 'jsdom',
  moduleNameMapper: {
    // CSS modules et styles
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    // Assets statiques
    '\\.(gif|ttf|eot|svg|png|jpg|jpeg|webp|mp4|mp3)$': '<rootDir>/test/__mocks__/fileMock.js',
    '^@/(.*)$': '<rootDir>/src/$1'
  },
  testPathIgnorePatterns: ['/node_modules/', '/.next/'],
  collectCoverageFrom: [
    'src/**/*.{ts,tsx}',
    '!src/**/*.d.ts',
    '!src/**/index.ts'
  ],
};

module.exports = createJestConfig(customJestConfig);
