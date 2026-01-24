# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### 1️⃣ Install Dependencies (1 min)

```bash
npm install
```

### 2️⃣ Configure Environment (2 min)

Run the interactive setup:
```bash
npm run setup
```

Or manually create `.env`:
```bash
cp .env.example .env
# Edit .env with your BrowserStack credentials
```

### 3️⃣ Pack Extension (1 min)

```bash
npm run pack-extension
```

### 4️⃣ Run Tests (1 min)

```bash
# Local Chrome
npm run test:local

# BrowserStack
npm run test:browserstack
```

---

## 📖 Your First Test

Create `tests/my-first-test.js`:

```javascript
module.exports = {
  'Mock API Test': function(browser) {
    browser
      // Setup mock
      .mockNetworkRequest({
        id: 1,
        urlPattern: '**/api/data',
        responseBody: { message: 'Hello Mock!' }
      })
      
      // Test your app
      .url('https://example.com')
      .assert.containsText('body', 'Hello Mock!')
      
      // Cleanup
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

## 🎯 Common Patterns

### Pattern 1: Mock User Login

```javascript
browser
  .mockNetworkRequest({
    id: 100,
    urlPattern: '**/api/auth/login',
    method: 'POST',
    responseBody: {
      success: true,
      token: 'mock-token-123',
      user: { id: 1, name: 'Test User' }
    }
  })
  .url('https://app.com/login')
  .setValue('#email', 'test@example.com')
  .setValue('#password', 'password')
  .click('#login-button')
  .assert.containsText('.welcome', 'Test User');
```

### Pattern 2: Mock Error Response

```javascript
browser
  .mockNetworkRequest({
    id: 101,
    urlPattern: '**/api/users/999',
    responseBody: {
      error: 'User not found',
      code: 404
    },
    statusCode: 404
  })
  .url('https://app.com/users/999')
  .assert.containsText('.error', 'User not found');
```

### Pattern 3: Mock Multiple Endpoints

```javascript
browser
  .mockNetworkRequest({
    id: 200,
    urlPattern: '**/api/products',
    responseBody: [
      { id: 1, name: 'Product A', price: 10 },
      { id: 2, name: 'Product B', price: 20 }
    ]
  })
  .mockNetworkRequest({
    id: 201,
    urlPattern: '**/api/cart',
    responseBody: { items: [], total: 0 }
  })
  .url('https://shop.com')
  .assert.elementCount('.product', 2);
```

---

## 🔧 Troubleshooting

### Extension Not Found?

```bash
# Get extension ID
npm run test:local

# Look for console output:
# "Extension ID: abcdefgh..."

# Update .env
echo "EXTENSION_ID=abcdefgh..." >> .env
```

### Mock Not Working?

Add a pause after setting mock:
```javascript
browser
  .mockNetworkRequest({ ... })
  .pause(1000)  // Wait for rule to register
  .url('...')
```

### BrowserStack Issues?

Verify credentials:
```bash
curl -u "$BROWSERSTACK_USERNAME:$BROWSERSTACK_ACCESS_KEY" \
  https://api.browserstack.com/automate/plan.json
```

---

## 📚 Next Steps

1. ✅ Read the [full README](README.md)
2. ✅ Explore [example tests](tests/)
3. ✅ Learn [custom commands](commands/)
4. ✅ Check [best practices](README.md#best-practices)

---

**Need Help?** Open an issue on GitHub! 🙋‍♂️
