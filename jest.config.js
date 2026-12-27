"use strict";

module.exports = {
  testEnvironmentOptions: {
    url: "http://localhost/",
  },
  collectCoverage: false,
  coveragePathIgnorePatterns: [
    "/node_modules/",
    "<rootDir>/test/",
    "<rootDir>/client/",
  ],
  testPathIgnorePatterns: [
    "<rootDir>/bin/this/process-arguments.js",
    // seal: on macOS CI runners (macos-15-intel) puppeteer 13.7's Chromium intermittently
    // wedges inside the overlay suite and every test then times out (300s x retries) until the
    // job timeout. The suite still runs on Linux and Windows for every Node version.
    ...(process.platform === "darwin" ? ["<rootDir>/test/e2e/overlay.test.js"] : []),
  ],
  snapshotResolver: "<rootDir>/test/helpers/snapshotResolver.js",
  setupFilesAfterEnv: ["<rootDir>/scripts/setupTest.js"],
  globalSetup: "<rootDir>/scripts/globalSetupTest.js",
  moduleNameMapper: {
    // This forces Jest/jest-environment-jsdom to use a Node+CommonJS version of uuid, not a Browser+ESM one
    // See https://github.com/uuidjs/uuid/pull/616
    //
    // WARNING: if your dependency tree has multiple paths leading to uuid, this will force all of them to resolve to
    // whichever one happens to be hoisted to your root node_modules folder. This makes it much more dangerous
    // to consume future uuid upgrades. Consider using a custom resolver instead of moduleNameMapper.
    //
    // More:
    // https://jestjs.io/docs/upgrading-to-jest28#packagejson-exports
    // https://github.com/microsoft/accessibility-insights-web/pull/5421#issuecomment-1109168149
    //
    // FIXME: this uuid moduleNameMapper workaround can be removed after sockjs > uuid@v9 release
    // https://github.com/uuidjs/uuid/pull/616#issuecomment-1206283882
    "^uuid$": require.resolve("uuid"),
  },
};
