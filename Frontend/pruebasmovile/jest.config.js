module.exports = {
    testEnvironment: "node",


    testMatch: ["**/pruebasmovile/**/*.test.js"],


    testPathIgnorePatterns: [
        "/node_modules/",
        "<rootDir>/src/"
    ],


    moduleFileExtensions: ["js", "json"]
};