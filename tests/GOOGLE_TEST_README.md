# 🌐 Google.com Mock Test - Quick Start

## What This Test Does

This test demonstrates the full power of the Nightwatch Mock API Framework by:

1. **Intercepting** the request to google.com
2. **Replacing** the entire HTML response with custom content
3. **Displaying** "Hello World" instead of the Google search page
4. **Running** on BrowserStack cloud infrastructure
5. **Verifying** the mock is working correctly

---

## 🚀 Run the Test

### On BrowserStack (Recommended)

```bash
npm run test:browserstack -- --test tests/google_mock_test.js
```

### On Local Chrome

```bash
npm run test:local -- --test tests/google_mock_test.js
```

---

## 📋 Prerequisites

### 1. Environment Setup

Make sure you've completed the setup:

```bash
# Install dependencies
npm install

# Configure environment (if not done)
npm run setup

# Pack extension (if not done)
npm run pack-extension
```

### 2. BrowserStack Credentials

Your `.env` file should have:

```bash
BROWSERSTACK_USERNAME=your_username
BROWSERSTACK_ACCESS_KEY=your_access_key
```

Get these from: https://www.browserstack.com/accounts/settings

---

## 🎯 What You'll See

### Before Mock (Normal Google)
- Google search page
- Search box
- Google logo
- Links and buttons

### After Mock (Mocked Response)
- "Hello World" heading
- Purple gradient background
- Message: "This is a mocked response from Nightwatch Mock API Framework"
- Status badge: "✅ API Mocking Active"

---

## 📊 Test Flow

```
1. Set up mock for google.com
   ↓
2. Navigate to https://www.google.com
   ↓
3. Extension intercepts the request
   ↓
4. Returns custom HTML with "Hello World"
   ↓
5. Verify "Hello World" appears
   ↓
6. Take screenshot
   ↓
7. Clear mock
   ↓
8. Test toggle (on/off)
```

---

## 🔍 Expected Output

```bash
🌐 Starting Google.com Mock Test
📝 This test will replace Google.com content with "Hello World"

📡 Setting up mock for google.com...
✅ Mock successfully set (Rule ID: 999)

🌐 Navigating to google.com...

🔍 Verifying mocked content...
✅ Main message "Hello World" should be displayed
✅ Sub message should be visible
✅ Mock confirmation message should be present
✅ Status badge should be visible
✅ Status badge should show mocking is active

📸 Taking screenshot...
✅ Page title should be "Mocked Google"

✅ SUCCESS! Google.com was successfully mocked!
📝 The page now displays "Hello World" instead of Google search
📸 Screenshot saved to: reports/screenshots/google-mocked.png

🧹 Cleaning up mock...
✅ Mock cleared successfully

🔄 Testing mock toggle...
🌐 Loading real Google.com (no mock)...
✅ Real Google should not have mock message

📡 Re-enabling mock...
✅ Mock successfully set (Rule ID: 1000)
✅ Mock should be re-enabled successfully
✅ Mock toggle verified!

✅ Google Mock Test Completed
```

---

## 📸 Screenshot

After running, check:
```
reports/screenshots/google-mocked.png
```

You'll see the mocked Google page with "Hello World"!

---

## 🎨 The Mocked Page Includes

- **Beautiful UI**: Purple gradient background
- **Clear Message**: "Hello World" in large text
- **Confirmation**: Shows it's a mocked response
- **Status Badge**: "API Mocking Active"
- **Details**: Shows original URL, interception info, and BrowserStack status

---

## 🔧 How It Works

### 1. Mock Setup
```javascript
browser.mockNetworkRequest({
  id: 999,
  urlPattern: '*google.com*',
  responseBody: customHTML,
  statusCode: 200
});
```

### 2. URL Pattern
- `*google.com*` - Matches any URL containing "google.com"
- Works for: www.google.com, google.com, google.com/search, etc.

### 3. Custom HTML
- Complete HTML document with CSS
- Styled with gradient background
- Responsive and modern design

### 4. Verification
- Checks for "Hello World" text
- Verifies all elements are present
- Takes screenshot for visual confirmation

---

## 💡 Customization

### Change the Message

Edit the `customHTML` in the test:

```javascript
const customHTML = `
  <!DOCTYPE html>
  <html>
  <body>
    <h1>Your Custom Message Here</h1>
  </body>
  </html>
`;
```

### Change the URL Pattern

Mock a different site:

```javascript
urlPattern: '*facebook.com*'  // Mock Facebook
urlPattern: '*twitter.com*'   // Mock Twitter
urlPattern: '*github.com*'    // Mock GitHub
```

### Add More Assertions

```javascript
.assert.containsText('selector', 'text')
.assert.visible('selector')
.assert.cssProperty('selector', 'property', 'value')
```

---

## 🐛 Troubleshooting

### Mock Not Working?

1. **Check Extension ID**
   ```bash
   npm run test:local  # Look for extension ID in output
   # Add to .env: EXTENSION_ID=your_id_here
   ```

2. **Increase Pauses**
   ```javascript
   .pause(3000)  // Wait longer for mock to register
   ```

3. **Check URL Pattern**
   ```javascript
   // Make sure pattern matches
   urlPattern: '*google.com*'  // Very broad
   urlPattern: 'https://www.google.com'  // Very specific
   ```

### BrowserStack Connection Issues?

```bash
# Test credentials
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
  https://api.browserstack.com/automate/plan.json
```

### Test Failing on Assertions?

```bash
# Run with debug mode
DEBUG=true npm run test:browserstack -- --test tests/google_mock_test.js

# Check screenshot
open reports/screenshots/google-mocked.png
```

---

## 📊 BrowserStack Dashboard

After running, check your BrowserStack dashboard for:
- ✅ Video recording of the test
- ✅ Console logs
- ✅ Network logs
- ✅ Screenshots
- ✅ Test details

URL: https://automate.browserstack.com/dashboard

---

## 🎯 Next Steps

1. ✅ Run the test successfully
2. ✅ View the screenshot
3. ✅ Check BrowserStack dashboard
4. ✅ Customize the HTML content
5. ✅ Try mocking other websites
6. ✅ Create your own test cases

---

## 📚 Related Examples

- [mock_api_test.js](mock_api_test.js) - Basic API mocking
- [ecommerce_flow_test.js](ecommerce_flow_test.js) - E2E flow with mocks

---

## 🆘 Need Help?

- 📖 [Full Documentation](../README.md)
- 🔧 [API Reference](../docs/API.md)
- 💡 [Quick Start](../docs/QUICKSTART.md)
- 🏗️ [Architecture](../docs/ARCHITECTURE.md)

---

**Happy Testing! 🚀**

Run now:
```bash
npm run test:browserstack -- --test tests/google_mock_test.js
```
