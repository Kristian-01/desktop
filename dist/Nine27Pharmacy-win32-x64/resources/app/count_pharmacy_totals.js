// Count pharmacy-only products and categories in Firestore
const { initializeApp } = require('firebase/app');
const { getFirestore, collection, getDocs } = require('firebase/firestore');

const firebaseConfig = {
  apiKey: "AIzaSyBbgezvDYFq-8dfpfXp4ESmaH9qupnDgKk",
  authDomain: "mobile-e4ddd.firebaseapp.com",
  projectId: "mobile-e4ddd",
  storageBucket: "mobile-e4ddd.firebasestorage.app",
  messagingSenderId: "1079921206263",
  appId: "1:1079921206263:web:186b50932faf77fec084f2"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const allowedCategoryPatterns = [
  'multivitamins','vitamins','medicines','medicine','topical_oral','topical','oral','cough_cold','cough','cold',
  'medical_supplies','personal_care','baby_products','female_care','feminine_care',
  // also match human-readable names
  'baby products','female care','feminine care','medical supplies','personal care'
];
const bannedCategoryPatterns = ['food','beverage','snack','household','others','other'];

function isPharmacyCategory(value){
  const s = (value || '').toString().toLowerCase();
  if (!s) return false;
  if (bannedCategoryPatterns.some(b => s.includes(b))) return false;
  return allowedCategoryPatterns.some(a => s.includes(a));
}

async function run(){
  console.log('🔎 Counting pharmacy-only products & categories from Firestore...');

  // Fetch categories
  const catSnap = await getDocs(collection(db, 'categories'));
  const allCategories = catSnap.docs.map(d => ({ id: d.id, ...(d.data()||{}) }));

  // Filter categories to pharmacy only
  const pharmacyCategories = allCategories.filter(c => {
    const name = (c.name || c.id || '').toString().toLowerCase();
    const id = (c.id || '').toString().toLowerCase();
    return isPharmacyCategory(name) || isPharmacyCategory(id);
  });

  // Unique categories by name (like mobile), case-insensitive
  const uniqueCatByName = [];
  const seenNames = new Set();
  for (const c of pharmacyCategories){
    const key = (c.name || c.id || '').toString().toLowerCase();
    if (!seenNames.has(key)){
      seenNames.add(key);
      uniqueCatByName.push(c);
    }
  }

  // Fetch products
  const prodSnap = await getDocs(collection(db, 'Products'));
  const allProducts = prodSnap.docs.map(d => ({ id: d.id, ...(d.data()||{}) }));

  // Filter products by categoryId/category
  const pharmacyProducts = allProducts.filter(p => {
    const cat = (p.categoryId || p.category || '').toString().toLowerCase();
    return isPharmacyCategory(cat);
  });

  // Per-category counts (by categoryId)
  const perCatCounts = new Map();
  for (const p of pharmacyProducts){
    const catId = (p.categoryId || p.category || '').toString();
    perCatCounts.set(catId, (perCatCounts.get(catId)||0)+1);
  }

  // Output summary
  console.log('');
  console.log('===== PHARMACY FILTER TOTALS =====');
  console.log(`Pharmacy Categories (unique by name): ${uniqueCatByName.length}`);
  console.log(`Pharmacy Products: ${pharmacyProducts.length}`);

  // Top categories by product count
  const sortedCats = Array.from(perCatCounts.entries()).sort((a,b)=>b[1]-a[1]).slice(0,20);
  if (sortedCats.length){
    console.log('\nTop categories by product count:');
    for (const [cid, count] of sortedCats){
      console.log(` - ${cid}: ${count}`);
    }
  }

  console.log('\nNotes:');
  console.log(' - Category uniqueness follows mobile app logic (unique by name).');
  console.log(' - Products filtered using same allowlist/banned patterns used in Website & Mobile.');

  // Raw totals for debugging
  console.log('\n[Debug] Raw Categories:', allCategories.length, '| Filtered:', pharmacyCategories.length);
  console.log('[Debug] Raw Products:', allProducts.length, '| Filtered:', pharmacyProducts.length);
}

run().catch(e=>{
  console.error('❌ Error counting:', e);
  process.exit(1);
});
