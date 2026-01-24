# 🚀 Nightwatch.js Network Mocking Framework

**Production-ready test automation framework with advanced API mocking capabilities**

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js](https://img.shields.io/badge/node-%3E%3D18.0.0-brightgreen)](https://nodejs.org)
[![Nightwatch](https://img.shields.io/badge/Nightwatch-v3.3.0-blue)](https://nightwatchjs.org)

---

## 📚 Quick Links

- **[📖 Full Documentation](README.md)** - Complete setup and usage guide
- **[⚡ Quick Start](docs/QUICKSTART.md)** - Get started in 5 minutes
- **[🔧 API Reference](docs/API.md)** - Detailed API documentation
- **[🤝 Contributing](CONTRIBUTING.md)** - Contribution guidelines
- **[📝 Changelog](CHANGELOG.md)** - Version history

---

## ✨ What's This?

A complete, enterprise-grade solution for **intercepting and mocking network requests** during automated testing with:

- ✅ **Chrome Extension** - Custom extension using declarativeNetRequest API
- ✅ **Nightwatch.js Integration** - Seamless command integration
- ✅ **BrowserStack Ready** - Cloud testing with automatic extension loading
- ✅ **Production Best Practices** - Industry-standard architecture
- ✅ **Zero Dependencies** - Self-contained mocking solution

---

## 🎯 Key Features

| Feature | Description |
|---------|-------------|
| **🌐 Network Mocking** | Intercept and mock any HTTP request |
| **☁️ Cloud Testing** | Run on BrowserStack with full extension support |
| **⚡ Fast Setup** | Get running in under 5 minutes |
| **🔧 Easy API** | Simple, chainable commands |
| **📊 Rich Reporting** | Screenshots, videos, and detailed logs |
| **🚀 Parallel Tests** | Run tests concurrently for speed |
| **📦 Complete Package** | Extension + Tests + Scripts + Docs |

---

## 🏗️ Project Structure

```
Mock-API-/
├── 📁 mock-extension/        Chrome extension for network mocking
├── 📁 commands/              Custom Nightwatch commands
├── 📁 tests/                 Example test suites
├── 📁 scripts/               Build and utility scripts
├── 📁 page-objects/          Page object models
├── 📁 assertions/            Custom assertions
├── 📁 docs/                  Additional documentation
├── 📄 nightwatch.conf.js     Nightwatch configuration
├── 📄 globals.js             Global test settings
├── 📄 package.json           Project dependencies
└── 📄 README.md             Full documentation
```

---

## 🚀 Quick Start

### 1. Install

```bash
npm install
```

### 2. Configure

```bash
npm run setup
# Or manually: cp .env.example .env
```

### 3. Pack Extension

```bash
npm run pack-extension
```

### 4. Run Tests

```bash
# Local
npm run test:local

# BrowserStack
npm run test:browserstack
```

**[📖 See detailed setup →](docs/QUICKSTART.md)**

---

## 💡 Simple Example

```javascript
module.exports = {
  'Mock API Test': function(browser) {
    browser
      // Setup mock
      .mockNetworkRequest({
        id: 1,
        urlPattern: '**/api/users',
        responseBody: { id: 1, name: 'Test User' }
      })
      
      // Test your app
      .url('https://example.com')
      .assert.containsText('.username', 'Test User')
      
      // Cleanup
      .clearAllMocks()
      .end();
  }
};
```

---

## 📊 Use Cases

Perfect for testing scenarios where you need to:

- ✅ Mock third-party API responses
- ✅ Test error handling without breaking APIs
- ✅ Simulate slow network conditions
- ✅ Test with specific data sets
- ✅ Avoid rate limits during testing
- ✅ Test offline functionality
- ✅ Control API response timing
- ✅ Isolate frontend from backend changes

---

## 🛠️ Available Commands

```javascript
// Setup mock
browser.mockNetworkRequest({ id, urlPattern, responseBody })

// Clear specific mock
browser.clearMock(id)

// Clear all mocks
browser.clearAllMocks()

// Check extension health
browser.pingExtension()

// Get extension ID
browser.getExtensionId()
```

**[🔧 Full API Reference →](docs/API.md)**

---

## 📦 What's Included?

### Chrome Extension
- ✅ Manifest V3 compliant
- ✅ declarativeNetRequest API
- ✅ External messaging support
- ✅ Dynamic rule management

### Test Framework
- ✅ Nightwatch.js v3.3.0
- ✅ BrowserStack integration
- ✅ Custom commands
- ✅ Page object examples
- ✅ Assertion helpers

### Development Tools
- ✅ Automated extension packing
- ✅ Setup wizard
- ✅ Clean scripts
- ✅ Report generation
- ✅ ESLint configuration

### Documentation
- ✅ Complete README
- ✅ Quick start guide
- ✅ API reference
- ✅ Contributing guide
- ✅ Example tests

---

## 🎓 Learn More

| Resource | Description |
|----------|-------------|
| [📖 Full Documentation](README.md) | Complete setup, usage, and best practices |
| [⚡ Quick Start](docs/QUICKSTART.md) | 5-minute setup guide |
| [🔧 API Reference](docs/API.md) | Detailed command documentation |
| [📝 Examples](tests/) | Real-world test examples |
| [🤝 Contributing](CONTRIBUTING.md) | How to contribute |

---

## 📞 Support

- **📧 Email**: qa-team@example.com
- **🐛 Issues**: [GitHub Issues](https://github.com/yourusername/Mock-API-/issues)
- **💬 Discussions**: [GitHub Discussions](https://github.com/yourusername/Mock-API-/discussions)

---

## 📄 License

MIT License - see [LICENSE](LICENSE) file

---

## 🙏 Built By

**Lead QA Automation Engineer** following industry best practices

Built with ❤️ using:
- [Nightwatch.js](https://nightwatchjs.org)
- [BrowserStack](https://www.browserstack.com)
- [Chrome Extensions API](https://developer.chrome.com/docs/extensions)

---

**Ready to get started? [Follow the Quick Start Guide →](docs/QUICKSTART.md)**
