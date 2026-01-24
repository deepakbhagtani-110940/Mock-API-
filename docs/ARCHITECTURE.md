# Architecture Overview

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    Nightwatch Test Suite                        │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  Test Script (mock_api_test.js)                           │  │
│  │                                                            │  │
│  │  browser.mockNetworkRequest({                            │  │
│  │    id: 1,                                                │  │
│  │    urlPattern: '**/api/users',                          │  │
│  │    responseBody: { ... }                                │  │
│  │  })                                                      │  │
│  └───────────────────────┬──────────────────────────────────┘  │
│                          │                                      │
│                          ↓                                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Custom Command (mockNetworkRequest.js)                  │  │
│  │                                                           │  │
│  │  - Validates configuration                               │  │
│  │  - Executes browser script                              │  │
│  │  - Sends message to extension                           │  │
│  └──────────────────────┬───────────────────────────────────┘  │
└────────────────────────│───────────────────────────────────────┘
                         │
                         ↓
┌─────────────────────────────────────────────────────────────────┐
│                    Chrome Browser                                │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Web Page (example.com)                                   │  │
│  │                                                            │  │
│  │  - Makes API calls                                        │  │
│  │  - Receives mocked responses                             │  │
│  └──────────────────────┬───────────────────────────────────┘  │
│                          │                                      │
│                          ↓                                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Chrome Extension (Mock Network)                          │  │
│  │                                                            │  │
│  │  background.js:                                           │  │
│  │  - Receives mock config via chrome.runtime.onMessage     │  │
│  │  - Creates declarativeNetRequest rules                   │  │
│  │  - Intercepts matching requests                          │  │
│  │  - Returns mocked responses                              │  │
│  └──────────────────────┬───────────────────────────────────┘  │
│                          │                                      │
│                          ↓                                      │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  declarativeNetRequest API                                │  │
│  │                                                            │  │
│  │  Rule: {                                                  │  │
│  │    id: 1,                                                 │  │
│  │    condition: { urlFilter: '**/api/users' },            │  │
│  │    action: { redirect: 'data:...' }                     │  │
│  │  }                                                        │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

---

## 📊 Component Interaction Flow

```
┌─────────┐
│  Test   │
│  Suite  │
└────┬────┘
     │ 1. mockNetworkRequest()
     ↓
┌──────────────┐
│   Custom     │
│   Command    │
└────┬─────────┘
     │ 2. chrome.runtime.sendMessage()
     ↓
┌──────────────────┐
│    Extension     │
│    Background    │
│    Service       │
└────┬─────────────┘
     │ 3. updateDynamicRules()
     ↓
┌──────────────────┐
│ declarativeNet   │
│ Request API      │
└────┬─────────────┘
     │ 4. Intercepts HTTP requests
     ↓
┌──────────────┐
│  Web Page    │ ← 5. Returns mocked response
└──────────────┘
```

---

## 🔄 Data Flow

```
Test Configuration → Command Validation → Browser Script
                                              ↓
                                       Extension Message
                                              ↓
                                       Mock Rule Creation
                                              ↓
                                       Request Interception
                                              ↓
                                       Mocked Response
                                              ↓
                                       Test Assertion
```

---

## 🎯 Extension Message Types

```
┌─────────────────────────────────────────────────────────┐
│                     Extension API                        │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  SET_MOCK                                               │
│  ├── Creates new mock rule                             │
│  ├── Parameters: id, urlPattern, responseBody          │
│  └── Returns: success, ruleId                          │
│                                                          │
│  CLEAR_MOCK                                             │
│  ├── Removes specific mock                             │
│  ├── Parameters: id                                     │
│  └── Returns: success, message                         │
│                                                          │
│  CLEAR_ALL_MOCKS                                        │
│  ├── Removes all mocks                                 │
│  ├── Parameters: none                                   │
│  └── Returns: success, count                           │
│                                                          │
│  GET_ACTIVE_MOCKS                                       │
│  ├── Lists all active mocks                            │
│  ├── Parameters: none                                   │
│  └── Returns: success, mocks[]                         │
│                                                          │
│  PING                                                    │
│  ├── Health check                                       │
│  ├── Parameters: none                                   │
│  └── Returns: success, message                         │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

---

## 🗂️ File Organization

```
┌─ Mock-API-/
│
├─ 🎨 Extension Layer
│  └─ mock-extension/
│     ├─ manifest.json      (Configuration)
│     ├─ background.js      (Service Worker)
│     └─ icons/             (UI Assets)
│
├─ 🧪 Test Layer
│  ├─ tests/                (Test Suites)
│  ├─ page-objects/         (Page Models)
│  └─ assertions/           (Custom Assertions)
│
├─ 🔧 Command Layer
│  └─ commands/
│     ├─ mockNetworkRequest.js
│     ├─ clearMock.js
│     ├─ clearAllMocks.js
│     ├─ pingExtension.js
│     └─ getExtensionId.js
│
├─ ⚙️ Configuration Layer
│  ├─ nightwatch.conf.js    (Test Config)
│  ├─ globals.js            (Global Settings)
│  ├─ .env                  (Environment Vars)
│  └─ package.json          (Dependencies)
│
├─ 🛠️ Build Layer
│  └─ scripts/
│     ├─ pack-extension.js
│     ├─ setup.js
│     ├─ clean.js
│     └─ generate-report.js
│
└─ 📖 Documentation Layer
   ├─ README.md
   ├─ docs/
   ├─ CONTRIBUTING.md
   └─ CHANGELOG.md
```

---

## 🌐 BrowserStack Integration

```
┌─────────────────┐
│   Developer     │
│   Machine       │
└────────┬────────┘
         │
         │ npm run test:browserstack
         ↓
┌─────────────────────────────────────┐
│   Nightwatch Configuration          │
│   - Reads .crx file                │
│   - Converts to Base64             │
│   - Sends to BrowserStack          │
└────────┬────────────────────────────┘
         │
         │ HTTPS
         ↓
┌─────────────────────────────────────┐
│   BrowserStack Hub                  │
│   hub-cloud.browserstack.com:443   │
└────────┬────────────────────────────┘
         │
         ↓
┌─────────────────────────────────────┐
│   Remote Chrome Instance            │
│   - Loads extension from Base64    │
│   - Runs tests                     │
│   - Captures video/logs            │
└────────┬────────────────────────────┘
         │
         │ Test Results
         ↓
┌─────────────────────────────────────┐
│   Reports & Artifacts               │
│   - Screenshots                     │
│   - Videos                         │
│   - Console logs                   │
│   - Test reports                   │
└─────────────────────────────────────┘
```

---

## 🔐 Security Model

```
┌─────────────────────────────────────────────┐
│         Extension Permissions                │
├─────────────────────────────────────────────┤
│                                              │
│  ✅ declarativeNetRequest                   │
│     - Modify network requests              │
│     - Block/redirect requests              │
│                                              │
│  ✅ declarativeNetRequestWithHostAccess     │
│     - Access all URLs                      │
│                                              │
│  ✅ storage                                  │
│     - Store mock configurations            │
│                                              │
│  ✅ host_permissions: <all_urls>            │
│     - Intercept any domain                 │
│                                              │
│  ✅ externally_connectable                  │
│     - Allow test script communication      │
│                                              │
└─────────────────────────────────────────────┘
```

---

## 📈 Scalability Considerations

```
┌─────────────────────────────────────┐
│    Parallel Test Execution          │
├─────────────────────────────────────┤
│                                      │
│  Worker 1 → Chrome Instance 1       │
│  Worker 2 → Chrome Instance 2       │
│  Worker 3 → Chrome Instance 3       │
│  Worker 4 → Chrome Instance 4       │
│  Worker 5 → Chrome Instance 5       │
│                                      │
│  Configuration: MAX_WORKERS=5       │
│                                      │
└─────────────────────────────────────┘
```

---

## 🎭 Mock Scenarios Support

```
┌────────────────────────────────────────────┐
│         Mock Scenario Types                 │
├────────────────────────────────────────────┤
│                                             │
│  1. Success Response (200 OK)              │
│     └─ Normal API response                │
│                                             │
│  2. Error Response (4xx, 5xx)             │
│     └─ Error handling testing             │
│                                             │
│  3. Custom Headers                         │
│     └─ Auth tokens, CORS, etc.            │
│                                             │
│  4. Method-specific (GET, POST, etc.)     │
│     └─ Different responses per method     │
│                                             │
│  5. Multiple Endpoints                     │
│     └─ Complex user journeys              │
│                                             │
│  6. Dynamic Responses                      │
│     └─ Data-driven testing                │
│                                             │
└────────────────────────────────────────────┘
```

---

## 🔄 CI/CD Pipeline

```
┌─────────┐
│  Push   │
│  Code   │
└────┬────┘
     │
     ↓
┌──────────────┐
│  Lint Code   │
└────┬─────────┘
     │
     ↓
┌──────────────┐
│ Build        │
│ Extension    │
└────┬─────────┘
     │
     ↓
┌──────────────┐
│  Run Tests   │
│  (Local)     │
└────┬─────────┘
     │
     ↓
┌──────────────┐
│  Run Tests   │
│(BrowserStack)│
└────┬─────────┘
     │
     ↓
┌──────────────┐
│  Generate    │
│  Reports     │
└────┬─────────┘
     │
     ↓
┌──────────────┐
│   Upload     │
│  Artifacts   │
└──────────────┘
```

---

This architecture supports:
- ✅ Distributed testing
- ✅ Parallel execution
- ✅ Cloud integration
- ✅ Easy maintenance
- ✅ Scalable design
