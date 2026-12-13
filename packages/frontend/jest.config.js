module.exports = {
  globals: {
    'ts-jest': {
      tsconfig: '<rootDir>/tsconfig.test.json',
    },
  },
  testEnvironment: 'jsdom',
  clearMocks: true,
  testMatch: ['<rootDir>/test/**/*.{test,spec}.{ts,tsx,js}'],
  moduleNameMapper: {
    '\\.(css|scss)$': 'identity-obj-proxy',
  },
  transform: {
    '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$':
      '<rootDir>/.build/jest/fileTransformer.js',
    '^.+\\.tsx?$': 'ts-jest',
  },
};
