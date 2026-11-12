const puppeteer = require('puppeteer');
const path = require('path');

(async () => {
  try {
    console.log('Launching browser...');
    const browser = await puppeteer.launch({ headless: 'new' });
    const page = await browser.newPage();
    
    const filePath = `file://${path.join(__dirname, 'cv_template.html').replace(/\\/g, '/')}`;
    console.log(`Navigating to ${filePath}`);
    
    // Wait until network is idle to ensure web fonts (Google Fonts) are loaded
    await page.goto(filePath, { waitUntil: 'networkidle0' });
    
    console.log('Generating PDF...');
    await page.pdf({
      path: 'CV.pdf',
      format: 'A4',
      printBackground: true,
      margin: {
        top: '0px',
        right: '0px',
        bottom: '0px',
        left: '0px'
      }
    });

    await browser.close();
    console.log('CV.pdf successfully generated!');
  } catch (err) {
    console.error('Error generating PDF:', err);
    process.exit(1);
  }
})();
