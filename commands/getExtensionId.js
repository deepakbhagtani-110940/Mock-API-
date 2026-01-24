/**
 * Custom Nightwatch command to get the extension ID
 * Usage: browser.getExtensionId()
 */

module.exports.command = function(callback) {
  console.log('🔍 Finding extension ID...');

  this.execute(
    function() {
      // Get all extensions
      const managementAPI = chrome.management;
      if (!managementAPI) {
        return { success: false, error: 'Management API not available' };
      }

      return new Promise((resolve) => {
        managementAPI.getAll((extensions) => {
          const mockExtension = extensions.find(ext => 
            ext.name.includes('Nightwatch Network Mocker') || 
            ext.name.includes('Network Mocker')
          );
          
          if (mockExtension) {
            resolve({ success: true, id: mockExtension.id, name: mockExtension.name });
          } else {
            resolve({ success: false, error: 'Extension not found' });
          }
        });
      });
    },
    [],
    function(result) {
      if (result.value && result.value.success) {
        const extensionId = result.value.id;
        console.log(`✅ Extension found: ${result.value.name}`);
        console.log(`📋 Extension ID: ${extensionId}`);
        
        // Store in globals for future use
        this.globals.extensionId = extensionId;
        
        if (callback) callback(extensionId);
      } else {
        console.error('❌ Could not find extension');
        if (callback) callback(null);
      }
    }
  );

  return this;
};
