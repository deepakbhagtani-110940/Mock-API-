# API Reference

## Custom Commands

### mockNetworkRequest(config)

Set up a network request mock.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `id` | number | Yes | Unique identifier for the mock rule |
| `urlPattern` | string | Yes | URL pattern to match (supports wildcards) |
| `responseBody` | object/string | Yes | Response data to return |
| `statusCode` | number | No | HTTP status code (default: 200) |
| `headers` | object | No | Custom response headers |
| `method` | string | No | HTTP method to match (GET, POST, etc.) |
| `delay` | number | No | Response delay in ms (default: 0) |

**Returns:** `browser` - For method chaining

**Example:**

```javascript
browser.mockNetworkRequest({
  id: 1,
  urlPattern: '**/api/users/*',
  responseBody: {
    id: 123,
    name: 'John Doe',
    email: 'john@example.com'
  },
  statusCode: 200,
  headers: {
    'Content-Type': 'application/json',
    'X-Custom-Header': 'value'
  },
  method: 'GET'
});
```

---

### clearMock(ruleId)

Clear a specific mock rule.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `ruleId` | number | Yes | ID of the mock rule to clear |

**Returns:** `browser` - For method chaining

**Example:**

```javascript
browser.clearMock(1);
```

---

### clearAllMocks()

Clear all active mock rules.

**Parameters:** None

**Returns:** `browser` - For method chaining

**Example:**

```javascript
browser.clearAllMocks();
```

---

### pingExtension(callback)

Check if the mock extension is loaded and responding.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `callback` | function | No | Callback function receiving boolean status |

**Returns:** `browser` - For method chaining

**Example:**

```javascript
browser.pingExtension(function(isReady) {
  console.log('Extension ready:', isReady);
});
```

---

### getExtensionId(callback)

Automatically detect and retrieve the extension ID.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `callback` | function | No | Callback function receiving extension ID |

**Returns:** `browser` - For method chaining

**Example:**

```javascript
browser.getExtensionId(function(extensionId) {
  console.log('Extension ID:', extensionId);
  // Save to .env or use in tests
});
```

---

## Custom Assertions

### mockIsActive(mockId)

Assert that a specific mock is currently active.

**Parameters:**

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `mockId` | number | Yes | ID of the mock to check |

**Example:**

```javascript
browser.assert.mockIsActive(1);
```

---

## Extension API

The Chrome extension exposes these message types:

### SET_MOCK

Set up a new mock rule.

```javascript
chrome.runtime.sendMessage(extensionId, {
  type: 'SET_MOCK',
  id: 1,
  urlPattern: '**/api/users',
  responseBody: { data: [] },
  statusCode: 200,
  headers: {},
  method: 'GET'
}, (response) => {
  console.log(response);
});
```

### CLEAR_MOCK

Clear a specific mock.

```javascript
chrome.runtime.sendMessage(extensionId, {
  type: 'CLEAR_MOCK',
  id: 1
}, (response) => {
  console.log(response);
});
```

### CLEAR_ALL_MOCKS

Clear all mocks.

```javascript
chrome.runtime.sendMessage(extensionId, {
  type: 'CLEAR_ALL_MOCKS'
}, (response) => {
  console.log(response);
});
```

### GET_ACTIVE_MOCKS

Get list of all active mocks.

```javascript
chrome.runtime.sendMessage(extensionId, {
  type: 'GET_ACTIVE_MOCKS'
}, (response) => {
  console.log('Active mocks:', response.mocks);
});
```

### PING

Check extension health.

```javascript
chrome.runtime.sendMessage(extensionId, {
  type: 'PING'
}, (response) => {
  console.log('Extension ready:', response.success);
});
```

---

## URL Pattern Matching

The extension uses Chrome's `urlFilter` syntax:

### Wildcards

- `*` - Matches any character sequence
- `**` - Matches any character sequence including `/`

### Examples

```javascript
// Exact match
urlPattern: 'https://api.example.com/users'

// Match any path
urlPattern: '**/api/users'

// Match with wildcards
urlPattern: '**/api/users/*'

// Match query parameters
urlPattern: '**/api/search?q=*'

// Match multiple endpoints
urlPattern: '**/api/**'
```

---

## Configuration

### Environment Variables

Available in `.env`:

```bash
# BrowserStack
BROWSERSTACK_USERNAME=username
BROWSERSTACK_ACCESS_KEY=key

# Test Config
TEST_ENV=staging
BASE_URL=https://example.com

# Browser
BROWSER_NAME=Chrome
BROWSER_VERSION=latest
OS=Windows
OS_VERSION=10

# Extension
EXTENSION_ID=abcdefghijklmnop

# Reporting
REPORT_DIR=./reports
ENABLE_VIDEO=true
ENABLE_NETWORK_LOGS=true

# Timeouts (ms)
TIMEOUT_ASYNC_SCRIPT=15000
TIMEOUT_IMPLICIT=5000
TIMEOUT_PAGE_LOAD=60000

# Performance
MAX_WORKERS=5

# Debug
DEBUG=false
VERBOSE=false
```

### Nightwatch Settings

Available test settings:

- `default` - Base configuration
- `local` - Local Chrome testing
- `browserstack` - BrowserStack Chrome
- `browserstack.firefox` - BrowserStack Firefox
- `browserstack.safari` - BrowserStack Safari

---

## Response Format

### Success Response

```javascript
{
  success: true,
  message: 'Operation completed',
  ruleId: 1,  // For SET_MOCK
  mocks: [],  // For GET_ACTIVE_MOCKS
  count: 0    // For GET_ACTIVE_MOCKS
}
```

### Error Response

```javascript
{
  success: false,
  message: 'Error description',
  error: 'Detailed error message'
}
```

---

## Script Commands

### npm scripts

```bash
# Testing
npm test                    # Run all tests
npm run test:local          # Local Chrome
npm run test:browserstack   # BrowserStack
npm run test:parallel       # Parallel execution
npm run test:specific       # Run specific test

# Development
npm run pack-extension      # Pack extension
npm run setup               # Setup wizard
npm run clean               # Clean build files
npm run report              # Generate report
npm run lint                # Lint code
npm run lint:fix            # Fix lint issues
npm run validate            # Lint + pack
```

---

## Error Codes

| Code | Message | Cause | Solution |
|------|---------|-------|----------|
| N/A | Extension not found | Extension not loaded | Run `pack-extension` and restart browser |
| N/A | Missing required fields | Invalid mock config | Check all required parameters |
| N/A | Rule ID conflict | Duplicate rule ID | Use unique IDs or clear existing mock |
| N/A | Invalid URL pattern | Malformed pattern | Check URL pattern syntax |

---

## Browser Support

### Supported

- ✅ Chrome 90+
- ✅ Chrome-based browsers (Edge, Brave)
- ❌ Firefox (different extension API)
- ❌ Safari (different extension API)

### BrowserStack Support

- ✅ Chrome on Windows
- ✅ Chrome on macOS
- ✅ Chrome on Linux
- ⚠️ Firefox (extension not compatible)
- ⚠️ Safari (extension not compatible)

---

## Version Compatibility

| Package | Version | Notes |
|---------|---------|-------|
| Node.js | >=18.0.0 | LTS recommended |
| npm | >=9.0.0 | Latest stable |
| Nightwatch | ^3.3.0 | Latest v3 |
| Chrome | 90+ | For extension support |

---

For more examples, see the [tests directory](../tests/).
