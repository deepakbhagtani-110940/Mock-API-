/**
 * Google.com Mock Test
 * 
 * This test demonstrates mocking an entire webpage response.
 * It intercepts the request to google.com and returns custom HTML
 * with "Hello World" instead of the actual Google homepage.
 * 
 * Run this test on BrowserStack:
 * npm run test:browserstack -- --test tests/google_mock_test.js
 */

module.exports = {
  '@tags': ['mock', 'google', 'browserstack'],

  before: function(browser) {
    console.log('\n🌐 Starting Google.com Mock Test');
    console.log('📝 This test will replace Google.com content with "Hello World"');
  },

  after: function(browser) {
    console.log('✅ Google Mock Test Completed\n');
    browser.clearAllMocks().end();
  },

  'Mock Google.com to display Hello World': function(browser) {
    // Custom HTML to display instead of Google.com
    const customHTML = `
      <!DOCTYPE html>
      <html lang="en">
      <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Mocked Google</title>
          <style>
              * { margin: 0; padding: 0; box-sizing: border-box; }
              body {
                  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
                  display: flex;
                  justify-content: center;
                  align-items: center;
                  min-height: 100vh;
                  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                  color: white;
              }
              .container {
                  text-align: center;
                  padding: 40px;
                  background: rgba(255, 255, 255, 0.1);
                  backdrop-filter: blur(10px);
                  border-radius: 20px;
                  box-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.37);
                  border: 1px solid rgba(255, 255, 255, 0.18);
              }
              h1 {
                  font-size: 4rem;
                  margin-bottom: 20px;
                  animation: fadeIn 1s ease-in;
              }
              p {
                  font-size: 1.5rem;
                  opacity: 0.9;
              }
              .badge {
                  display: inline-block;
                  margin-top: 20px;
                  padding: 10px 20px;
                  background: rgba(255, 255, 255, 0.2);
                  border-radius: 50px;
                  font-size: 0.9rem;
              }
              @keyframes fadeIn {
                  from { opacity: 0; transform: translateY(-20px); }
                  to { opacity: 1; transform: translateY(0); }
              }
          </style>
      </head>
      <body>
          <div class="container">
              <h1 id="main-message">Hello World</h1>
              <p id="sub-message">This is a mocked response from Nightwatch Mock API Framework</p>
              <div class="badge" id="status">✅ API Mocking Active</div>
              <p style="margin-top: 30px; font-size: 1rem; opacity: 0.7;">
                  Original URL: google.com<br>
                  Intercepted by: Chrome Extension<br>
                  Running on: BrowserStack
              </p>
          </div>
      </body>
      </html>
    `;

    browser
      // Step 1: Set up the mock for google.com
      .perform(function() {
        console.log('\n📡 Setting up mock for google.com...');
      })
      .mockNetworkRequest({
        id: 999,
        urlPattern: '*google.com*',
        responseBody: customHTML,
        statusCode: 200,
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'X-Mocked-By': 'Nightwatch-Framework'
        }
      })
      .pause(2000) // Wait for mock to be registered
      
      // Step 2: Navigate to Google.com
      .perform(function() {
        console.log('🌐 Navigating to google.com...');
      })
      .url('https://www.google.com')
      .pause(3000) // Wait for page to load
      
      // Step 3: Verify the mocked content
      .perform(function() {
        console.log('🔍 Verifying mocked content...');
      })
      
      // Verify main heading
      .waitForElementVisible('h1#main-message', 10000)
      .assert.containsText('h1#main-message', 'Hello World', 
        '✅ Main message "Hello World" should be displayed')
      
      // Verify sub message
      .assert.visible('p#sub-message', 
        '✅ Sub message should be visible')
      .assert.containsText('p#sub-message', 'mocked response',
        '✅ Mock confirmation message should be present')
      
      // Verify status badge
      .assert.visible('.badge#status',
        '✅ Status badge should be visible')
      .assert.containsText('.badge#status', 'API Mocking Active',
        '✅ Status badge should show mocking is active')
      
      // Step 4: Take screenshot for verification
      .perform(function() {
        console.log('📸 Taking screenshot...');
      })
      .saveScreenshot('./reports/screenshots/google-mocked.png')
      
      // Step 5: Verify page title
      .assert.title('Mocked Google', 
        '✅ Page title should be "Mocked Google"')
      
      // Step 6: Log success
      .perform(function() {
        console.log('\n✅ SUCCESS! Google.com was successfully mocked!');
        console.log('📝 The page now displays "Hello World" instead of Google search');
        console.log('📸 Screenshot saved to: reports/screenshots/google-mocked.png');
      })
      
      // Step 7: Clean up the mock
      .perform(function() {
        console.log('🧹 Cleaning up mock...');
      })
      .clearMock(999);
  },

  'Verify mock can be toggled on/off': function(browser) {
    console.log('\n🔄 Testing mock toggle...');

    browser
      // Without mock - should see real Google
      .perform(function() {
        console.log('🌐 Loading real Google.com (no mock)...');
      })
      .url('https://www.google.com')
      .pause(3000)
      
      // Real Google should have different content
      .assert.not.containsText('body', 'Nightwatch Mock API Framework',
        '✅ Real Google should not have mock message')
      
      // Now enable mock again
      .perform(function() {
        console.log('📡 Re-enabling mock...');
      })
      .mockNetworkRequest({
        id: 1000,
        urlPattern: '*google.com*',
        responseBody: '<html><body><h1 id="toggle-test">Mock Re-enabled</h1></body></html>',
        statusCode: 200
      })
      .pause(2000)
      
      // Reload with mock
      .url('https://www.google.com')
      .pause(3000)
      
      // Should see mocked content
      .assert.containsText('h1#toggle-test', 'Mock Re-enabled',
        '✅ Mock should be re-enabled successfully')
      
      .perform(function() {
        console.log('✅ Mock toggle verified!');
      });
  }
};
