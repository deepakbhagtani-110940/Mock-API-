/**
 * Custom Nightwatch command to check if extension is ready
 * Usage: browser.pingExtension()
 */

module.exports.command = function(callback) {
  const extensionId = this.globals.extensionId;
  
  if (!extensionId) {
    console.error('❌ Extension ID not configured.');
    if (callback) callback(false);
    return this;
  }

  console.log('🔌 Pinging extension...');

  this.executeAsync(
    function(extId, done) {
      chrome.runtime.sendMessage(
        extId,
        {
          type: 'PING'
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
      const isReady = result.value && result.value.success;
      
      if (isReady) {
        console.log('✅ Extension is ready');
      } else {
        console.error('❌ Extension is not responding');
      }
      
      if (callback) callback(isReady);
    }
  );

  return this;
};
