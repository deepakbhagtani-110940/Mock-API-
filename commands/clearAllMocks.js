/**
 * Custom Nightwatch command to clear all network mocks
 * Usage: browser.clearAllMocks()
 */

module.exports.command = function() {
  const extensionId = this.globals.extensionId;
  
  if (!extensionId) {
    console.error('❌ Extension ID not configured.');
    return this;
  }

  console.log('🧹 Clearing all mocks...');

  this.executeAsync(
    function(extId, done) {
      chrome.runtime.sendMessage(
        extId,
        {
          type: 'CLEAR_ALL_MOCKS'
        },
        function(response) {
          if (chrome.runtime.lastError) {
            done({ success: false, error: chrome.runtime.lastError.message });
          } else {
            done(response);
          }
        }
      );
    },
    [extensionId],
    function(result) {
      if (result.value && result.value.success) {
        console.log(`✅ All mocks cleared: ${result.value.message}`);
      } else {
        console.error(`❌ Failed to clear mocks: ${result.value?.error || 'Unknown error'}`);
      }
    }
  );

  return this;
};
