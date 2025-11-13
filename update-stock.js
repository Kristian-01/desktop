// Script to update all products stock to 100
const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  getDocs,
  writeBatch,
  doc
} = require('firebase/firestore');

// Firebase config (same as firebase-bridge.js)
const firebaseConfig = {
  apiKey: "AIzaSyBbgezvDYFq-8dfpfXp4ESmaH9qupnDgKk",
  authDomain: "mobile-e4ddd.firebaseapp.com",
  projectId: "mobile-e4ddd",
  storageBucket: "mobile-e4ddd.firebasestorage.app",
  messagingSenderId: "1079921206263",
  appId: "1:1079921206263:web:186b50932faf77fec084f2"
};

console.log('🔥 Initializing Firebase...');
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
console.log('✅ Firebase initialized successfully\n');

async function updateAllProductsStock() {
  try {
    console.log('📦 Fetching all products from Firestore...');
    const productsRef = collection(db, "Products");
    const snapshot = await getDocs(productsRef);
    
    const totalProducts = snapshot.size;
    console.log(`📊 Found ${totalProducts} products\n`);
    
    if (totalProducts === 0) {
      console.log('⚠️ No products found in database');
      return;
    }
    
    console.log('🔄 Starting batch update...');
    
    // Firestore batches can handle max 500 operations
    let batch = writeBatch(db);
    let batchCount = 0;
    let updatedCount = 0;
    let batchNumber = 1;
    
    for (const docSnapshot of snapshot.docs) {
      const productRef = doc(db, "Products", docSnapshot.id);
      batch.update(productRef, { stock: 100 });
      
      batchCount++;
      updatedCount++;
      
      // Commit batch every 500 operations
      if (batchCount >= 500) {
        await batch.commit();
        console.log(`  ✓ Batch ${batchNumber} committed (${updatedCount}/${totalProducts} products updated)`);
        batch = writeBatch(db);
        batchCount = 0;
        batchNumber++;
      }
    }
    
    // Commit remaining operations
    if (batchCount > 0) {
      await batch.commit();
      console.log(`  ✓ Batch ${batchNumber} committed (${updatedCount}/${totalProducts} products updated)`);
    }
    
    console.log('\n' + '='.repeat(60));
    console.log('🎉 SUCCESS!');
    console.log(`✅ Updated ${updatedCount} products`);
    console.log('📦 All products now have stock = 100');
    console.log('='.repeat(60));
    
  } catch (error) {
    console.error('\n❌ Error updating products:', error.message);
    console.error(error);
  } finally {
    // Exit process
    process.exit();
  }
}

// Run the update
console.log('=' .repeat(60));
console.log('🔧 STOCK UPDATE SCRIPT');
console.log('=' .repeat(60));
console.log('Target: All products in Products collection');
console.log('New stock value: 100');
console.log('=' .repeat(60) + '\n');

updateAllProductsStock();
