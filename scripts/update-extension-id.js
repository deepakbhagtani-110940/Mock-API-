/**
 * Utility script to extract Extension ID after first run
 * This helps automate the process of finding and storing the extension ID
 */

const fs = require('fs-extra');
const path = require('path');

const ENV_FILE = path.resolve(__dirname, '../.env');

async function updateExtensionId(extensionId) {
  console.log('\n🔧 Updating Extension ID in .env file...\n');

  try {
    // Read current .env file
    let envContent = await fs.readFile(ENV_FILE, 'utf8');

    // Update EXTENSION_ID
    if (envContent.includes('EXTENSION_ID=')) {
      envContent = envContent.replace(/EXTENSION_ID=.*/, `EXTENSION_ID=${extensionId}`);
    } else {
      envContent += `\nEXTENSION_ID=${extensionId}`;
    }

    // Write back to file
    await fs.writeFile(ENV_FILE, envContent);

    console.log(`✅ Extension ID updated: ${extensionId}\n`);
    console.log('📝 You can now run tests without manual configuration.\n');

  } catch (error) {
    console.error('❌ Error updating .env file:', error.message);
    console.log('\n💡 Manually add this line to your .env file:');
    console.log(`   EXTENSION_ID=${extensionId}\n`);
  }
}

// If called with extension ID argument
if (process.argv[2]) {
  updateExtensionId(process.argv[2]);
} else {
  console.log('\nUsage: node scripts/update-extension-id.js <extension-id>\n');
  console.log('Example: node scripts/update-extension-id.js abcdefghijklmnop\n');
}
