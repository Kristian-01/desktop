// Script to verify products stock
const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  getDocs,
  query,
  limit
} = require('firebase/firestore');

// Firebase config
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

async function verifyStock() {
  try {
    console.log('🔍 Verifying stock levels...\n');
    
    const productsRef = collection(db, "Products");
    const q = query(productsRef, limit(10));
    const snapshot = await getDocs(q);
    
    console.log('Sample of 10 products:');
    console.log('=' .repeat(60));
    
    snapshot.forEach((doc) => {
      const data = doc.data();
      console.log(`📦 ${data.title}`);
      console.log(`   Stock: ${data.stock}`);
      console.log(`   Category: ${data.category || data.categoryId}`);
      console.log('-'.repeat(60));
    });
    
    // Get total count
    const allSnapshot = await getDocs(productsRef);
    const stockCounts = {};
    
    allSnapshot.forEach((doc) => {
      const stock = doc.data().stock;
      stockCounts[stock] = (stockCounts[stock] || 0) + 1;
    });
    
    console.log('\n📊 Stock Distribution:');
    console.log('=' .repeat(60));
    Object.entries(stockCounts).forEach(([stock, count]) => {
      console.log(`Stock ${stock}: ${count} products`);
    });
    console.log('=' .repeat(60));
    console.log(`\n✅ Total products: ${allSnapshot.size}`);
    
  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    process.exit();
  }
}

verifyStock();
