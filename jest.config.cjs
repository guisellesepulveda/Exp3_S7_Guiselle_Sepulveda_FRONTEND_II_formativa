module.exports = {
    // Entorno jsdom con fetch/Request/Response/TextEncoder nativos de Node (requerido por MSW 2)
    testEnvironment: 'jest-fixed-jsdom',
    setupFilesAfterEnv: ['<rootDir>/src/setupTests.js'],
    // Varias dependencias de MSW 2 (rettime, @open-draft/*, ...) solo se publican
    // como ESM (.mjs): se transforman con babel-jest para que Jest pueda cargarlas.
    transform: {
        '^.+\\.m?[jt]sx?$': 'babel-jest',
    },
    transformIgnorePatterns: ['/node_modules/(?!(until-async)/)(?!.*\\.mjs$)'],
    moduleNameMapper: {
        '\\.(css|less|scss|sass)$': '<rootDir>/src/__mocks__/styleMock.js',
    },
    collectCoverageFrom: [
        'src/**/*.{js,jsx}',
        '!src/main.jsx',
        '!src/setupTests.js',
        '!src/__mocks__/**',
        '!src/mock/browser.js',
    ],
};
