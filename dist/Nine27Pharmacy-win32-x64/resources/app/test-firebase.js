// Test Firebase Connection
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

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function testConnection() {
  try {
    console.log('🔄 Testing Firebase connection...');
    
    // Try to fetch orders
    const ordersRef = collection(db, "Orders");
    const snapshot = await getDocs(ordersRef);
    
    console.log('✅ Firebase Connected!');
    console.log(`📦 Found ${snapshot.size} orders in Firestore`);
    
    if (snapshot.size > 0) {
      console.log('\n📋 Orders:');
      snapshot.forEach((doc) => {
        const data = doc.data();
        console.log(`  - Order ID: ${doc.id}`);
        console.log(`    Status: ${data.status}`);
        console.log(`    Total: ₱${data.totalAmount}`);
        console.log(`    Date: ${data.orderDate}`);
        console.log('');
      });
    } else {
      console.log('⚠️ No orders found in Firestore.');
      console.log('💡 Place an order from the mobile app first!');
    }
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Firebase connection failed:', error);
    console.error('\n🔍 Check:');
    console.error('  1. Firebase credentials in preload.js');
    console.error('  2. Internet connection');
    console.error('  3. Firestore collection name (should be "Orders")');
    process.exit(1);
  }
}

testConnection();
