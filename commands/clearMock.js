/**
 * Custom Nightwatch command to clear a specific network mock
 * Usage: browser.clearMock(ruleId)
 */

module.exports.command = function(ruleId) {
  const extensionId = this.globals.extensionId;
  
  if (!extensionId) {
    console.error('❌ Extension ID not configured.');
    return this;
  }

  console.log(`🧹 Clearing mock with Rule ID: ${ruleId}`);

  this.executeAsync(
    function(extId, id, done) {
      chrome.runtime.sendMessage(
        extId,
        {
          type: 'CLEAR_MOCK',
          id: id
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
    [extensionId, ruleId],
    function(result) {
      if (result.value && result.value.success) {
        console.log(`✅ Mock cleared successfully`);
      } else {
        console.error(`❌ Failed to clear mock: ${result.value?.error || 'Unknown error'}`);
      }
    }
  );

  return this;
};
