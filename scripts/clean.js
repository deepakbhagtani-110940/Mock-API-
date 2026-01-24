/**
 * Clean script to remove generated files and directories
 */

const fs = require('fs-extra');
const path = require('path');

const itemsToClean = [
  'mock-extension.crx',
  'mock-extension.zip',
  'reports',
  'node_modules',
  'package-lock.json',
  '.env'
];

async function clean() {
  console.log('\n🧹 Cleaning project...\n');

  for (const item of itemsToClean) {
    const itemPath = path.resolve(__dirname, '..', item);
    
    try {
      const exists = await fs.pathExists(itemPath);
      
      if (exists) {
        await fs.remove(itemPath);
        console.log(`✅ Removed: ${item}`);
      } else {
        console.log(`⏭️  Skipped: ${item} (not found)`);
      }
    } catch (error) {
      console.error(`❌ Error removing ${item}:`, error.message);
    }
  }

  console.log('\n✅ Cleanup completed!\n');
}

// Run clean
clean();
