const admin = require('firebase-admin');
const serviceAccount = require("/path/to/firebase/admin/key.json"); // REPLACE with admin key path before each run
const stocks = require('./stocksData');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function seedStocks() {
  const existingSnap = await db.collection('stocks').get();
  const existingTickers = new Set(existingSnap.docs.map((doc) => doc.id));

  const newStocks = stocks.filter((s) => !existingTickers.has(s.ticker));

  if (newStocks.length === 0) {
    console.log('No new stocks to seed — all tickers already exist.');
    return;
  }

  const batch = db.batch();

  for (const stock of newStocks) {
    const ref = db.collection('stocks').doc(stock.ticker);
    batch.set(ref, {
      ...stock,
      lastUpdated: admin.firestore.FieldValue.serverTimestamp(),
    });
  }

  await batch.commit();
  console.log(`✓ Seeded ${newStocks.length} new stock(s): ${newStocks.map((s) => s.ticker).join(', ')}`);

  if (existingTickers.size > 0) {
    console.log(`  Skipped ${existingTickers.size} existing ticker(s).`);
  }
}

seedStocks().catch((err) => {
  console.error('Seeding failed:', err);
  process.exit(1);
});
