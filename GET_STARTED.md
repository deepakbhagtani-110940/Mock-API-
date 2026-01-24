# 🚀 GET STARTED IN 4 STEPS

## Quick Setup Guide

Follow these 4 simple steps to start testing with network mocking!

---

## STEP 1: Install Dependencies (2 minutes)

```bash
cd /workspaces/Mock-API-
npm install
```

**What happens:**
- Installs Nightwatch.js
- Installs BrowserStack adapter
- Installs build dependencies
- Sets up development tools

**Expected output:**
```
✓ Installed 150+ packages
✓ ChromeDriver installed
✓ GeckoDriver installed
```

---

## STEP 2: Configure Environment (2 minutes)

### Option A: Interactive Setup (Recommended)
```bash
npm run setup
```

Follow the prompts to enter:
- BrowserStack username
- BrowserStack access key
- Test URL
- Browser preferences

### Option B: Manual Setup
```bash
cp .env.example .env
nano .env  # or your preferred editor
```

Update these values:
```bash
BROWSERSTACK_USERNAME=your_username
BROWSERSTACK_ACCESS_KEY=your_access_key
BASE_URL=https://your-app.com
```

---

## STEP 3: Pack Extension (1 minute)

```bash
npm run pack-extension
```

**What happens:**
- Validates extension files
- Creates .zip archive
- Converts to .crx format
- Generates base64 for BrowserStack

**Expected output:**
```
📦 Packing extension as ZIP...
✅ Extension packed: mock-extension.zip
🔄 Converting to CRX format...
✅ CRX file created: mock-extension.crx
   Size: 15.2 KB
✅ Extension packaging completed successfully!
```

---

## STEP 4: Run Your First Test (30 seconds)

### Local Testing (Recommended First)
```bash
npm run test:local
```

This will:
1. Start ChromeDriver
2. Load Chrome with extension
3. Run example tests
4. Display extension ID
5. Generate reports

**Look for this output:**
```
✅ Extension found: Nightwatch Network Mocker
📋 Extension ID: abcdefghijklmnop
```

**Copy the Extension ID and add to .env:**
```bash
EXTENSION_ID=abcdefghijklmnop
```

### BrowserStack Testing
```bash
npm run test:browserstack
```

This will:
1. Connect to BrowserStack
2. Start remote Chrome instance
3. Load extension automatically
4. Run tests in cloud
5. Record video

---

## 🎉 You're Done!

Your framework is now ready for production use!

---

## 📝 Write Your First Test

Create `tests/my-first-test.js`:

```javascript
module.exports = {
  'My First Mock Test': function(browser) {
    browser
      // Setup mock
      .mockNetworkRequest({
        id: 1,
        urlPattern: '**/api/users',
        responseBody: {
          id: 123,
          name: 'Test User',
          email: 'test@example.com'
        }
      })
      .pause(1000)
      
      // Navigate to your app
      .url('https://your-app.com')
      .pause(2000)
      
      // Verify mocked data appears
      .assert.containsText('#user-name', 'Test User')
      
      // Clean up
      .clearAllMocks()
      .end();
  }
};
```

Run it:
```bash
npx nightwatch tests/my-first-test.js
```

---

## 🔧 Common Commands

```bash
# Testing
npm test                    # Run all tests (with extension pack)
npm run test:local          # Test locally
npm run test:browserstack   # Test on BrowserStack
npm run test:parallel       # Parallel execution
npm run test:specific       # Run specific test file

# Development
npm run pack-extension      # Rebuild extension
npm run setup               # Reconfigure environment
npm run clean               # Clean build files
npm run report              # Generate HTML report
npm run lint                # Check code quality
npm run validate            # Lint + Pack

# View Results
open reports/test-report.html  # View HTML report
```

---

## 📚 Learn More

| Guide | What You'll Learn |
|-------|------------------|
| [README.md](README.md) | Complete documentation |
| [docs/QUICKSTART.md](docs/QUICKSTART.md) | Detailed setup guide |
| [docs/API.md](docs/API.md) | All available commands |
| [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) | How it works |
| [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) | Project overview |

---

## ❓ Troubleshooting

### Extension Not Loading?
```bash
npm run pack-extension
npm run test:local  # Note the extension ID shown
# Update .env with EXTENSION_ID
```

### Tests Failing?
```bash
# Check BrowserStack credentials
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
  https://api.browserstack.com/automate/plan.json

# View detailed logs
DEBUG=true npm run test:local
```

### Mock Not Working?
- Add `.pause(1000)` after setting mock
- Verify URL pattern matches exactly
- Check extension ID in .env

---

## 🎯 Next Steps

1. ✅ Review example tests in `tests/` directory
2. ✅ Create your own test suites
3. ✅ Set up CI/CD with `.github/workflows/`
4. ✅ Explore page objects in `page-objects/`
5. ✅ Read best practices in README.md

---

## 💡 Tips

- **Start Local**: Always test locally first to get extension ID
- **Use Pauses**: Add 1-2 second pauses after setting mocks
- **Unique IDs**: Use unique IDs for each mock (1, 2, 3, etc.)
- **Clean Up**: Always clear mocks after tests
- **Check Logs**: Use `DEBUG=true` for troubleshooting

---

## 🆘 Need Help?

- 📖 [Full Documentation](README.md)
- 🐛 [GitHub Issues](https://github.com/yourusername/Mock-API-/issues)
- 💬 [Discussions](https://github.com/yourusername/Mock-API-/discussions)
- 📧 Email: qa-team@example.com

---

**Happy Testing! 🚀**
