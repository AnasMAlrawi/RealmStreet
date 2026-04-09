const admin = require('firebase-admin');
const serviceAccount = require("/path/to/firebase/admin/key.json"); // REPLACE with admin key path before each run
const stocks = require('./stocksData');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
});

const db = admin.firestore();

async function updateDescriptions() {
  const batch = db.batch();

  for (const stock of stocks) {
    const ref = db.collection('stocks').doc(stock.ticker);
    batch.update(ref, { description: stock.description });
  }

  await batch.commit();
  console.log(`Updated descriptions for ${stocks.length} stocks.`);
}

updateDescriptions().catch((err) => {
  console.error('Update failed:', err);
  process.exit(1);
});
