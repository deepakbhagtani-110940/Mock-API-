# Nightwatch.js Network Mocking Framework

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![Nightwatch](https://img.shields.io/badge/Nightwatch-v3.3.0-blue)](https://nightwatchjs.org)

> **Production-ready Nightwatch.js testing framework with advanced network mocking capabilities for BrowserStack**

This framework provides a complete solution for intercepting and mocking network requests using a custom Chrome Extension within a Nightwatch.js test suite running on BrowserStack.

---

## 🎯 Features

- ✅ **Network Request Mocking** - Intercept and mock API calls in real-time
- ✅ **Chrome Extension Integration** - Custom extension using declarativeNetRequest API
- ✅ **BrowserStack Support** - Seamless integration with BrowserStack cloud testing
- ✅ **Custom Commands** - Reusable Nightwatch commands for easy mocking
- ✅ **Multiple Mock Scenarios** - Support for complex testing workflows
- ✅ **Parallel Execution** - Run tests concurrently for faster feedback
- ✅ **Comprehensive Reporting** - Detailed test reports and screenshots
- ✅ **Production Ready** - Industry-standard code structure and best practices

---

## 📋 Table of Contents

- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [Usage](#usage)
- [Custom Commands](#custom-commands)
- [Running Tests](#running-tests)
- [Best Practices](#best-practices)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## 🔧 Prerequisites

- **Node.js** >= 18.0.0
- **npm** >= 9.0.0
- **BrowserStack Account** (for cloud testing)
- **Chrome Browser** (for local testing)

---

## 📦 Installation

### 1. Clone or Initialize the Project

```bash
git clone <your-repo-url>
cd Mock-API-
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Setup Wizard

```bash
npm run setup
```

This interactive wizard will help you configure:
- BrowserStack credentials
- Test environment settings
- Browser preferences
- Report directories

### 4. Pack the Chrome Extension

```bash
npm run pack-extension
```

This creates `mock-extension.crx` file required for testing.

---

## 🚀 Quick Start

### Step 1: Configure Environment

Copy `.env.example` to `.env` and update your credentials:

```bash
cp .env.example .env
```

Edit `.env`:
```env
BROWSERSTACK_USERNAME=your_username
BROWSERSTACK_ACCESS_KEY=your_access_key
BASE_URL=https://your-app.com
```

### Step 2: Pack Extension

```bash
npm run pack-extension
```

### Step 3: Run Your First Test

```bash
# Local testing
npm run test:local

# BrowserStack testing
npm run test:browserstack
```

---

## 📁 Project Structure

```
Mock-API-/
├── mock-extension/           # Chrome extension source
│   ├── manifest.json        # Extension manifest
│   ├── background.js        # Service worker
│   └── icon*.png           # Extension icons
│
├── commands/                # Custom Nightwatch commands
│   ├── mockNetworkRequest.js
│   ├── clearMock.js
│   ├── clearAllMocks.js
│   ├── pingExtension.js
│   └── getExtensionId.js
│
├── tests/                   # Test suites
│   ├── mock_api_test.js
│   └── ecommerce_flow_test.js
│
├── scripts/                 # Utility scripts
│   ├── pack-extension.js
│   ├── setup.js
│   ├── clean.js
│   ├── generate-report.js
│   └── update-extension-id.js
│
├── page-objects/           # Page Object Models
├── assertions/             # Custom assertions
├── reports/                # Test reports and screenshots
│
├── nightwatch.conf.js      # Nightwatch configuration
├── globals.js              # Global test settings
├── package.json
├── .env.example
├── .gitignore
└── README.md
```

---

## ⚙️ Configuration

### Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `BROWSERSTACK_USERNAME` | BrowserStack username | - |
| `BROWSERSTACK_ACCESS_KEY` | BrowserStack access key | - |
| `BASE_URL` | Application base URL | `https://example.com` |
| `BROWSER_NAME` | Target browser | `Chrome` |
| `BROWSER_VERSION` | Browser version | `latest` |
| `OS` | Operating system | `Windows` |
| `OS_VERSION` | OS version | `10` |
| `EXTENSION_ID` | Chrome extension ID | Auto-detected |
| `MAX_WORKERS` | Parallel test workers | `5` |
| `ENABLE_VIDEO` | Record video on BrowserStack | `true` |
| `DEBUG` | Enable debug mode | `false` |

### Nightwatch Configuration

The `nightwatch.conf.js` supports multiple environments:

- **local** - Run tests on local Chrome with extension
- **browserstack** - Run tests on BrowserStack cloud
- **browserstack.firefox** - Firefox on BrowserStack
- **browserstack.safari** - Safari on BrowserStack

---

## 💻 Usage

### Basic Mock Example

```javascript
module.exports = {
  'Mock User API': function(browser) {
    browser
      // Set up mock
      .mockNetworkRequest({
        id: 1,
        urlPattern: '**/api/users*',
        responseBody: {
          id: 123,
          name: 'Test User',
          email: 'test@example.com'
        },
        statusCode: 200
      })
      
      // Navigate to page
      .url('https://example.com/users')
      .pause(2000)
      
      // Verify mocked data
      .assert.containsText('#user-name', 'Test User')
      
      // Clean up
      .clearMock(1)
      .end();
  }
};
```

### Advanced Mock Scenarios

#### 1. Mock with Custom Headers

```javascript
browser.mockNetworkRequest({
  id: 2,
  urlPattern: '**/api/secure*',
  responseBody: { data: 'sensitive' },
  statusCode: 200,
  headers: {
    'X-Custom-Header': 'value',
    'X-Auth-Token': 'mock-token'
  }
});
```

#### 2. Mock Error Responses

```javascript
browser.mockNetworkRequest({
  id: 3,
  urlPattern: '**/api/error*',
  responseBody: {
    error: 'Unauthorized',
    code: 401
  },
  statusCode: 401
});
```

#### 3. Mock Multiple Endpoints

```javascript
browser
  .mockNetworkRequest({
    id: 10,
    urlPattern: '**/api/users*',
    responseBody: [{ id: 1, name: 'User 1' }]
  })
  .mockNetworkRequest({
    id: 11,
    urlPattern: '**/api/posts*',
    responseBody: [{ id: 1, title: 'Post 1' }]
  });
```

---

## 🛠️ Custom Commands

### mockNetworkRequest(config)

Set up a network mock.

**Parameters:**
- `id` (number) - Unique rule ID
- `urlPattern` (string) - URL pattern to match
- `responseBody` (object) - Mock response data
- `statusCode` (number) - HTTP status code (optional, default: 200)
- `headers` (object) - Custom headers (optional)
- `method` (string) - HTTP method to match (optional)

### clearMock(ruleId)

Clear a specific mock rule by ID.

### clearAllMocks()

Clear all active mock rules.

### pingExtension(callback)

Check if extension is loaded and ready.

### getExtensionId(callback)

Automatically detect extension ID (useful for first run).

---

## 🧪 Running Tests

### Local Testing

```bash
npm run test:local
```

### BrowserStack Testing

```bash
npm run test:browserstack
```

### Run Specific Test

```bash
npm run test:specific tests/mock_api_test.js
```

### Parallel Execution

```bash
npm run test:parallel
```

### With Tags

```bash
npx nightwatch --tag mock
npx nightwatch --tag e2e
```

---

## 📊 Reporting

### Generate HTML Report

```bash
npm run report
```

Reports are saved in `./reports/` directory:
- Test results (XML)
- Screenshots (on failure)
- HTML report (via generate-report script)

### BrowserStack Reports

View detailed reports on BrowserStack dashboard:
- Video recordings
- Console logs
- Network logs
- Screenshots

---

## 🎓 Best Practices

### 1. **Use Unique Mock IDs**

```javascript
// Good
.mockNetworkRequest({ id: 100, urlPattern: '...' })
.mockNetworkRequest({ id: 101, urlPattern: '...' })

// Bad - Same ID will overwrite
.mockNetworkRequest({ id: 1, urlPattern: '...' })
.mockNetworkRequest({ id: 1, urlPattern: '...' })
```

### 2. **Clean Up After Tests**

```javascript
after: function(browser) {
  browser.clearAllMocks().end();
}
```

### 3. **Use URL Patterns Wisely**

```javascript
// Specific endpoint
urlPattern: '**/api/v1/users/123'

// All user endpoints
urlPattern: '**/api/v1/users*'

// Query parameters
urlPattern: '**/api/search?q=*'
```

### 4. **Add Pauses After Mocks**

```javascript
browser
  .mockNetworkRequest({ ... })
  .pause(1000)  // Let extension register the rule
  .url('...')
```

### 5. **Verify Extension is Ready**

```javascript
before: function(browser) {
  browser.pingExtension((isReady) => {
    if (!isReady) {
      console.error('Extension not ready!');
    }
  });
}
```

---

## 🐛 Troubleshooting

### Extension Not Loading

**Problem:** Extension ID not found

**Solution:**
```bash
# Run local test first to get extension ID
npm run test:local

# Then update .env with the ID shown in console
EXTENSION_ID=abcdefghijklmnop
```

### Mock Not Working

**Problem:** API calls not being intercepted

**Checklist:**
1. ✅ Extension is packed: `npm run pack-extension`
2. ✅ URL pattern matches exactly
3. ✅ Added pause after setting mock
4. ✅ Extension ID is correct in .env

### BrowserStack Connection Issues

**Problem:** Tests fail to connect to BrowserStack

**Solution:**
```bash
# Verify credentials
echo $BROWSERSTACK_USERNAME
echo $BROWSERSTACK_ACCESS_KEY

# Test connection
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
  https://api.browserstack.com/automate/plan.json
```

### Tests Running But Failing

**Problem:** Tests execute but assertions fail

**Debug Steps:**
1. Enable debug mode: `DEBUG=true npm test`
2. Check screenshots in `./reports/screenshots/`
3. Review BrowserStack logs
4. Add more pauses: `.pause(2000)`

---

## 📝 Scripts Reference

| Script | Description |
|--------|-------------|
| `npm test` | Run all tests (packs extension first) |
| `npm run test:local` | Run tests locally |
| `npm run test:browserstack` | Run tests on BrowserStack |
| `npm run test:parallel` | Run tests in parallel |
| `npm run pack-extension` | Pack Chrome extension |
| `npm run setup` | Interactive setup wizard |
| `npm run clean` | Clean generated files |
| `npm run report` | Generate HTML report |
| `npm run lint` | Lint JavaScript files |
| `npm run validate` | Lint + Pack extension |

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🆘 Support

For issues and questions:
- 📧 Email: qa-team@example.com
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/nightwatch-mock-api-framework/issues)
- 📚 Docs: [Full Documentation](https://github.com/yourusername/nightwatch-mock-api-framework/wiki)

---

## 🙏 Acknowledgments

- [Nightwatch.js](https://nightwatchjs.org)
- [BrowserStack](https://www.browserstack.com)
- [Chrome Extensions](https://developer.chrome.com/docs/extensions)

---

**Built with ❤️ by QA Automation Team**
