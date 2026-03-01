// scrape-table-sums.js
const { chromium } = require("playwright");

async function sumNumbersInTables(page, url) {
  await page.goto(url);
  // Wait for tables to render (important for dynamic content)
  await page.waitForSelector("table");

  // Get all table cells that contain numbers
  const numbers = await page.$$eval("table td, table th", cells =>
    cells
      .map(cell => cell.textContent.trim())
      .map(text => parseFloat(text))
      .filter(num => !isNaN(num))
  );

  return numbers.reduce((sum, num) => sum + num, 0);
}

async function main() {
  const browser = await chromium.launch();
  const context = await browser.newContext();
  const page = await context.newPage();

  const seedUrls = [
    "https://sanand0.github.io/tdsdata/js_table/?seed=67",
    "https://sanand0.github.io/tdsdata/js_table/?seed=68",
    "https://sanand0.github.io/tdsdata/js_table/?seed=69",
    "https://sanand0.github.io/tdsdata/js_table/?seed=70",
    "https://sanand0.github.io/tdsdata/js_table/?seed=71",
    "https://sanand0.github.io/tdsdata/js_table/?seed=72",
    "https://sanand0.github.io/tdsdata/js_table/?seed=73",
    "https://sanand0.github.io/tdsdata/js_table/?seed=74",
    "https://sanand0.github.io/tdsdata/js_table/?seed=75",
    "https://sanand0.github.io/tdsdata/js_table/?seed=76",
  ];

  let grandTotal = 0;

  for (const url of seedUrls) {
    console.log(`Processing: ${url}`);
    const sum = await sumNumbersInTables(page, url);
    console.log(`Sum from this page: ${sum}`);
    grandTotal += sum;
  }

  console.log(`GRAND TOTAL OF ALL TABLE NUMBERS: ${grandTotal}`);

  await browser.close();
}

main().catch(console.error);
