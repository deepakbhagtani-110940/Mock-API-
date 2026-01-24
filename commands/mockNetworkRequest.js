/**
 * Custom Nightwatch command to set up network mocking
 * Usage: browser.mockNetworkRequest(config)
 */

module.exports.command = function(config) {
  const { id, urlPattern, responseBody, statusCode, headers, method, delay } = config;
  
  // Get extension ID from globals
  const extensionId = this.globals.extensionId;
  
  if (!extensionId) {
    console.error('❌ Extension ID not configured. Please set EXTENSION_ID in .env file.');
    return this;
  }

  console.log(`📡 Setting up mock for: ${urlPattern}`);

  // Execute script to communicate with extension
  this.executeAsync(
    function(extId, mockConfig, done) {
      try {
        chrome.runtime.sendMessage(
          extId,
          {
            type: 'SET_MOCK',
            id: mockConfig.id,
            urlPattern: mockConfig.urlPattern,
            responseBody: mockConfig.responseBody,
            statusCode: mockConfig.statusCode,
            headers: mockConfig.headers,
            method: mockConfig.method,
            delay: mockConfig.delay
          },
          function(response) {
            if (chrome.runtime.lastError) {
              done({ 
                success: false, 
                error: chrome.runtime.lastError.message 
              });
            } else {
              done(response);
            }
          }
        );
      } catch (error) {
        done({ success: false, error: error.message });
      }
    },
    [extensionId, config],
    function(result) {
      if (result.value && result.value.success) {
        console.log(`✅ Mock successfully set (Rule ID: ${result.value.ruleId})`);
      } else {
        console.error(`❌ Failed to set mock: ${result.value?.error || 'Unknown error'}`);
      }
    }
  );

  return this;
};
