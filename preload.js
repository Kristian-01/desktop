console.log('🚀 Preload script started (IPC Bridge Mode)...');

const { contextBridge, ipcRenderer } = require('electron');

// Store listener callbacks
let ordersCallback = null;
let categoriesCallback = null;
let productsCallback = null;
let usersCallback = null;
let announcementsCallback = null;
let prescriptionsCallback = null;

// Listen for real-time updates from main process
ipcRenderer.on('firebase:ordersUpdated', (event, orders) => {
  console.log('📦 Received orders update:', orders.length, 'orders');
  if (ordersCallback) {
    ordersCallback(orders);
  }
});

ipcRenderer.on('firebase:categoriesUpdated', (event, categories) => {
  console.log('📦 Received categories update:', categories.length, 'categories');
  if (categoriesCallback) {
    categoriesCallback(categories);
  }
});

ipcRenderer.on('firebase:productsUpdated', (event, products) => {
  console.log('📦 Received products update:', products.length, 'products');
  if (productsCallback) {
    productsCallback(products);
  }
});

ipcRenderer.on('firebase:usersUpdated', (event, users) => {
  console.log('📦 Received users update:', users.length, 'users');
  if (usersCallback) {
    usersCallback(users);
  }
});

ipcRenderer.on('firebase:announcementsUpdated', (event, announcements) => {
  console.log('📦 Received announcements update:', announcements.length, 'announcements');
  if (announcementsCallback) {
    announcementsCallback(announcements);
  }
});

ipcRenderer.on('firebase:prescriptionsUpdated', (event, prescriptions) => {
  console.log('📦 Received prescriptions update:', prescriptions.length, 'prescriptions');
  if (prescriptionsCallback) {
    prescriptionsCallback(prescriptions);
  }
});

// Expose Firebase API via IPC
contextBridge.exposeInMainWorld('firebaseAPI', {
  /**
   * Get all orders (one-time fetch)
   */
  getOrders: async () => {
    console.log('📞 Calling firebase:getOrders...');
    try {
      const orders = await ipcRenderer.invoke('firebase:getOrders');
      console.log('✅ Got orders:', orders.length);
      return orders;
    } catch (error) {
      console.error('❌ Error getting orders:', error);
      throw error;
    }
  },

  /**
   * Real-time listener for orders
   */
  listenToOrders: (callback) => {
    console.log('📞 Setting up real-time listener...');
    ordersCallback = callback;
    
    // Request main process to start listening
    ipcRenderer.invoke('firebase:listenToOrders')
      .then(() => {
        console.log('✅ Real-time listener setup complete');
      })
      .catch((error) => {
        console.error('❌ Error setting up listener:', error);
      });
    
    // Return listener ID (for compatibility)
    return `orders_${Date.now()}`;
  },

  /**
   * Update order status
   */
  updateOrderStatus: async (orderId, newStatus) => {
    console.log(`📞 Updating order ${orderId} to ${newStatus}...`);
    try {
      const result = await ipcRenderer.invoke('firebase:updateOrderStatus', orderId, newStatus);
      console.log('✅ Order updated:', result);
      return result;
    } catch (error) {
      console.error('❌ Error updating order:', error);
      throw error;
    }
  },

  /**
   * Unsubscribe listener (placeholder for compatibility)
   */
  unsubscribeListener: (listenerId) => {
    console.log('Unsubscribe called:', listenerId);
    ordersCallback = null;
    return true;
  },

  // ========== CATEGORIES API ==========
  /**
   * Get all categories (one-time fetch)
   */
  getCategories: async () => {
    console.log('📞 Calling firebase:getCategories...');
    try {
      const categories = await ipcRenderer.invoke('firebase:getCategories');
      console.log('✅ Got categories:', categories.length);
      return categories;
    } catch (error) {
      console.error('❌ Error getting categories:', error);
      throw error;
    }
  },

  /**
   * Real-time listener for categories
   */
  listenToCategories: (callback) => {
    console.log('📞 Setting up categories real-time listener...');
    categoriesCallback = callback;
    
    // Request main process to start listening
    ipcRenderer.invoke('firebase:listenToCategories')
      .then(() => {
        console.log('✅ Categories real-time listener setup complete');
      })
      .catch((error) => {
        console.error('❌ Error setting up categories listener:', error);
      });
    
    // Return listener ID (for compatibility)
    return `categories_${Date.now()}`;
  },

  /**
   * Add new category
   */
  addCategory: async (categoryData) => {
    console.log('📞 Adding category:', categoryData);
    try {
      const result = await ipcRenderer.invoke('firebase:addCategory', categoryData);
      console.log('✅ Category added:', result);
      return result;
    } catch (error) {
      console.error('❌ Error adding category:', error);
      throw error;
    }
  },

  /**
   * Update category
   */
  updateCategory: async (categoryId, categoryData) => {
    console.log(`📞 Updating category ${categoryId}:`, categoryData);
    try {
      const result = await ipcRenderer.invoke('firebase:updateCategory', categoryId, categoryData);
      console.log('✅ Category updated:', result);
      return result;
    } catch (error) {
      console.error('❌ Error updating category:', error);
      throw error;
    }
  },

  /**
   * Delete category
   */
  deleteCategory: async (categoryId) => {
    console.log(`📞 Deleting category ${categoryId}...`);
    try {
      const result = await ipcRenderer.invoke('firebase:deleteCategory', categoryId);
      console.log('✅ Category deleted:', result);
      return result;
    } catch (error) {
      console.error('❌ Error deleting category:', error);
      throw error;
    }
  },

  // ========== PRODUCTS API ==========
  /**
   * Get all products (one-time fetch)
   */
  getProducts: async () => {
    console.log('📞 Calling firebase:getProducts...');
    try {
      const products = await ipcRenderer.invoke('firebase:getProducts');
      console.log('✅ Got products:', products.length);
      return products;
    } catch (error) {
      console.error('❌ Error getting products:', error);
      throw error;
    }
  },

  /**
   * Real-time listener for products
   */
  listenToProducts: (callback) => {
    console.log('📞 Setting up products real-time listener...');
    productsCallback = callback;
    
    // Request main process to start listening
    ipcRenderer.invoke('firebase:listenToProducts')
      .then(() => {
        console.log('✅ Products real-time listener setup complete');
      })
      .catch((error) => {
        console.error('❌ Error setting up products listener:', error);
      });
    
    // Return listener ID (for compatibility)
    return `products_${Date.now()}`;
  },

  /**
   * Add new product
   */
  addProduct: async (productData) => {
    console.log('📞 Adding product:', productData);
    try {
      const result = await ipcRenderer.invoke('firebase:addProduct', productData);
      console.log('✅ Product added:', result);
      return result;
    } catch (error) {
      console.error('❌ Error adding product:', error);
      throw error;
    }
  },

  /**
   * Update product
   */
  updateProduct: async (productId, productData) => {
    console.log(`📞 Updating product ${productId}:`, productData);
    try {
      const result = await ipcRenderer.invoke('firebase:updateProduct', productId, productData);
      console.log('✅ Product updated:', result);
      return result;
    } catch (error) {
      console.error('❌ Error updating product:', error);
      throw error;
    }
  },

  /**
   * Delete product
   */
  deleteProduct: async (productId) => {
    console.log(`📞 Deleting product ${productId}...`);
    try {
      const result = await ipcRenderer.invoke('firebase:deleteProduct', productId);
      console.log('✅ Product deleted:', result);
      return result;
    } catch (error) {
      console.error('❌ Error deleting product:', error);
      throw error;
    }
  },

  /**
   * Get products by category
   */
  getProductsByCategory: async (categoryId) => {
    console.log(`📞 Getting products for category ${categoryId}...`);
    try {
      const products = await ipcRenderer.invoke('firebase:getProductsByCategory', categoryId);
      console.log('✅ Got products for category:', products.length);
      return products;
    } catch (error) {
      console.error('❌ Error getting products by category:', error);
      throw error;
    }
  },

  // ========== USERS API ==========
  /**
   * Get all users (one-time fetch)
   */
  getUsers: async () => {
    console.log('📞 Calling firebase:getUsers...');
    try {
      const users = await ipcRenderer.invoke('firebase:getUsers');
      console.log('✅ Got users:', users.length);
      return users;
    } catch (error) {
      console.error('❌ Error getting users:', error);
      throw error;
    }
  },

  /**
   * Real-time listener for users
   */
  listenToUsers: (callback) => {
    console.log('📞 Setting up users real-time listener...');
    usersCallback = callback;
    
    // Request main process to start listening
    ipcRenderer.invoke('firebase:listenToUsers')
      .then(() => {
        console.log('✅ Users real-time listener setup complete');
      })
      .catch((error) => {
        console.error('❌ Error setting up users listener:', error);
      });
    
    // Return listener ID (for compatibility)
    return `users_${Date.now()}`;
  },

  /**
   * Update user
   */
  updateUser: async (userId, userData) => {
    console.log(`📞 Updating user ${userId}:`, userData);
    try {
      const result = await ipcRenderer.invoke('firebase:updateUser', userId, userData);
      console.log('✅ User updated:', result);
      return result;
    } catch (error) {
      console.error('❌ Error updating user:', error);
      throw error;
    }
  },

  /**
   * Delete user
   */
  deleteUser: async (userId) => {
    console.log(`📞 Deleting user ${userId}...`);
    try {
      const result = await ipcRenderer.invoke('firebase:deleteUser', userId);
      console.log('✅ User deleted:', result);
      return result;
    } catch (error) {
      console.error('❌ Error deleting user:', error);
      throw error;
    }
  },

  // ========== ANNOUNCEMENTS API ==========
  /**
   * Get all announcements (one-time fetch)
   */
  getAnnouncements: async () => {
    console.log('📞 Calling firebase:getAnnouncements...');
    try {
      const announcements = await ipcRenderer.invoke('firebase:getAnnouncements');
      console.log('✅ Got announcements:', announcements.length);
      return announcements;
    } catch (error) {
      console.error('❌ Error getting announcements:', error);
      throw error;
    }
  },

  /**
   * Real-time listener for announcements
   */
  listenToAnnouncements: (callback) => {
    console.log('📞 Setting up announcements real-time listener...');
    announcementsCallback = callback;
    
    // Request main process to start listening
    ipcRenderer.invoke('firebase:listenToAnnouncements')
      .then(() => {
        console.log('✅ Announcements real-time listener setup complete');
      })
      .catch((error) => {
        console.error('❌ Error setting up announcements listener:', error);
      });
    
    // Return listener ID (for compatibility)
    return `announcements_${Date.now()}`;
  },

  /**
   * Add new announcement
   */
  addAnnouncement: async (announcementData) => {
    console.log('📞 Adding announcement:', announcementData);
    try {
      const result = await ipcRenderer.invoke('firebase:addAnnouncement', announcementData);
      console.log('✅ Announcement added:', result);
      return result;
    } catch (error) {
      console.error('❌ Error adding announcement:', error);
      throw error;
    }
  },

  /**
   * Update announcement
   */
  updateAnnouncement: async (announcementId, announcementData) => {
    console.log(`📞 Updating announcement ${announcementId}:`, announcementData);
    try {
      const result = await ipcRenderer.invoke('firebase:updateAnnouncement', announcementId, announcementData);
      console.log('✅ Announcement updated:', result);
      return result;
    } catch (error) {
      console.error('❌ Error updating announcement:', error);
      throw error;
    }
  },

  /**
   * Delete announcement
   */
  deleteAnnouncement: async (announcementId) => {
    console.log(`📞 Deleting announcement ${announcementId}...`);
    try {
      const result = await ipcRenderer.invoke('firebase:deleteAnnouncement', announcementId);
      console.log('✅ Announcement deleted:', result);
      return result;
    } catch (error) {
      console.error('❌ Error deleting announcement:', error);
      throw error;
    }
  },

  // ========== PRESCRIPTIONS API ==========
  /**
   * Get all prescriptions (one-time fetch)
   */
  getPrescriptions: async () => {
    console.log('📞 Calling firebase:getPrescriptions...');
    try {
      const prescriptions = await ipcRenderer.invoke('firebase:getPrescriptions');
      console.log('✅ Got prescriptions:', prescriptions.length);
      return prescriptions;
    } catch (error) {
      console.error('❌ Error getting prescriptions:', error);
      throw error;
    }
  },

  /**
   * Real-time listener for prescriptions
   */
  listenToPrescriptions: (callback) => {
    console.log('📞 Setting up prescriptions real-time listener...');
    prescriptionsCallback = callback;
    
    // Request main process to start listening
    ipcRenderer.invoke('firebase:listenToPrescriptions')
      .then(() => {
        console.log('✅ Prescriptions real-time listener setup complete');
      })
      .catch((error) => {
        console.error('❌ Error setting up prescriptions listener:', error);
      });
    
    // Return listener ID (for compatibility)
    return `prescriptions_${Date.now()}`;
  },

  /**
   * Update prescription status and details
   */
  updatePrescription: async (prescriptionId, prescriptionData) => {
    console.log(`📞 Updating prescription ${prescriptionId}:`, prescriptionData);
    try {
      const result = await ipcRenderer.invoke('firebase:updatePrescription', prescriptionId, prescriptionData);
      console.log('✅ Prescription updated:', result);
      return result;
    } catch (error) {
      console.error('❌ Error updating prescription:', error);
      throw error;
    }
  },

  /**
   * Delete prescription
   */
  deletePrescription: async (prescriptionId) => {
    console.log(`📞 Deleting prescription ${prescriptionId}...`);
    try {
      const result = await ipcRenderer.invoke('firebase:deletePrescription', prescriptionId);
      console.log('✅ Prescription deleted:', result);
      return result;
    } catch (error) {
      console.error('❌ Error deleting prescription:', error);
      throw error;
    }
  }
});

// Expose Firebase Authentication API
contextBridge.exposeInMainWorld('firebaseAuth', {
  /**
   * Login with email and password
   * Only admin email is allowed
   */
  login: async (email, password) => {
    console.log('📞 Calling firebase:login...');
    try {
      const result = await ipcRenderer.invoke('firebase:login', email, password);
      console.log('✅ Login successful');
      return result;
    } catch (error) {
      console.error('❌ Login error:', error);
      throw error;
    }
  },

  /**
   * Logout current user
   */
  logout: async () => {
    console.log('📞 Calling firebase:logout...');
    try {
      const result = await ipcRenderer.invoke('firebase:logout');
      console.log('✅ Logout successful');
      return result;
    } catch (error) {
      console.error('❌ Logout error:', error);
      throw error;
    }
  },

  /**
   * Get current user
   */
  getCurrentUser: async () => {
    console.log('📞 Calling firebase:getCurrentUser...');
    try {
      const user = await ipcRenderer.invoke('firebase:getCurrentUser');
      return user;
    } catch (error) {
      console.error('❌ Error getting current user:', error);
      throw error;
    }
  },

  /**
   * Check if user is authenticated
   */
  isAuthenticated: async () => {
    console.log('📞 Calling firebase:isAuthenticated...');
    try {
      const isAuth = await ipcRenderer.invoke('firebase:isAuthenticated');
      return isAuth;
    } catch (error) {
      console.error('❌ Error checking authentication:', error);
      throw error;
    }
  },

  /**
   * Get login attempts info for rate limiting
   */
  getLoginAttemptsInfo: async () => {
    try {
      const info = await ipcRenderer.invoke('firebase:getLoginAttemptsInfo');
      return info;
    } catch (error) {
      console.error('❌ Error getting login attempts info:', error);
      throw error;
    }
  }
});

// Expose Email API
contextBridge.exposeInMainWorld('emailAPI', {
  /**
   * Verify email connection
   */
  verifyConnection: async () => {
    console.log('📞 Calling email:verifyConnection...');
    try {
      const result = await ipcRenderer.invoke('email:verifyConnection');
      console.log('✅ Email connection verified');
      return result;
    } catch (error) {
      console.error('❌ Email verification error:', error);
      throw error;
    }
  },

  /**
   * Send prescription email (verified or cancelled)
   */
  sendPrescriptionEmail: async (recipientEmail, patientName, status) => {
    console.log(`📞 Sending ${status} email to ${recipientEmail}...`);
    try {
      const result = await ipcRenderer.invoke('email:sendPrescriptionEmail', recipientEmail, patientName, status);
      console.log('✅ Email sent successfully');
      return result;
    } catch (error) {
      console.error('❌ Error sending email:', error);
      throw error;
    }
  },

  /**
   * Send test email
   */
  sendTestEmail: async (recipientEmail) => {
    console.log(`📞 Sending test email to ${recipientEmail}...`);
    try {
      const result = await ipcRenderer.invoke('email:sendTestEmail', recipientEmail);
      console.log('✅ Test email sent');
      return result;
    } catch (error) {
      console.error('❌ Error sending test email:', error);
      throw error;
    }
  }
});

console.log('✅ firebaseAPI exposed successfully via IPC!');
console.log('✅ firebaseAuth exposed successfully via IPC!');
console.log('✅ emailAPI exposed successfully via IPC!');
console.log('🎉 Preload script completed!');
