const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");
const { MongoClient } = require("mongodb");

const uri = "mongodb://127.0.0.1:27017";
const dbname = "ecommerceDB";
const collectionName = "products";

const categories = {
  tshirts: "https://www.myntra.com/men-tshirts",
  shirts: "https://www.myntra.com/men-shirts",
  jeans: "https://www.myntra.com/men-jeans",
  jackets: "https://www.myntra.com/men-jackets",
  dresses: "https://www.myntra.com/women-dresses",
  tops: "https://www.myntra.com/women-tops",
  skirts: "https://www.myntra.com/women-skirts",
  handbags: "https://www.myntra.com/handbags",
  kid_tshirts: "https://www.myntra.com/boy-tshirts",
  kid_shorts: "https://www.myntra.com/boy-shorts?f=Gender%3Aboys%20girls%2Cgirls",
  kid_shoes: "https://www.myntra.com/kids-footwear?f=Categories%3ACasual%20Shoes&plaEnabled=false",
  kid_toys: "https://www.myntra.com/toys-and-games"
};

function sleep(ms) {
  return new Promise(res => setTimeout(res, ms));
}

async function scrollToEnd(page) {
  let previousHeight = 0;
  for (let i = 0; i < 12; i++) {
    const height = await page.evaluate(() => document.body.scrollHeight);
    if (height === previousHeight) break;
    previousHeight = height;
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await sleep(1000 + Math.random() * 1000);
  }
}


async function scrapeCategory(page, categoryName, url) {
  const maxNavRetries = 2;
  for (let attempt = 0; attempt <= maxNavRetries; attempt++) {
    try {
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 60000 });
      break;
    } catch (err) {
      if (attempt === maxNavRetries) throw err;
      await sleep(3000);
    }
  }

  await page.setExtraHTTPHeaders({
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"
  });

  // Scroll page to load all products
  await scrollToEnd(page);

  // Force lazy-loaded images to load
  await page.evaluate(() => {
    document.querySelectorAll('img[loading="lazy"]').forEach(img => {
      img.scrollIntoView();
    });
  });
  await sleep(2000); // Wait for images to load

  const products = await page.evaluate((categoryName) => {
    return Array.from(document.querySelectorAll(".product-base")).map(product => {
      const name = product.querySelector(".product-product")?.innerText?.trim() || "";
      const brand = product.querySelector(".product-brand")?.innerText?.trim() || "";
      const priceRaw = product.querySelector(".product-discountedPrice")?.innerText
        || product.querySelector(".product-price")?.innerText || "";
      const price = parseInt(priceRaw.replace(/\D/g, "")) || 0;
      const originalRaw = product.querySelector(".product-strike")?.innerText || "";
      const originalPrice = parseInt(originalRaw.replace(/\D/g, "")) || 0;
      const discount = product.querySelector(".product-discountPercentage")?.innerText?.trim() || "";
      const imgEl = product.querySelector("img");

      let image = "";

      if (imgEl?.src && imgEl.src.startsWith("http")) {
        image = imgEl.src;
      } else if (imgEl?.getAttribute("data-src")) {
        image = "https:" + imgEl.getAttribute("data-src");
      } else if (imgEl?.getAttribute("srcset")) {
        image = imgEl.getAttribute("srcset").split(",")[0].split(" ")[0];
        if (!image.startsWith("http")) image = "https:" + image;
      } else if (imgEl?.getAttribute("data-srcset")) {
        image = imgEl.getAttribute("data-srcset").split(",")[0].split(" ")[0];
        if (!image.startsWith("http")) image = "https:" + image;
      }

      const productUrl = product.querySelector("a")?.href || "";
      return { name, brand, price, originalPrice, discount, image, productUrl, category: categoryName };
    }).filter(p => p.name && p.brand && p.price && p.price > 0 && p.image && p.image.startsWith("http"));
  }, categoryName);

  return products;
}

async function scrapeMyntra() {
  const browser = await chromium.launch({
    headless: false,
    args: [
      '--disable-blink-features=AutomationControlled',
      '--disable-http2',
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-dev-shm-usage'
    ]
  });

  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    viewport: { width: 1366, height: 768 },
    locale: 'en-US',
    javaScriptEnabled: true
  });

  await context.setExtraHTTPHeaders({
    'accept-language': 'en-US,en;q=0.9'
  });

  const client = new MongoClient(uri);
  try {

    await client.connect();
    const db = client.db(dbname);
    const collection = db.collection(collectionName);
    await collection.deleteMany({});

    let allProducts = [];

    for (const [categoryName, url] of Object.entries(categories)) {
      let page;
      try {
        page = await context.newPage();
        console.log(`📌 Scraping category: ${categoryName} - ${url}`);
        const products = await scrapeCategory(page, categoryName, url);
        console.log(`✅ ${products.length} scraped from ${categoryName}`);

        for (const p of products) {
          // Use productUrl + name as unique key to avoid overwrites
          const filter = { productKey: `${p.productUrl}|${p.name}` };
          const update = { $set: { ...p, productKey: `${p.productUrl}|${p.name}` } };
          await collection.updateOne(filter, update, { upsert: true });
        }

        allProducts = allProducts.concat(products);
        await sleep(2000 + Math.random() * 3000);
      } catch (err) {
        console.error(`❌ Failed scraping ${categoryName}:`, err.message || err);
      } finally {
        if (page && !page.isClosed()) {
          try { await page.close(); } catch (_) {}
        }
      }
    }

    const filePath = path.join(__dirname, "../data/products.json");
    fs.writeFileSync(filePath, JSON.stringify(allProducts, null, 2));
    console.log(`📂 Saved combined data at ${filePath}`);

  } catch (err) {
    console.error("Unexpected error:", err);
  } finally {
    try { await client.close(); } catch (_) {}
    try { await browser.close(); } catch (_) {}
  }
}

scrapeMyntra().catch(err => console.error("Scraper crashed:", err));
