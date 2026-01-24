/**
 * Setup script for initial project configuration
 */

const fs = require('fs-extra');
const path = require('path');
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function question(query) {
  return new Promise(resolve => rl.question(query, resolve));
}

async function setup() {
  console.log('\n🎯 Nightwatch Mock API Framework - Setup Wizard\n');
  console.log('This wizard will help you configure your testing environment.\n');

  try {
    // Check if .env exists
    const envPath = path.resolve(__dirname, '../.env');
    const envExists = await fs.pathExists(envPath);

    if (envExists) {
      const overwrite = await question('⚠️  .env file already exists. Overwrite? (y/N): ');
      if (overwrite.toLowerCase() !== 'y') {
        console.log('Setup cancelled.');
        rl.close();
        return;
      }
    }

    // Collect configuration
    console.log('\n📝 BrowserStack Configuration:');
    const bsUsername = await question('   Username: ');
    const bsAccessKey = await question('   Access Key: ');

    console.log('\n🌐 Test Configuration:');
    const baseUrl = await question('   Base URL (default: https://example.com): ') || 'https://example.com';
    const testEnv = await question('   Environment (default: staging): ') || 'staging';

    console.log('\n🖥️  Browser Configuration:');
    const browserName = await question('   Browser Name (default: Chrome): ') || 'Chrome';
    const browserVersion = await question('   Browser Version (default: latest): ') || 'latest';
    const os = await question('   OS (default: Windows): ') || 'Windows';
    const osVersion = await question('   OS Version (default: 10): ') || '10';

    // Create .env file
    const envContent = `# BrowserStack Credentials
BROWSERSTACK_USERNAME=${bsUsername}
BROWSERSTACK_ACCESS_KEY=${bsAccessKey}

# Test Configuration
TEST_ENV=${testEnv}
BASE_URL=${baseUrl}

# Browser Configuration
BROWSER_NAME=${browserName}
BROWSER_VERSION=${browserVersion}
OS=${os}
OS_VERSION=${osVersion}

# Extension Configuration
EXTENSION_ID=

# Reporting
REPORT_DIR=./reports
ENABLE_VIDEO=true
ENABLE_NETWORK_LOGS=true

# Timeout Configuration
TIMEOUT_ASYNC_SCRIPT=15000
TIMEOUT_IMPLICIT=5000
TIMEOUT_PAGE_LOAD=60000

# Parallel Execution
MAX_WORKERS=5

# Debug Mode
DEBUG=false
VERBOSE=false
`;

    await fs.writeFile(envPath, envContent);
    console.log('\n✅ .env file created successfully!');

    // Create reports directory
    const reportsDir = path.resolve(__dirname, '../reports');
    await fs.ensureDir(reportsDir);
    await fs.ensureDir(path.join(reportsDir, 'screenshots'));
    console.log('✅ Reports directory created');

    // Create page-objects directory
    const pageObjectsDir = path.resolve(__dirname, '../page-objects');
    await fs.ensureDir(pageObjectsDir);
    console.log('✅ Page objects directory created');

    // Create assertions directory
    const assertionsDir = path.resolve(__dirname, '../assertions');
    await fs.ensureDir(assertionsDir);
    console.log('✅ Assertions directory created');

    console.log('\n🎉 Setup completed successfully!\n');
    console.log('📝 Next steps:');
    console.log('   1. Install dependencies: npm install');
    console.log('   2. Pack extension: npm run pack-extension');
    console.log('   3. Run tests: npm test\n');

  } catch (error) {
    console.error('\n❌ Setup failed:', error.message);
    process.exit(1);
  } finally {
    rl.close();
  }
}

// Run setup
setup();
