/**
 * Background Service Worker for Network Mocking
 * Handles dynamic rule injection using declarativeNetRequest API
 */

const RULE_ID_PREFIX = 10000;
const activeMocks = new Map();

/**
 * Handles external messages from test scripts
 */
chrome.runtime.onMessageExternal.addListener((message, sender, sendResponse) => {
  console.log('[Mock Extension] Received message:', message.type);
  
  switch (message.type) {
    case 'SET_MOCK':
      handleSetMock(message, sendResponse);
      break;
    case 'CLEAR_MOCK':
      handleClearMock(message, sendResponse);
      break;
    case 'CLEAR_ALL_MOCKS':
      handleClearAllMocks(sendResponse);
      break;
    case 'GET_ACTIVE_MOCKS':
      handleGetActiveMocks(sendResponse);
      break;
    case 'PING':
      sendResponse({ success: true, message: 'Extension is ready' });
      break;
    default:
      sendResponse({ success: false, message: `Unknown message type: ${message.type}` });
  }
  
  return true; // Keep channel open for async response
});

/**
 * Also handle internal messages for debugging
 */
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  console.log('[Mock Extension] Internal message:', message.type);
  
  if (message.type === 'PING') {
    sendResponse({ success: true, message: 'Extension is active' });
  }
  
  return true;
});

/**
 * Set a new mock rule
 */
async function handleSetMock(message, sendResponse) {
  try {
    const { id, urlPattern, responseBody, statusCode = 200, headers = {}, method, delay = 0 } = message;
    
    if (!id || !urlPattern || !responseBody) {
      throw new Error('Missing required fields: id, urlPattern, or responseBody');
    }

    const ruleId = typeof id === 'number' ? id : RULE_ID_PREFIX + activeMocks.size;
    
    // Prepare response headers
    const responseHeaders = [
      { header: 'Content-Type', operation: 'set', value: 'application/json' },
      { header: 'Access-Control-Allow-Origin', operation: 'set', value: '*' },
      ...Object.entries(headers).map(([key, value]) => ({
        header: key,
        operation: 'set',
        value: value
      }))
    ];

    // Encode response body to Base64
    const responseText = typeof responseBody === 'string' 
      ? responseBody 
      : JSON.stringify(responseBody);
    
    const base64Body = btoa(unescape(encodeURIComponent(responseText)));
    const dataUrl = `data:application/json;base64,${base64Body}`;

    // Create the rule
    const newRule = {
      id: ruleId,
      priority: 1,
      action: {
        type: 'redirect',
        redirect: { url: dataUrl }
      },
      condition: {
        urlFilter: urlPattern,
        resourceTypes: ['xmlhttprequest', 'fetch', 'sub_frame']
      }
    };

    // Add method filter if specified
    if (method) {
      newRule.condition.requestMethods = [method.toLowerCase()];
    }

    // Remove existing rule with same ID if exists
    const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
    const ruleExists = existingRules.some(rule => rule.id === ruleId);
    
    await chrome.declarativeNetRequest.updateDynamicRules({
      addRules: [newRule],
      removeRuleIds: ruleExists ? [ruleId] : []
    });

    // Store mock metadata
    activeMocks.set(ruleId, {
      id: ruleId,
      urlPattern,
      responseBody,
      statusCode,
      headers,
      method,
      createdAt: new Date().toISOString()
    });

    console.log(`[Mock Extension] Successfully set mock for ${urlPattern} (Rule ID: ${ruleId})`);
    sendResponse({ 
      success: true, 
      message: `Mock set for ${urlPattern}`,
      ruleId: ruleId
    });
    
  } catch (error) {
    console.error('[Mock Extension] Error setting mock:', error);
    sendResponse({ 
      success: false, 
      message: error.message,
      error: error.toString()
    });
  }
}

/**
 * Clear a specific mock rule
 */
async function handleClearMock(message, sendResponse) {
  try {
    const { id } = message;
    
    if (!id) {
      throw new Error('Missing required field: id');
    }

    const ruleId = typeof id === 'number' ? id : parseInt(id);
    
    await chrome.declarativeNetRequest.updateDynamicRules({
      removeRuleIds: [ruleId]
    });

    activeMocks.delete(ruleId);

    console.log(`[Mock Extension] Cleared mock with Rule ID: ${ruleId}`);
    sendResponse({ 
      success: true, 
      message: `Mock cleared for rule ID ${ruleId}`
    });
    
  } catch (error) {
    console.error('[Mock Extension] Error clearing mock:', error);
    sendResponse({ 
      success: false, 
      message: error.message,
      error: error.toString()
    });
  }
}

/**
 * Clear all mock rules
 */
async function handleClearAllMocks(sendResponse) {
  try {
    const existingRules = await chrome.declarativeNetRequest.getDynamicRules();
    const ruleIds = existingRules.map(rule => rule.id);
    
    if (ruleIds.length > 0) {
      await chrome.declarativeNetRequest.updateDynamicRules({
        removeRuleIds: ruleIds
      });
    }

    activeMocks.clear();

    console.log('[Mock Extension] Cleared all mocks');
    sendResponse({ 
      success: true, 
      message: `Cleared ${ruleIds.length} mock(s)`
    });
    
  } catch (error) {
    console.error('[Mock Extension] Error clearing all mocks:', error);
    sendResponse({ 
      success: false, 
      message: error.message,
      error: error.toString()
    });
  }
}

/**
 * Get all active mocks
 */
function handleGetActiveMocks(sendResponse) {
  const mocks = Array.from(activeMocks.values());
  sendResponse({ 
    success: true, 
    mocks: mocks,
    count: mocks.length
  });
}

/**
 * Log extension startup
 */
console.log('[Mock Extension] Background service worker initialized');
