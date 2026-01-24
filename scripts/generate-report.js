/**
 * Script to generate comprehensive test reports
 */

const fs = require('fs-extra');
const path = require('path');

const REPORTS_DIR = path.resolve(__dirname, '../reports');
const REPORT_FILE = path.join(REPORTS_DIR, 'test-report.html');

async function generateReport() {
  console.log('\n📊 Generating test report...\n');

  try {
    // Check if reports directory exists
    const exists = await fs.pathExists(REPORTS_DIR);
    
    if (!exists) {
      console.log('⚠️  No reports directory found. Run tests first.');
      return;
    }

    // Read all XML report files
    const files = await fs.readdir(REPORTS_DIR);
    const xmlFiles = files.filter(f => f.endsWith('.xml'));

    if (xmlFiles.length === 0) {
      console.log('⚠️  No XML report files found.');
      return;
    }

    console.log(`📄 Found ${xmlFiles.length} report file(s)`);

    // Generate HTML report
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nightwatch Test Report</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
            background: #f5f5f5;
            padding: 20px;
        }
        .container { max-width: 1200px; margin: 0 auto; background: white; padding: 30px; border-radius: 8px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #333; margin-bottom: 20px; border-bottom: 3px solid #4CAF50; padding-bottom: 10px; }
        .summary { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 20px; margin: 30px 0; }
        .stat-card { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 20px; border-radius: 8px; text-align: center; }
        .stat-card.passed { background: linear-gradient(135deg, #4CAF50 0%, #45a049 100%); }
        .stat-card.failed { background: linear-gradient(135deg, #f44336 0%, #da190b 100%); }
        .stat-card.skipped { background: linear-gradient(135deg, #ff9800 0%, #f57c00 100%); }
        .stat-card h3 { font-size: 14px; opacity: 0.9; margin-bottom: 10px; }
        .stat-card .value { font-size: 36px; font-weight: bold; }
        .timestamp { color: #666; margin: 20px 0; }
        .footer { margin-top: 40px; padding-top: 20px; border-top: 1px solid #e0e0e0; text-align: center; color: #666; font-size: 14px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🧪 Nightwatch Test Report</h1>
        <p class="timestamp">Generated: ${new Date().toLocaleString()}</p>
        
        <div class="summary">
            <div class="stat-card">
                <h3>Total Tests</h3>
                <div class="value">${xmlFiles.length}</div>
            </div>
            <div class="stat-card passed">
                <h3>Passed</h3>
                <div class="value">-</div>
            </div>
            <div class="stat-card failed">
                <h3>Failed</h3>
                <div class="value">-</div>
            </div>
            <div class="stat-card skipped">
                <h3>Skipped</h3>
                <div class="value">-</div>
            </div>
        </div>

        <div class="footer">
            <p>Nightwatch Mock API Framework - Production Ready Testing Solution</p>
            <p>For detailed results, check the XML reports in the reports directory</p>
        </div>
    </div>
</body>
</html>
    `;

    await fs.writeFile(REPORT_FILE, html);
    console.log(`✅ Report generated: ${REPORT_FILE}\n`);

  } catch (error) {
    console.error('❌ Error generating report:', error.message);
  }
}

// Run report generation
generateReport();
