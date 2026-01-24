/**
 * Nightwatch.js Configuration File
 * Production-ready setup for BrowserStack testing with extension support
 */

const fs = require('fs');
const path = require('path');
require('dotenv').config();

// Extension path
const EXTENSION_CRX_PATH = path.resolve(__dirname, './mock-extension.crx');
const EXTENSION_DIR_PATH = path.resolve(__dirname, './mock-extension');

// Read extension as base64 if it exists
let extensionBase64 = '';
if (fs.existsSync(EXTENSION_CRX_PATH)) {
  extensionBase64 = fs.readFileSync(EXTENSION_CRX_PATH, { encoding: 'base64' });
} else {
  console.warn('⚠️  Extension CRX file not found. Run: npm run pack-extension');
}

module.exports = {
  // Source folders
  src_folders: ['tests'],
  
  // Output folder for screenshots and reports
  output_folder: process.env.REPORT_DIR || './reports',
  
  // Custom commands path
  custom_commands_path: ['commands'],
  
  // Custom assertions path
  custom_assertions_path: ['assertions'],
  
  // Page objects
  page_objects_path: ['page-objects'],
  
  // Globals path
  globals_path: 'globals.js',
  
  // Test workers for parallel execution
  test_workers: {
    enabled: true,
    workers: parseInt(process.env.MAX_WORKERS || '5')
  },
  
  // Webdriver settings
  webdriver: {
    start_process: false
  },
  
  // Test settings
  test_settings: {
    default: {
      launch_url: process.env.BASE_URL || 'https://example.com',
      
      screenshots: {
        enabled: true,
        on_failure: true,
        on_error: true,
        path: './reports/screenshots'
      },
      
      desiredCapabilities: {
        browserName: 'chrome'
      },
      
      globals: {
        waitForConditionTimeout: 15000,
        asyncHookTimeout: 15000,
        retryAssertionTimeout: 5000,
        
        // Extension configuration
        extensionId: process.env.EXTENSION_ID || '',
        mockExtensionPath: EXTENSION_DIR_PATH
      }
    },
    
    // Local Chrome configuration
    local: {
      selenium: {
        start_process: true,
        port: 9515,
        server_path: require('chromedriver').path
      },
      
      desiredCapabilities: {
        browserName: 'chrome',
        'goog:chromeOptions': {
          args: [
            `--load-extension=${EXTENSION_DIR_PATH}`,
            '--disable-dev-shm-usage',
            '--no-sandbox',
            '--disable-gpu'
          ]
        }
      }
    },
    
    // BrowserStack configuration
    browserstack: {
      selenium: {
        host: 'hub-cloud.browserstack.com',
        port: 443
      },
      
      desiredCapabilities: {
        'bstack:options': {
          userName: process.env.BROWSERSTACK_USERNAME,
          accessKey: process.env.BROWSERSTACK_ACCESS_KEY,
          os: process.env.OS || 'Windows',
          osVersion: process.env.OS_VERSION || '10',
          browserName: process.env.BROWSER_NAME || 'Chrome',
          browserVersion: process.env.BROWSER_VERSION || 'latest',
          
          // BrowserStack specific options
          local: false,
          seleniumVersion: '4.0.0',
          video: process.env.ENABLE_VIDEO === 'true',
          networkLogs: process.env.ENABLE_NETWORK_LOGS === 'true',
          debug: process.env.DEBUG === 'true',
          consoleLogs: 'verbose',
          
          // Project identification
          projectName: 'Nightwatch Mock API Framework',
          buildName: `Build ${new Date().toISOString()}`,
          sessionName: 'Network Mocking Test'
        },
        
        'goog:chromeOptions': {
          // Load extension via base64 for BrowserStack
          extensions: extensionBase64 ? [extensionBase64] : [],
          args: [
            '--disable-dev-shm-usage',
            '--no-sandbox',
            '--disable-gpu'
          ]
        }
      },
      
      // Disable screenshots for BrowserStack (video is used instead)
      screenshots: {
        enabled: false
      }
    },
    
    // BrowserStack - Firefox configuration
    'browserstack.firefox': {
      extends: 'browserstack',
      
      desiredCapabilities: {
        'bstack:options': {
          browserName: 'Firefox',
          browserVersion: 'latest'
        }
      }
    },
    
    // BrowserStack - Safari configuration
    'browserstack.safari': {
      extends: 'browserstack',
      
      desiredCapabilities: {
        'bstack:options': {
          os: 'OS X',
          osVersion: 'Monterey',
          browserName: 'Safari',
          browserVersion: 'latest'
        }
      }
    }
  }
};
