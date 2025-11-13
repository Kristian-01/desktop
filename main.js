const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const firebaseBridge = require('./firebase-bridge');
const emailService = require('./email-service');

const DEFAULT_WIDTH = 1280;
const DEFAULT_HEIGHT = 800;

let mainWindow = null;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: DEFAULT_WIDTH,
    height: DEFAULT_HEIGHT,
    minWidth: 1000,
    minHeight: 650,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      cache: false,
      devTools: true
    }
  });

  // Load login page first
  loadLoginPage();

  // Optional: Para sa development lang
  // mainWindow.webContents.openDevTools();

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

function loadLoginPage() {
  if (mainWindow) {
    mainWindow.loadFile('login.html');
  }
}

function loadDashboard() {
  if (mainWindow) {
    mainWindow.loadFile('index.html');
  }
}

app.whenReady().then(() => {
  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// ===== FIREBASE IPC HANDLERS =====

// Get all orders
ipcMain.handle('firebase:getOrders', async () => {
  try {
    return await firebaseBridge.getOrders();
  } catch (error) {
    console.error('Error getting orders:', error);
    throw error;
  }
});

// Update order status
ipcMain.handle('firebase:updateOrderStatus', async (event, orderId, newStatus) => {
  try {
    return await firebaseBridge.updateOrderStatus(orderId, newStatus);
  } catch (error) {
    console.error('Error updating order:', error);
    throw error;
  }
});

// Setup real-time listener
let orderListener = null;
ipcMain.handle('firebase:listenToOrders', (event) => {
  console.log('📡 IPC: Setting up real-time listener for orders...');
  
  // Unsubscribe previous listener if exists
  if (orderListener) {
    console.log('🔄 IPC: Unsubscribing previous listener...');
    orderListener();
  }
  
  // Setup new listener
  orderListener = firebaseBridge.listenToOrders((orders) => {
    console.log('📦 IPC: Received orders from Firestore:', orders.length);
    console.log('🔍 IPC: First order sample:', orders[0] ? {
      id: orders[0].id,
      status: orders[0].status,
      hasId: !!orders[0].id
    } : 'No orders');
    
    // Send orders to renderer
    event.sender.send('firebase:ordersUpdated', orders);
    console.log('✅ IPC: Sent orders to renderer');
  });
  
  console.log('✅ IPC: Listener setup complete');
  return { success: true };
});

// ===== CATEGORIES IPC HANDLERS =====

// Get all categories
ipcMain.handle('firebase:getCategories', async () => {
  try {
    return await firebaseBridge.getCategories();
  } catch (error) {
    console.error('Error getting categories:', error);
    throw error;
  }
});

// Add category
ipcMain.handle('firebase:addCategory', async (event, categoryData) => {
  try {
    return await firebaseBridge.addCategory(categoryData);
  } catch (error) {
    console.error('Error adding category:', error);
    throw error;
  }
});

// Update category
ipcMain.handle('firebase:updateCategory', async (event, categoryId, categoryData) => {
  try {
    return await firebaseBridge.updateCategory(categoryId, categoryData);
  } catch (error) {
    console.error('Error updating category:', error);
    throw error;
  }
});

// Delete category
ipcMain.handle('firebase:deleteCategory', async (event, categoryId) => {
  try {
    return await firebaseBridge.deleteCategory(categoryId);
  } catch (error) {
    console.error('Error deleting category:', error);
    throw error;
  }
});

// Setup real-time listener for categories
let categoryListener = null;
ipcMain.handle('firebase:listenToCategories', (event) => {
  // Unsubscribe previous listener if exists
  if (categoryListener) {
    categoryListener();
  }
  
  // Setup new listener
  categoryListener = firebaseBridge.listenToCategories((categories) => {
    // Send categories to renderer
    event.sender.send('firebase:categoriesUpdated', categories);
  });
  
  return { success: true };
});

// ===== PRODUCTS IPC HANDLERS =====

// Get all products
ipcMain.handle('firebase:getProducts', async () => {
  try {
    return await firebaseBridge.getProducts();
  } catch (error) {
    console.error('Error getting products:', error);
    throw error;
  }
});

// Add product
ipcMain.handle('firebase:addProduct', async (event, productData) => {
  try {
    return await firebaseBridge.addProduct(productData);
  } catch (error) {
    console.error('Error adding product:', error);
    throw error;
  }
});

// Update product
ipcMain.handle('firebase:updateProduct', async (event, productId, productData) => {
  try {
    return await firebaseBridge.updateProduct(productId, productData);
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
});

// Delete product
ipcMain.handle('firebase:deleteProduct', async (event, productId) => {
  try {
    return await firebaseBridge.deleteProduct(productId);
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
});

// Get products by category
ipcMain.handle('firebase:getProductsByCategory', async (event, categoryId) => {
  try {
    return await firebaseBridge.getProductsByCategory(categoryId);
  } catch (error) {
    console.error('Error getting products by category:', error);
    throw error;
  }
});

// Setup real-time listener for products
let productListener = null;
ipcMain.handle('firebase:listenToProducts', (event) => {
  console.log('📡 IPC: Setting up real-time listener for products...');
  
  // Unsubscribe previous listener if exists
  if (productListener) {
    console.log('🔄 IPC: Unsubscribing previous listener...');
    productListener();
  }
  
  // Setup new listener
  productListener = firebaseBridge.listenToProducts((products) => {
    console.log('📦 IPC: Received products from Firestore:', products.length);
    
    // Send products to renderer
    event.sender.send('firebase:productsUpdated', products);
    console.log('✅ IPC: Sent products to renderer');
  });
  
  console.log('✅ IPC: Listener setup complete');
  return { success: true };
});

// ===== USERS IPC HANDLERS =====

// Get all users
ipcMain.handle('firebase:getUsers', async () => {
  try {
    return await firebaseBridge.getUsers();
  } catch (error) {
    console.error('Error getting users:', error);
    throw error;
  }
});

// Update user
ipcMain.handle('firebase:updateUser', async (event, userId, userData) => {
  try {
    return await firebaseBridge.updateUser(userId, userData);
  } catch (error) {
    console.error('Error updating user:', error);
    throw error;
  }
});

// Delete user
ipcMain.handle('firebase:deleteUser', async (event, userId) => {
  try {
    return await firebaseBridge.deleteUser(userId);
  } catch (error) {
    console.error('Error deleting user:', error);
    throw error;
  }
});

// Setup real-time listener for users
let userListener = null;
ipcMain.handle('firebase:listenToUsers', (event) => {
  console.log('📡 IPC: Setting up real-time listener for users...');
  
  // Unsubscribe previous listener if exists
  if (userListener) {
    console.log('🔄 IPC: Unsubscribing previous listener...');
    userListener();
  }
  
  // Setup new listener
  userListener = firebaseBridge.listenToUsers((users) => {
    console.log('📦 IPC: Received users from Firestore:', users.length);
    
    // Send users to renderer
    event.sender.send('firebase:usersUpdated', users);
    console.log('✅ IPC: Sent users to renderer');
  });
  
  console.log('✅ IPC: Listener setup complete');
  return { success: true };
});

// ===== ANNOUNCEMENTS IPC HANDLERS =====

// Get all announcements
ipcMain.handle('firebase:getAnnouncements', async () => {
  try {
    return await firebaseBridge.getAnnouncements();
  } catch (error) {
    console.error('Error getting announcements:', error);
    throw error;
  }
});

// Add announcement
ipcMain.handle('firebase:addAnnouncement', async (event, announcementData) => {
  try {
    return await firebaseBridge.addAnnouncement(announcementData);
  } catch (error) {
    console.error('Error adding announcement:', error);
    throw error;
  }
});

// Update announcement
ipcMain.handle('firebase:updateAnnouncement', async (event, announcementId, announcementData) => {
  try {
    return await firebaseBridge.updateAnnouncement(announcementId, announcementData);
  } catch (error) {
    console.error('Error updating announcement:', error);
    throw error;
  }
});

// Delete announcement
ipcMain.handle('firebase:deleteAnnouncement', async (event, announcementId) => {
  try {
    return await firebaseBridge.deleteAnnouncement(announcementId);
  } catch (error) {
    console.error('Error deleting announcement:', error);
    throw error;
  }
});

// Setup real-time listener for announcements
let announcementListener = null;
ipcMain.handle('firebase:listenToAnnouncements', (event) => {
  console.log('📡 IPC: Setting up real-time listener for announcements...');
  
  // Unsubscribe previous listener if exists
  if (announcementListener) {
    console.log('🔄 IPC: Unsubscribing previous listener...');
    announcementListener();
  }
  
  // Setup new listener
  announcementListener = firebaseBridge.listenToAnnouncements((announcements) => {
    console.log('📦 IPC: Received announcements from Firestore:', announcements.length);
    
    // Send announcements to renderer
    event.sender.send('firebase:announcementsUpdated', announcements);
    console.log('✅ IPC: Sent announcements to renderer');
  });
  
  console.log('✅ IPC: Listener setup complete');
  return { success: true };
});

// ========== PRESCRIPTIONS IPC HANDLERS ==========
// Get all prescriptions
ipcMain.handle('firebase:getPrescriptions', async () => {
  try {
    return await firebaseBridge.getPrescriptions();
  } catch (error) {
    console.error('Error getting prescriptions:', error);
    throw error;
  }
});

// Update prescription
ipcMain.handle('firebase:updatePrescription', async (event, prescriptionId, prescriptionData) => {
  try {
    return await firebaseBridge.updatePrescription(prescriptionId, prescriptionData);
  } catch (error) {
    console.error('Error updating prescription:', error);
    throw error;
  }
});

// Delete prescription
ipcMain.handle('firebase:deletePrescription', async (event, prescriptionId) => {
  try {
    return await firebaseBridge.deletePrescription(prescriptionId);
  } catch (error) {
    console.error('Error deleting prescription:', error);
    throw error;
  }
});

// Setup real-time listener for prescriptions
let prescriptionListener = null;
ipcMain.handle('firebase:listenToPrescriptions', (event) => {
  console.log('📡 IPC: Setting up real-time listener for prescriptions...');
  
  // Unsubscribe previous listener if exists
  if (prescriptionListener) {
    console.log('🔄 IPC: Unsubscribing previous listener...');
    prescriptionListener();
  }
  
  // Setup new listener
  prescriptionListener = firebaseBridge.listenToPrescriptions((prescriptions) => {
    console.log('📦 IPC: Received prescriptions from Firestore:', prescriptions.length);
    
    // Send prescriptions to renderer
    event.sender.send('firebase:prescriptionsUpdated', prescriptions);
    console.log('✅ IPC: Sent prescriptions to renderer');
  });
  
  console.log('✅ IPC: Listener setup complete');
  return { success: true };
});

// ========== AUTHENTICATION IPC HANDLERS ==========

// Login
ipcMain.handle('firebase:login', async (event, email, password) => {
  try {
    const result = await firebaseBridge.login(email, password);
    
    // If login successful, load dashboard
    if (result.success) {
      loadDashboard();
    }
    
    return result;
  } catch (error) {
    console.error('Error during login:', error);
    throw error;
  }
});

// Logout
ipcMain.handle('firebase:logout', async (event) => {
  try {
    const result = await firebaseBridge.logout();
    
    // Load login page after logout
    loadLoginPage();
    
    return result;
  } catch (error) {
    console.error('Error during logout:', error);
    throw error;
  }
});

// Get current user
ipcMain.handle('firebase:getCurrentUser', async () => {
  try {
    return firebaseBridge.getCurrentUser();
  } catch (error) {
    console.error('Error getting current user:', error);
    throw error;
  }
});

// Check if authenticated
ipcMain.handle('firebase:isAuthenticated', async () => {
  try {
    return firebaseBridge.isAuthenticated();
  } catch (error) {
    console.error('Error checking authentication:', error);
    throw error;
  }
});

// Get login attempts info
ipcMain.handle('firebase:getLoginAttemptsInfo', async () => {
  try {
    return firebaseBridge.getLoginAttemptsInfo();
  } catch (error) {
    console.error('Error getting login attempts info:', error);
    throw error;
  }
});

// ========== EMAIL SERVICE IPC HANDLERS ==========

// Initialize email service on app startup
emailService.initializeEmailService();

// Verify email connection
ipcMain.handle('email:verifyConnection', async () => {
  try {
    return await emailService.verifyEmailConnection();
  } catch (error) {
    console.error('Error verifying email connection:', error);
    throw error;
  }
});

// Send prescription email
ipcMain.handle('email:sendPrescriptionEmail', async (event, recipientEmail, patientName, status) => {
  try {
    return await emailService.sendPrescriptionEmail(recipientEmail, patientName, status);
  } catch (error) {
    console.error('Error sending prescription email:', error);
    throw error;
  }
});

// Send test email
ipcMain.handle('email:sendTestEmail', async (event, recipientEmail) => {
  try {
    return await emailService.sendTestEmail(recipientEmail);
  } catch (error) {
    console.error('Error sending test email:', error);
    throw error;
  }
});
