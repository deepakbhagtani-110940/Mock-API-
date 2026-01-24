/**
 * Custom assertion: Verify that a network mock is active
 * Usage: browser.assert.mockIsActive(mockId)
 */

exports.assertion = function(mockId) {
  this.message = `Testing if mock with ID ${mockId} is active`;
  this.expected = true;

  this.pass = function(value) {
    return value === this.expected;
  };

  this.value = function(result) {
    return result && result.value && result.value.success;
  };

  this.command = function(callback) {
    const extensionId = this.api.globals.extensionId;
    
    this.api.executeAsync(
      function(extId, id, done) {
        chrome.runtime.sendMessage(
          extId,
          {
            type: 'GET_ACTIVE_MOCKS'
          },
          function(response) {
            if (chrome.runtime.lastError) {
              done({ success: false });
            } else {
              const isActive = response.mocks.some(mock => mock.id === id);
              done({ success: isActive });
            }
          }
        );
      },
      [extensionId, mockId],
      callback
    );

    return this;
  };
};
