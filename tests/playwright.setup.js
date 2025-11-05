const baseTest = require('@playwright/test');
const { createNetworkFixture } = require('@msw/playwright');
const { handlers } = require('./handlers');

// Extend the base test with MSW network fixture
const test = baseTest.test.extend({
    network: createNetworkFixture({
        initialHandlers: handlers,
    }),
});

const expect = baseTest.expect;

module.exports = { test, expect };

