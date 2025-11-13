// Firebase Bridge - Main Process Side
const { initializeApp } = require('firebase/app');
const { 
  getFirestore, 
  collection, 
  getDocs, 
  query, 
  where, 
  onSnapshot,
  updateDoc,
  doc,
  serverTimestamp,
  addDoc,
  deleteDoc,
  setDoc,
  getDoc
} = require('firebase/firestore');
const { 
  getAuth, 
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} = require('firebase/auth');

// Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBbgezvDYFq-8dfpfXp4ESmaH9qupnDgKk",
  authDomain: "mobile-e4ddd.firebaseapp.com",
  projectId: "mobile-e4ddd",
  storageBucket: "mobile-e4ddd.firebasestorage.app",
  messagingSenderId: "1079921206263",
  appId: "1:1079921206263:web:186b50932faf77fec084f2"
};

console.log('🔥 Initializing Firebase in main process...');
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
console.log('✅ Firebase initialized successfully in main process');

function parseOrderDate(val){
  if(!val) return new Date(0);
  try{
    if(typeof val==='object'){
      if(typeof val.toDate==='function') return val.toDate();
      if('seconds' in val && typeof val.seconds==='number') return new Date(val.seconds*1000);
      return new Date(val);
    }
    if(typeof val==='string'){
      let s = val.trim();
      if(/^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}/.test(s)) s = s.replace(' ','T');
      s = s.replace(/(\.\d{3})\d+$/, '$1');
      const d = new Date(s);
      if(!isNaN(d)) return d;
      const n = Number(s);
      if(!isNaN(n)) return new Date(n);
      return new Date(0);
    }
    if(typeof val==='number') return new Date(val);
    const d = new Date(val);
    return isNaN(d) ? new Date(0) : d;
  }catch(_){
    return new Date(0);
  }
}

// Admin email - ONLY this email can access the desktop
const ALLOWED_ADMIN_EMAIL = 'admin@nine27pharmacy.com';

// Rate limiting - Track failed login attempts
const loginAttempts = {
  count: 0,
  lockoutUntil: null,
  maxAttempts: 5,
  lockoutDuration: 10 * 60 * 1000 // 10 minutes in milliseconds
};

// Store active listeners
const activeListeners = new Map();

// Export functions
module.exports = {
  // ========== AUTHENTICATION ==========
  /**
   * Login with email and password
   * Only allows the admin email to login
   * Rate limited to 5 attempts, then 15 min lockout
   */
  login: async (email, password) => {
    try {
      // Check if account is locked out
      const now = Date.now();
      if (loginAttempts.lockoutUntil && now < loginAttempts.lockoutUntil) {
        const remainingMinutes = Math.ceil((loginAttempts.lockoutUntil - now) / 60000);
        throw new Error(`Account locked due to too many failed attempts. Try again in ${remainingMinutes} minute(s).`);
      }

      // Reset lockout if time has passed
      if (loginAttempts.lockoutUntil && now >= loginAttempts.lockoutUntil) {
        loginAttempts.count = 0;
        loginAttempts.lockoutUntil = null;
        console.log('🔓 Lockout period expired. Attempts reset.');
      }

      // Check if email is the allowed admin email
      if (email !== ALLOWED_ADMIN_EMAIL) {
        loginAttempts.count++;
        console.log(`⚠️ Failed attempt ${loginAttempts.count}/${loginAttempts.maxAttempts}: Unauthorized email`);
        
        if (loginAttempts.count >= loginAttempts.maxAttempts) {
          loginAttempts.lockoutUntil = Date.now() + loginAttempts.lockoutDuration;
          console.log('🔒 Account locked for 10 minutes due to too many failed attempts');
          throw new Error('Too many failed attempts. Account locked for 10 minutes.');
        }
        
        throw new Error('Unauthorized: Only admin can access this system');
      }

      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      
      // Reset attempts on successful login
      loginAttempts.count = 0;
      loginAttempts.lockoutUntil = null;
      
      console.log('✅ Login successful:', userCredential.user.email);
      return {
        success: true,
        user: {
          uid: userCredential.user.uid,
          email: userCredential.user.email
        }
      };
    } catch (error) {
      // Increment failed attempts for any authentication errors (wrong email or password)
      const authErrors = [
        'auth/wrong-password',
        'auth/user-not-found',
        'auth/invalid-login-credentials',
        'auth/invalid-email',
        'auth/user-disabled'
      ];
      
      if (authErrors.includes(error.code)) {
        loginAttempts.count++;
        console.log(`⚠️ Failed attempt ${loginAttempts.count}/${loginAttempts.maxAttempts}: Invalid credentials`);
        
        if (loginAttempts.count >= loginAttempts.maxAttempts) {
          loginAttempts.lockoutUntil = Date.now() + loginAttempts.lockoutDuration;
          console.log('🔒 Account locked for 10 minutes due to too many failed attempts');
          throw new Error('Too many failed attempts. Account locked for 10 minutes.');
        }
      }
      
      console.error('❌ Login error:', error.message);
      throw error;
    }
  },

  /**
   * Logout current user
   */
  logout: async () => {
    try {
      await signOut(auth);
      console.log('✅ Logout successful');
      return { success: true, message: 'Logged out successfully' };
    } catch (error) {
      console.error('❌ Logout error:', error.message);
      throw error;
    }
  },

  /**
   * Get current user
   */
  getCurrentUser: () => {
    const user = auth.currentUser;
    if (user && user.email === ALLOWED_ADMIN_EMAIL) {
      return {
        uid: user.uid,
        email: user.email
      };
    }
    return null;
  },

  /**
   * Check if user is logged in and is the admin
   */
  isAuthenticated: () => {
    const user = auth.currentUser;
    return user !== null && user.email === ALLOWED_ADMIN_EMAIL;
  },

  /**
   * Get login attempts info for rate limiting display
   */
  getLoginAttemptsInfo: () => {
    const now = Date.now();
    const isLocked = loginAttempts.lockoutUntil && now < loginAttempts.lockoutUntil;
    const remainingMinutes = isLocked 
      ? Math.ceil((loginAttempts.lockoutUntil - now) / 60000)
      : 0;
    
    return {
      attempts: loginAttempts.count,
      maxAttempts: loginAttempts.maxAttempts,
      remainingAttempts: loginAttempts.maxAttempts - loginAttempts.count,
      isLocked,
      remainingMinutes
    };
  },

  // Get all orders
  getOrders: async () => {
    const ordersRef = collection(db, "Orders");
    const snapshot = await getDocs(ordersRef);
    const orders = [];
    snapshot.forEach((doc) => {
      orders.push({ id: doc.id, ...doc.data() });
    });
    orders.sort((a, b) => parseOrderDate(b.orderDate) - parseOrderDate(a.orderDate));
    return orders;
  },

  // Setup real-time listener
  listenToOrders: (callback) => {
    const ordersRef = collection(db, "Orders");
    const unsubscribe = onSnapshot(ordersRef, (snapshot) => {
      const orders = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        // Always use document ID, even if data has an 'id' field
        orders.push({ 
          ...data,
          id: doc.id  // Override any id field in data with document ID
        });
      });
      orders.sort((a, b) => parseOrderDate(b.orderDate) - parseOrderDate(a.orderDate));
      console.log('📦 Firebase Bridge: Processed', orders.length, 'orders');
      console.log('🔍 Sample order:', orders[0] ? { id: orders[0].id, hasId: !!orders[0].id, status: orders[0].status } : 'No orders');
      callback(orders);
    });
    return unsubscribe;
  },

  // Update order status
  updateOrderStatus: async (orderId, newStatus) => {
    try {
      const orderRef = doc(db, "Orders", orderId);
      
      // Get the order details to access items
      const orderSnap = await getDoc(orderRef);
      if (!orderSnap.exists()) {
        throw new Error('Order not found');
      }
      
      const orderData = orderSnap.data();
      const previousStatus = orderData.status;
      const stockAlreadyReduced = orderData.stockReduced || false;
      
      // Only reduce stock when changing from 'pending' to 'processing'
      // AND stock hasn't been reduced yet (to prevent double reduction)
      if (previousStatus === 'pending' && newStatus === 'processing' && !stockAlreadyReduced) {
        console.log('🔄 Order being processed - reducing product stock...');
        
        const items = orderData.items || [];
        
        // Update stock for each product in the order
        for (const item of items) {
          const productId = item.productId;
          const orderedQuantity = item.quantity || 0;
          
          if (!productId || orderedQuantity <= 0) {
            console.warn(`⚠️ Skipping invalid item:`, item);
            continue;
          }
          
          try {
            // Get current product stock
            const productRef = doc(db, "Products", productId);
            const productSnap = await getDoc(productRef);
            
            if (!productSnap.exists()) {
              console.error(`❌ Product ${productId} not found`);
              continue;
            }
            
            const productData = productSnap.data();
            const currentStock = Number(productData.stock || 0);
            const newStock = Math.max(0, currentStock - orderedQuantity);
            
            // Update product stock
            await updateDoc(productRef, {
              stock: newStock,
              updatedAt: serverTimestamp()
            });
            
            console.log(`✅ Updated ${productData.title}: ${currentStock} → ${newStock} (reduced by ${orderedQuantity})`);
          } catch (error) {
            console.error(`❌ Error updating stock for product ${productId}:`, error);
            // Continue processing other items even if one fails
          }
        }
        
        console.log('✅ Stock reduction completed for all items');
        
        // Mark that stock has been reduced for this order
        await updateDoc(orderRef, {
          status: newStatus,
          stockReduced: true,
          updatedAt: serverTimestamp()
        });
      } else {
        // Just update status without reducing stock
        if (stockAlreadyReduced) {
          console.log('ℹ️ Stock already reduced for this order, skipping stock update');
        }
        
        await updateDoc(orderRef, {
          status: newStatus,
          updatedAt: serverTimestamp()
        });
      }
      
      // 🔔 Create notification for user about order status change
      try {
        const userId = orderData.userId || '';
        if (userId) {
          let title = 'Order Update';
          let body = `Your order ${orderId} status is now ${newStatus}.`;
          switch ((newStatus || '').toLowerCase()) {
            case 'pending':
              title = 'Order Placed';
              body = `Your order ${orderId} was placed and is now pending.`;
              break;
            case 'processing':
              title = 'Order Processing';
              body = `Your order ${orderId} is now being processed.`;
              break;
            case 'shipped':
              title = 'Order Shipped';
              body = `Your order ${orderId} is on the way.`;
              break;
            case 'delivered':
              title = 'Order Delivered';
              body = `Your order ${orderId} has been delivered. Thank you!`;
              break;
            case 'cancelled':
              title = 'Order Cancelled';
              body = `Your order ${orderId} has been cancelled.`;
              break;
          }
          await addDoc(collection(db, 'Notifications'), {
            title,
            body,
            senderId: 'admin',
            recipientIds: [userId],
            type: `order_${(newStatus || '').toLowerCase()}`,
            createdAt: serverTimestamp(),
            seenBy: {},
            route: '/orders-screen',
            routeId: orderId,
            isBroadcast: false
          });
          console.log('✅ Order status notification created for', userId, newStatus);
        } else {
          console.warn('⚠️ No userId on order, skipping order notification');
        }
      } catch (e) {
        console.error('❌ Error creating order status notification:', e);
      }
      
      return { success: true, message: `Order updated to ${newStatus}` };
    } catch (error) {
      console.error('❌ Error in updateOrderStatus:', error);
      throw error;
    }
  },

  // ========== CATEGORIES MANAGEMENT ==========
  // Get all categories
  getCategories: async () => {
    const categoriesRef = collection(db, "categories");
    const snapshot = await getDocs(categoriesRef);
    const categories = [];
    snapshot.forEach((doc) => {
      categories.push({ id: doc.id, ...doc.data() });
    });
    // Sort: 'Others' always last, rest alphabetically
    categories.sort((a, b) => {
      if ((a.name || '').toLowerCase() === 'others') return 1;
      if ((b.name || '').toLowerCase() === 'others') return -1;
      return (a.name || '').localeCompare(b.name || '');
    });
    return categories;
  },

  // Setup real-time listener for categories
  listenToCategories: (callback) => {
    const categoriesRef = collection(db, "categories");
    const unsubscribe = onSnapshot(categoriesRef, (snapshot) => {
      const categories = [];
      snapshot.forEach((doc) => {
        categories.push({ id: doc.id, ...doc.data() });
      });
      // Sort: 'Others' always last, rest alphabetically
      categories.sort((a, b) => {
        if ((a.name || '').toLowerCase() === 'others') return 1;
        if ((b.name || '').toLowerCase() === 'others') return -1;
        return (a.name || '').localeCompare(b.name || '');
      });
      callback(categories);
    });
    return unsubscribe;
  },

  // Add new category
  addCategory: async (categoryData) => {
    const categoriesRef = collection(db, "categories");
    const docRef = await addDoc(categoriesRef, {
      name: categoryData.name,
      image: categoryData.image || '',
      isFeatured: categoryData.isFeatured || false,
      parentId: categoryData.parentId || null,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id, message: 'Category added successfully' };
  },

  // Update category
  updateCategory: async (categoryId, categoryData) => {
    const categoryRef = doc(db, "categories", categoryId);
    await updateDoc(categoryRef, {
      ...categoryData,
      updatedAt: serverTimestamp()
    });
    return { success: true, message: 'Category updated successfully' };
  },

  // Delete category
  deleteCategory: async (categoryId) => {
    const categoryRef = doc(db, "categories", categoryId);
    await deleteDoc(categoryRef);
    return { success: true, message: 'Category deleted successfully' };
  },

  // ========== PRODUCTS MANAGEMENT ==========
  // Get all products
  getProducts: async () => {
    const productsRef = collection(db, "Products");
    const snapshot = await getDocs(productsRef);
    const products = [];
    snapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    // Sort by title alphabetically
    products.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
    return products;
  },

  // Setup real-time listener for products
  listenToProducts: (callback) => {
    const productsRef = collection(db, "Products");
    const unsubscribe = onSnapshot(productsRef, (snapshot) => {
      const products = [];
      snapshot.forEach((doc) => {
        products.push({ id: doc.id, ...doc.data() });
      });
      // Sort by title alphabetically
      products.sort((a, b) => (a.title || '').localeCompare(b.title || ''));
      callback(products);
    });
    return unsubscribe;
  },

  // Add new product
  addProduct: async (productData) => {
    const productsRef = collection(db, "Products");
    
    // Prepare data with defaults, filtering out undefined values
    const newProduct = {
      title: productData.title,
      categoryId: productData.categoryId || '',
      stock: productData.stock || 0,
      price: productData.price || 0,
      thumbnail: productData.thumbnail || '',
      productType: productData.productType || 'single',
      sku: productData.sku || '',
      description: productData.description || '',
      isFeatured: productData.isFeatured || false,
      salePrice: productData.salePrice || null,
      images: productData.images || [],
      createdAt: serverTimestamp()
    };
    
    // Only add date if provided
    if (productData.date) {
      newProduct.date = productData.date;
    }
    
    const docRef = await addDoc(productsRef, newProduct);
    return { success: true, id: docRef.id, message: 'Product added successfully' };
  },

  // Update product
  updateProduct: async (productId, productData) => {
    console.log('🔄 Updating product:', productId);
    console.log('📝 Product data:', productData);
    
    const productRef = doc(db, "Products", productId);
    
    // Filter out undefined values to avoid Firebase errors
    const cleanData = Object.fromEntries(
      Object.entries(productData).filter(([_, value]) => value !== undefined)
    );
    
    console.log('📤 Sending to Firebase:', cleanData);
    
    await updateDoc(productRef, {
      ...cleanData,
      updatedAt: serverTimestamp()
    });
    
    console.log('✅ Product updated in Firebase');
    return { success: true, message: 'Product updated successfully' };
  },

  // Delete product
  deleteProduct: async (productId) => {
    const productRef = doc(db, "Products", productId);
    await deleteDoc(productRef);
    return { success: true, message: 'Product deleted successfully' };
  },

  // Get products by category
  getProductsByCategory: async (categoryId) => {
    const productsRef = collection(db, "Products");
    const q = query(productsRef, where("categoryId", "==", categoryId));
    const snapshot = await getDocs(q);
    const products = [];
    snapshot.forEach((doc) => {
      products.push({ id: doc.id, ...doc.data() });
    });
    return products;
  },

  // ========== USERS MANAGEMENT ==========
  // Get all users
  getUsers: async () => {
    const usersRef = collection(db, "Users");
    const snapshot = await getDocs(usersRef);
    const users = [];
    snapshot.forEach((doc) => {
      users.push({ id: doc.id, ...doc.data() });
    });
    // Sort by creation date (newest first)
    users.sort((a, b) => {
      const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(0);
      const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(0);
      return dateB - dateA;
    });
    return users;
  },

  // Setup real-time listener for users
  listenToUsers: (callback) => {
    const usersRef = collection(db, "Users");
    const unsubscribe = onSnapshot(usersRef, (snapshot) => {
      const users = [];
      snapshot.forEach((doc) => {
        users.push({ id: doc.id, ...doc.data() });
      });
      // Sort by creation date (newest first)
      users.sort((a, b) => {
        const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(0);
        const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(0);
        return dateB - dateA;
      });
      callback(users);
    });
    return unsubscribe;
  },

  // Update user
  updateUser: async (userId, userData) => {
    const userRef = doc(db, "Users", userId);
    await updateDoc(userRef, {
      ...userData,
      updatedAt: serverTimestamp()
    });
    return { success: true, message: 'User updated successfully' };
  },

  // Delete user
  deleteUser: async (userId) => {
    const userRef = doc(db, "Users", userId);
    await deleteDoc(userRef);
    return { success: true, message: 'User deleted successfully' };
  },

  // ========== ANNOUNCEMENTS MANAGEMENT ==========
  // Get all announcements
  getAnnouncements: async () => {
    const announcementsRef = collection(db, "Announcements");
    const snapshot = await getDocs(announcementsRef);
    const announcements = [];
    snapshot.forEach((doc) => {
      announcements.push({ id: doc.id, ...doc.data() });
    });
    // Sort by creation date (newest first)
    announcements.sort((a, b) => {
      const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(0);
      const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(0);
      return dateB - dateA;
    });
    return announcements;
  },

  // Setup real-time listener for announcements
  listenToAnnouncements: (callback) => {
    const announcementsRef = collection(db, "Announcements");
    const unsubscribe = onSnapshot(announcementsRef, (snapshot) => {
      const announcements = [];
      snapshot.forEach((doc) => {
        announcements.push({ id: doc.id, ...doc.data() });
      });
      // Sort by creation date (newest first)
      announcements.sort((a, b) => {
        const dateA = a.createdAt?.toDate ? a.createdAt.toDate() : new Date(0);
        const dateB = b.createdAt?.toDate ? b.createdAt.toDate() : new Date(0);
        return dateB - dateA;
      });
      callback(announcements);
    });
    return unsubscribe;
  },

  // Add new announcement
  addAnnouncement: async (announcementData) => {
    const announcementsRef = collection(db, "Announcements");
    const docRef = await addDoc(announcementsRef, {
      title: announcementData.title,
      msg: announcementData.msg,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id, message: 'Announcement added successfully' };
  },

  // Update announcement
  updateAnnouncement: async (announcementId, announcementData) => {
    const announcementRef = doc(db, "Announcements", announcementId);
    await updateDoc(announcementRef, {
      title: announcementData.title,
      msg: announcementData.msg,
      updatedAt: serverTimestamp()
    });
    return { success: true, message: 'Announcement updated successfully' };
  },

  // Delete announcement
  deleteAnnouncement: async (announcementId) => {
    const announcementRef = doc(db, "Announcements", announcementId);
    await deleteDoc(announcementRef);
    return { success: true, message: 'Announcement deleted successfully' };
  },

  // ========== PRESCRIPTIONS MANAGEMENT ==========
  // Get all prescriptions
  getPrescriptions: async () => {
    const prescriptionsRef = collection(db, "Prescriptions");
    const snapshot = await getDocs(prescriptionsRef);
    const prescriptions = [];
    snapshot.forEach((doc) => {
      prescriptions.push({ id: doc.id, ...doc.data() });
    });
    // Sort by submission date (newest first)
    prescriptions.sort((a, b) => {
      const dateA = a.submittedAt?.toDate ? a.submittedAt.toDate() : new Date(0);
      const dateB = b.submittedAt?.toDate ? b.submittedAt.toDate() : new Date(0);
      return dateB - dateA;
    });
    return prescriptions;
  },

  // Setup real-time listener for prescriptions
  listenToPrescriptions: (callback) => {
    const prescriptionsRef = collection(db, "Prescriptions");
    const unsubscribe = onSnapshot(prescriptionsRef, (snapshot) => {
      const prescriptions = [];
      snapshot.forEach((doc) => {
        prescriptions.push({ id: doc.id, ...doc.data() });
      });
      // Sort by submission date (newest first)
      prescriptions.sort((a, b) => {
        const dateA = a.submittedAt?.toDate ? a.submittedAt.toDate() : new Date(0);
        const dateB = b.submittedAt?.toDate ? b.submittedAt.toDate() : new Date(0);
        return dateB - dateA;
      });
      callback(prescriptions);
    });
    return unsubscribe;
  },

  // Update prescription
  updatePrescription: async (prescriptionId, prescriptionData) => {
    const prescriptionRef = doc(db, "Prescriptions", prescriptionId);
    let notificationSent = false;
    let notificationError = null;
    
    // If verifying or declining prescription, send notification
    if (prescriptionData.status === 'verified' || prescriptionData.status === 'declined') {
      const isVerified = prescriptionData.status === 'verified';
      console.log(`🔔 Prescription being ${isVerified ? 'verified' : 'declined'}, preparing notification...`);
      
      // Get prescription data first to check source and userId
      const prescriptionSnap = await getDoc(prescriptionRef);
      if (prescriptionSnap.exists()) {
        const prescription = prescriptionSnap.data();
        const source = prescription.source || 'mobile'; // Default to mobile if not set
        const userId = prescription.userId || prescription.email; // Fallback to email if no userId
        const patientName = prescription.patientName || 'Patient';
        
        console.log(`📋 Prescription details:`);
        console.log(`   - Patient: ${patientName}`);
        console.log(`   - User ID: ${userId}`);
        console.log(`   - Source: ${source}`);
        
        // Skip notification if no user identifier
        if (!userId) {
          console.warn('⚠️ No userId or email found, skipping notification');
          notificationError = 'No user identifier found';
          await updateDoc(prescriptionRef, prescriptionData);
          return { 
            success: true, 
            message: 'Prescription updated successfully',
            notificationSent: false,
            notificationError: notificationError
          };
        }
        
        // For website prescriptions without real userId, attempt to map email -> existing app user
        if (source === 'website' && !prescription.userId) {
          try {
            const email = prescription.email;
            let mappedUserId = null;
            if (email) {
              const usersSnap = await getDocs(query(collection(db, 'Users'), where('email', '==', email)));
              if (!usersSnap.empty) {
                mappedUserId = usersSnap.docs[0].id;
                console.log('🔗 Mapped website prescription email to userId:', mappedUserId);
              }
            }
            if (mappedUserId) {
              prescription.userId = mappedUserId; // use mapped user for recipient
            } else {
              console.log('ℹ️ Website prescription without matching userId - push notification skipped');
              notificationError = 'Website user - no linked mobile account';
              await updateDoc(prescriptionRef, prescriptionData);
              return { 
                success: true, 
                message: 'Prescription updated successfully',
                notificationSent: false,
                notificationError: notificationError
              };
            }
          } catch (mapErr) {
            console.warn('⚠️ Error mapping website email to user:', mapErr);
            notificationError = 'User lookup failed';
            await updateDoc(prescriptionRef, prescriptionData);
            return { 
              success: true, 
              message: 'Prescription updated successfully',
              notificationSent: false,
              notificationError: notificationError
            };
          }
        }
        
        // Create notification message based on status and source
        let notificationTitle = isVerified ? '✅ Prescription Verified' : '❌ Prescription Declined';
        let notificationBody = '';
        let notificationType = isVerified ? 'prescription_verified' : 'prescription_declined';
        
        if (isVerified) {
          if (source === 'website') {
            notificationBody = `Your prescription for ${patientName} has been verified and is available. To place an order, please download our mobile app from Google Play Store.`;
            console.log('📱 Notification for WEBSITE user');
          } else {
            notificationBody = `Your prescription for ${patientName} has been verified and the products are now available. You can now proceed with your order.`;
            console.log('📱 Notification for MOBILE user');
          }
        } else {
          // Declined notification
          const reason = prescriptionData.notes || 'unclear prescription image';
          notificationBody = `Your prescription for ${patientName} was declined. Reason: ${reason}. Please submit a new prescription with clear details or contact us for assistance.`;
          console.log('📱 Decline notification');
        }
        
        // Create notification in Firestore
        try {
          // Build notification data without undefined values
          const notificationData = {
            title: notificationTitle,
            body: notificationBody,
            senderId: 'admin',
            recipientIds: [prescription.userId || userId],
            type: notificationType,
            createdAt: serverTimestamp(),
            seenBy: {},
            route: '/notification',
            routeId: prescriptionId || '',
            isBroadcast: false
          };
          
          // Remove any undefined fields (safety check)
          Object.keys(notificationData).forEach(key => {
            if (notificationData[key] === undefined) {
              delete notificationData[key];
            }
          });
          
          console.log('📤 Sending notification data:', JSON.stringify(notificationData, null, 2));
          
          const notifRef = await addDoc(collection(db, "Notifications"), notificationData);
          notificationSent = true;
          console.log('✅ Notification created successfully!');
          console.log(`📬 Notification ID: ${notifRef.id}`);
          console.log(`📧 Message: "${notificationBody}"`);
        } catch (notifError) {
          notificationError = notifError.message;
          console.error('❌ Error creating notification:', notifError);
          console.error('❌ Error details:', notifError.code, notifError.message);
          // Don't throw error, just log it - prescription update should still succeed
        }
      } else {
        console.warn('⚠️ Prescription document not found');
      }
    }
    
    await updateDoc(prescriptionRef, prescriptionData);
    
    return { 
      success: true, 
      message: 'Prescription updated successfully',
      notificationSent: notificationSent,
      notificationError: notificationError
    };
  },

  // Delete prescription
  deletePrescription: async (prescriptionId) => {
    const prescriptionRef = doc(db, "Prescriptions", prescriptionId);
    await deleteDoc(prescriptionRef);
    return { success: true, message: 'Prescription deleted successfully' };
  }
};
