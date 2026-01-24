/**
 * Example Test Suite: Network Mocking with BrowserStack
 * 
 * This test demonstrates how to intercept and mock API calls
 * using the custom Chrome extension within Nightwatch.js
 */

module.exports = {
  '@tags': ['mock', 'api', 'example'],

  before: function(browser) {
    console.log('\n🎯 Starting Network Mocking Test Suite');
  },

  after: function(browser) {
    console.log('🏁 Network Mocking Test Suite Completed\n');
    browser.end();
  },

  'Test 1: Verify Extension is Loaded': function(browser) {
    browser
      .url('https://example.com')
      .pause(2000) // Wait for extension to initialize
      .pingExtension((isReady) => {
        browser.assert.ok(isReady, 'Extension should be ready');
      });
  },

  'Test 2: Mock User Profile API': function(browser) {
    const mockData = {
      id: 12345,
      name: 'Mocked User',
      email: 'mocked@example.com',
      status: 'Gold',
      memberSince: '2024-01-01'
    };

    browser
      // Set up the mock
      .mockNetworkRequest({
        id: 1,
        urlPattern: '**/api/v1/user-profile*',
        responseBody: mockData,
        statusCode: 200,
        headers: {
          'Content-Type': 'application/json'
        }
      })
      .pause(1000)
      
      // Navigate to page that will trigger the API call
      .url('https://example.com/profile')
      .pause(2000)
      
      // Verify mocked data appears in UI
      .assert.containsText('body', 'Mocked User', 'Mocked user name should be displayed')
      
      // Clean up
      .clearMock(1);
  },

  'Test 3: Mock Error Response': function(browser) {
    const errorResponse = {
      error: 'Unauthorized',
      message: 'Invalid authentication token',
      code: 401
    };

    browser
      .mockNetworkRequest({
        id: 2,
        urlPattern: '**/api/v1/secure-data*',
        responseBody: errorResponse,
        statusCode: 401
      })
      .pause(1000)
      
      .url('https://example.com/secure')
      .pause(2000)
      
      // Verify error handling
      .assert.containsText('body', 'Unauthorized', 'Error message should be displayed')
      
      .clearMock(2);
  },

  'Test 4: Mock Multiple Endpoints': function(browser) {
    browser
      // Mock user data
      .mockNetworkRequest({
        id: 10,
        urlPattern: '**/api/v1/user*',
        responseBody: { id: 1, name: 'Test User' }
      })
      
      // Mock posts data
      .mockNetworkRequest({
        id: 11,
        urlPattern: '**/api/v1/posts*',
        responseBody: [
          { id: 1, title: 'First Post', body: 'Content 1' },
          { id: 2, title: 'Second Post', body: 'Content 2' }
        ]
      })
      
      // Mock comments data
      .mockNetworkRequest({
        id: 12,
        urlPattern: '**/api/v1/comments*',
        responseBody: [
          { id: 1, postId: 1, text: 'Great post!' }
        ]
      })
      .pause(1000)
      
      .url('https://example.com/dashboard')
      .pause(3000)
      
      // Verify all mocked data
      .assert.containsText('body', 'Test User')
      .assert.containsText('body', 'First Post')
      
      // Clean up all mocks
      .clearAllMocks();
  },

  'Test 5: Dynamic Mock Based on Test Data': function(browser) {
    const testScenarios = [
      { id: 20, role: 'admin', expectedText: 'Admin Dashboard' },
      { id: 21, role: 'user', expectedText: 'User Dashboard' },
      { id: 22, role: 'guest', expectedText: 'Guest Dashboard' }
    ];

    testScenarios.forEach((scenario, index) => {
      browser
        .mockNetworkRequest({
          id: scenario.id,
          urlPattern: '**/api/v1/dashboard*',
          responseBody: {
            role: scenario.role,
            permissions: [scenario.role]
          }
        })
        .pause(500)
        
        .url('https://example.com/dashboard')
        .pause(2000)
        
        .assert.containsText('body', scenario.expectedText, 
          `Should display ${scenario.expectedText} for ${scenario.role}`)
        
        .clearMock(scenario.id)
        .pause(500);
    });
  }
};
