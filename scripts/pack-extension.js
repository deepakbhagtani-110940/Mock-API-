/**
 * Script to pack Chrome extension into .crx file
 * This runs automatically before tests via pretest script
 */

const fs = require('fs-extra');
const path = require('path');
const archiver = require('archiver');
const { exec } = require('child_process');
const { promisify } = require('util');

const execAsync = promisify(exec);

const EXTENSION_DIR = path.resolve(__dirname, '../mock-extension');
const OUTPUT_CRX = path.resolve(__dirname, '../mock-extension.crx');
const OUTPUT_ZIP = path.resolve(__dirname, '../mock-extension.zip');

/**
 * Pack extension as ZIP (compatible with BrowserStack)
 */
async function packExtensionAsZip() {
  console.log('📦 Packing extension as ZIP...');
  
  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(OUTPUT_ZIP);
    const archive = archiver('zip', {
      zlib: { level: 9 }
    });

    output.on('close', () => {
      console.log(`✅ Extension packed: ${OUTPUT_ZIP}`);
      console.log(`   Size: ${(archive.pointer() / 1024).toFixed(2)} KB`);
      resolve(OUTPUT_ZIP);
    });

    archive.on('error', (err) => {
      reject(err);
    });

    archive.pipe(output);
    archive.directory(EXTENSION_DIR, false);
    archive.finalize();
  });
}

/**
 * Convert ZIP to base64 encoded CRX-compatible format
 */
async function convertToCrx() {
  console.log('🔄 Converting to CRX format...');
  
  try {
    // Read ZIP file
    const zipBuffer = await fs.readFile(OUTPUT_ZIP);
    
    // Write as CRX (for BrowserStack, we use base64 encoded ZIP)
    await fs.writeFile(OUTPUT_CRX, zipBuffer);
    
    console.log(`✅ CRX file created: ${OUTPUT_CRX}`);
    
    // Clean up ZIP file
    await fs.remove(OUTPUT_ZIP);
    
    return OUTPUT_CRX;
  } catch (error) {
    throw new Error(`Failed to convert to CRX: ${error.message}`);
  }
}

/**
 * Validate extension structure
 */
async function validateExtension() {
  console.log('🔍 Validating extension structure...');
  
  const requiredFiles = [
    'manifest.json',
    'background.js',
    'icon16.png',
    'icon48.png',
    'icon128.png'
  ];

  for (const file of requiredFiles) {
    const filePath = path.join(EXTENSION_DIR, file);
    if (!await fs.pathExists(filePath)) {
      throw new Error(`Missing required file: ${file}`);
    }
  }

  // Validate manifest.json
  const manifestPath = path.join(EXTENSION_DIR, 'manifest.json');
  const manifest = await fs.readJson(manifestPath);
  
  if (!manifest.manifest_version || manifest.manifest_version !== 3) {
    throw new Error('manifest.json must use manifest_version 3');
  }

  if (!manifest.permissions || !manifest.permissions.includes('declarativeNetRequest')) {
    throw new Error('manifest.json must include declarativeNetRequest permission');
  }

  console.log('✅ Extension structure is valid');
}

/**
 * Main execution
 */
async function main() {
  try {
    console.log('\n🚀 Starting extension packaging process...\n');

    // Validate extension
    await validateExtension();

    // Pack as ZIP
    await packExtensionAsZip();

    // Convert to CRX
    await convertToCrx();

    console.log('\n✅ Extension packaging completed successfully!\n');
    console.log('📝 Next steps:');
    console.log('   1. The extension is ready to use');
    console.log('   2. Run tests: npm test');
    console.log('   3. For BrowserStack: npm run test:browserstack\n');

  } catch (error) {
    console.error('\n❌ Error packing extension:', error.message);
    process.exit(1);
  }
}

// Run if called directly
if (require.main === module) {
  main();
}

module.exports = { packExtensionAsZip, convertToCrx, validateExtension };
