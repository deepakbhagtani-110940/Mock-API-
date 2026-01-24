/**
 * Global hooks and configurations for Nightwatch tests
 */

module.exports = {
  // Before all tests
  before: function(done) {
    console.log('🚀 Starting test suite...');
    done();
  },

  // After all tests
  after: function(done) {
    console.log('✅ Test suite completed');
    done();
  },

  // Before each test
  beforeEach: function(browser, done) {
    console.log(`\n🧪 Running test: ${browser.currentTest.name}`);
    done();
  },

  // After each test
  afterEach: function(browser, done) {
    console.log(`✔️  Test completed: ${browser.currentTest.name}`);
    done();
  },

  // Handle test failures
  onError: function(error) {
    console.error('❌ Test error:', error);
  },

  // Reporter configuration
  reporter: function(results, done) {
    console.log('\n📊 Test Results Summary:');
    console.log(`Total: ${results.modulesWithEnv.length} test modules`);
    console.log(`Passed: ${results.passed} tests`);
    console.log(`Failed: ${results.failed} tests`);
    console.log(`Errors: ${results.errors} tests`);
    console.log(`Skipped: ${results.skipped} tests`);
    
    done();
  },

  // Async operations timeout
  asyncHookTimeout: 15000,

  // Unit test timeout
  unitTestsTimeout: 10000,

  // Custom test globals
  extensionId: '',
  mockExtensionPath: '',

  // Helper functions available in tests
  helpers: {
    /**
     * Wait for element to be visible
     */
    waitForVisible: function(browser, selector, timeout = 5000) {
      return browser.waitForElementVisible(selector, timeout);
    },

    /**
     * Wait for element to be present
     */
    waitForPresent: function(browser, selector, timeout = 5000) {
      return browser.waitForElementPresent(selector, timeout);
    },

    /**
     * Take screenshot with custom name
     */
    takeScreenshot: function(browser, name) {
      const timestamp = new Date().getTime();
      return browser.saveScreenshot(`./reports/screenshots/${name}_${timestamp}.png`);
    }
  }
};
