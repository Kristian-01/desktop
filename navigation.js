//=========================================
// 1. CONTENT TEMPLATES (Pages)
// Dito ilalagay ang HTML ng bawat page.
//=========================================

console.log(' navigation.js VERSION 3.1 LOADED - Fixed Button Click Detection with closest()');

const pageTemplates = {

    // ----------------------------------------------------
    // DASHBOARD PAGE CONTENT
    // ----------------------------------------------------
    dashboard: `
        <header class="dashboard-header">
            <div>
                <h1>Nine27 Pharmacy Dashboard</h1>
                <p>Overview • Medicines • Orders</p>
            </div>
            <div class="header-actions"></div>
        </header>

        <div class="dashboard-grid">
            <div class="kpi-container">
                <div class="kpi-box" id="kpi-box-total"><p>Total Medicines in Stock</p><h2 id="kpi-items">0</h2><span>All Products</span></div>
                <div class="kpi-box alert" id="kpi-box-low"><p>Low Stock Alerts</p><h2 id="kpi-low">0</h2><span>Below threshold</span></div>
                <div class="kpi-box alert" id="kpi-box-orders"><p>Orders Pending</p><h2 id="kpi-orders">0</h2><span>Awaiting</span></div>
                <div class="kpi-box" id="kpi-box-exp"><p>Expiring Soon Medicine</p><h2 id="kpi-value">0</h2><span>Soon (≤30 days)</span></div>
            </div>

            <div class="card monthly-sales" id="dash-monthly-sales-card" style="cursor:pointer;">
                <h3>Monthly Sales Report</h3>
                <p style="color:var(--text-muted);font-size:12px;margin:-8px 0 8px 0;">📦 Based on Delivered Orders Only</p>
                <div class="chart-placeholder">
                    <div class="bar-chart-visual" id="monthly-sales-chart">
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Jan</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Feb</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Mar</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Apr</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>May</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Jun</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Jul</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Aug</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Sep</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Oct</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Nov</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 0%;"></div><small>Dec</small></div>
                    </div>
                </div>
            </div>

            <div class="right-panel">
                <div class="card orders-status-card">
                    <h3>⭕ Orders Status</h3>
                    <div class="orders-status-container">
                        <div class="donut-chart-wrapper">
                            <svg id="orders-donut-chart" width="280" height="280" viewBox="0 0 280 280">
                                <circle cx="140" cy="140" r="100" fill="transparent" stroke="#e5e7eb" stroke-width="40"></circle>
                            </svg>
                            <div class="donut-center-text">
                                <div class="donut-total" id="orders-total">0</div>
                                <div class="donut-label">Orders</div>
                            </div>
                        </div>
                        <div class="orders-status-legend">
                            <div class="legend-item">
                                <div class="legend-color" style="background-color: #9CA3AF;"></div>
                                <div class="legend-text">
                                    <span class="legend-label">Pending</span>
                                    <span class="legend-value" id="status-pending">0</span>
                                </div>
                            </div>
                            <div class="legend-item">
                                <div class="legend-color" style="background-color: #F59E0B;"></div>
                                <div class="legend-text">
                                    <span class="legend-label">Processing</span>
                                    <span class="legend-value" id="status-processing">0</span>
                                </div>
                            </div>
                            <div class="legend-item">
                                <div class="legend-color" style="background-color: #3B82F6;"></div>
                                <div class="legend-text">
                                    <span class="legend-label">Shipped</span>
                                    <span class="legend-value" id="status-shipped">0</span>
                                </div>
                            </div>
                            <div class="legend-item">
                                <div class="legend-color" style="background-color: #10B981;"></div>
                                <div class="legend-text">
                                    <span class="legend-label">Delivered</span>
                                    <span class="legend-value" id="status-delivered">0</span>
                                </div>
                            </div>
                            <div class="legend-item">
                                <div class="legend-color" style="background-color: #EF4444;"></div>
                                <div class="legend-text">
                                    <span class="legend-label">Cancelled</span>
                                    <span class="legend-value" id="status-cancelled">0</span>
                                </div>
                            </div>
                            <div class="legend-item">
                                <div class="legend-color" style="background-color: #14B8A6;"></div>
                                <div class="legend-text">
                                    <span class="legend-label">Refunded</span>
                                    <span class="legend-value" id="status-refunded">0</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div class="card stock-trend-bottom">
                <h3>Recent Orders</h3>
                <table>
                    <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th></tr></thead>
                    <tbody id="dash-orders"><tr><td colspan="5"><div class="table-placeholder-box"></div></td></tr></tbody>
                </table>
            </div>
        </div>
    `,
    
    // ----------------------------------------------------
    // INVENTORY PAGE CONTENT (Sample)
    // ----------------------------------------------------
    inventory: `
        <header class="dashboard-header">
            <h1>Inventory Management</h1>
            <div class="header-actions">
                <input id="inv-search" type="text" placeholder="Search by name or SKU" style="padding:8px;border:1px solid var(--border-color);border-radius:5px;" />
                <button id="btn-add-item" class="new-orders-btn" style="background-color:#007bff;">+ Add New Item</button>
            </div>
        </header>
        <div class="inventory-grid">
            <div class="card" style="grid-column: 1/span 3; height: 100%; margin-top:-12px;">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
                    <h3 style="margin:0;">Inventory Stock</h3>
                    <div>
                        <select id="inv-cat-filter" style="padding:8px;border:1px solid var(--border-color);border-radius:5px;background:#fff;">
                            <option value="all">All Categories</option>
                        </select>
                    </div>
                </div>
                <div style="overflow:auto; max-height: 70vh;">
                    <table>
                        <thead>
                            <tr>
                                <th>Product Name</th>
                                <th>Category</th>
                                <th>Expiry</th>
                                <th>Qty</th>
                                <th>Price</th>
                                <th>Total</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody id="inv-tbody"></tbody>
                    </table>
                </div>
            </div>
            <!-- Modal for Add/Edit Inventory Item -->
            <div id="inv-modal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.35); z-index:1000; align-items:center; justify-content:center;">
                <div class="card" style="width:820px; max-width:95vw; max-height:85vh; overflow:auto;">
                    <h3 id="inv-form-title" style="margin-top:0;">Add Item</h3>
                    <form id="inv-form" style="display:grid;grid-template-columns:1fr;gap:10px;align-items:stretch;">
                        <div>
                            <label>Product Name</label>
                            <input name="name" type="text" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" />
                        </div>
                        <div>
                            <label>Category</label>
                            <select name="category" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;background:#fff;"></select>
                        </div>
                        <div>
                            <label>Qty</label>
                            <input name="qty" type="number" min="0" step="1" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" />
                        </div>
                        <div>
                            <label>Price</label>
                            <input name="price" type="number" min="0" step="0.01" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" />
                        </div>
                        <div>
                            <label>Expiration Date</label>
                            <input name="exp" type="date" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" />
                        </div>
                        <div style="display:flex;gap:8px;">
                            <button type="submit" class="new-orders-btn" style="background:#28a745;">Save</button>
                            <button type="button" id="inv-cancel" class="settings-btn">Cancel</button>
                        </div>
                        <input type="hidden" name="id" />
                    </form>
                    
                </div>
            </div>
        </div>
    `,
    

    // ----------------------------------------------------
    // DEFAULT/OTHER PAGES (Sample)
    // ----------------------------------------------------
    categories: `
        <header class="dashboard-header">
            <h1>Categories Management</h1>
            <div class="header-actions">
                <input id="cat-search" type="text" placeholder="Search categories" style="padding:8px;border:1px solid var(--border-color);border-radius:5px;" />
                <button id="btn-add-cat" class="new-orders-btn" style="background:#007bff;">+ New Category</button>
            </div>
        </header>
        <div class="card">
            <div style="max-height:420px; overflow:auto;">
                <table>
                    <thead><tr><th>Category Name</th><th>Actions</th></tr></thead>
                    <tbody id="cat-tbody"></tbody>
                </table>
            </div>
        </div>

        <!-- Modal for Add/Edit Category -->
        <div id="cat-modal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.5); backdrop-filter:blur(3px); z-index:1000; align-items:center; justify-content:center;">
            <div class="card" style="width:540px; max-width:90vw; max-height:85vh; overflow:auto; box-shadow: 0 20px 60px rgba(0,0,0,0.3);">
                <h3 id="cat-form-title" style="margin-top:0; color:var(--text-primary); font-size:1.4em; margin-bottom:24px; padding-bottom:16px; border-bottom:2px solid var(--border-color);">Add Category</h3>
                <form id="cat-form" style="display:flex; flex-direction:column; gap:20px;">
                    <div style="display:flex; flex-direction:column; gap:8px;">
                        <label style="font-weight:600; color:var(--text-primary); font-size:0.95em;">Category Name</label>
                        <input name="name" required placeholder="Enter category name" style="width:100%; padding:12px 16px; border:2px solid var(--border-color); border-radius:10px; font-size:0.95em; font-family:'Poppins',sans-serif; transition:all 0.2s ease;" onfocus="this.style.borderColor='var(--primary-green)'; this.style.boxShadow='0 0 0 3px rgba(16,185,129,0.1)';" onblur="this.style.borderColor='var(--border-color)'; this.style.boxShadow='none';" />
                    </div>
                    <div style="display:flex; gap:12px; margin-top:8px;">
                        <button type="submit" class="new-orders-btn" style="flex:1; padding:12px 24px; background:linear-gradient(135deg, #10b981 0%, #059669 100%); border-radius:10px; font-size:1em; box-shadow:0 4px 12px rgba(16,185,129,0.3);">Save</button>
                        <button type="button" id="cat-cancel" class="settings-btn" style="flex:1; padding:12px 24px; border-radius:10px; font-size:1em; border:2px solid var(--border-color);">Cancel</button>
                    </div>
                    <input type="hidden" name="id" />
                </form>
            </div>
            <!-- Chooser Modal: Manual vs Import -->
            <div id="inv-add-chooser" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.35); z-index:1000; align-items:center; justify-content:center;">
                <div class="card" style="width:560px; max-width:95vw;">
                    <h3 style="margin-top:0;">Add Products</h3>
                    <p style="color:var(--text-muted); margin-top:-6px;">Choose how you want to add products.</p>
                    <div style="display:flex; gap:12px; flex-wrap:wrap;">
                        <button id="inv-add-manual" class="new-orders-btn" style="background:#007bff;">Add Manually</button>
                        <label class="new-orders-btn" for="inv-file" style="background:#28a745; cursor:pointer; display:inline-flex; align-items:center;">Import from Excel/CSV</label>
                        <input id="inv-file" type="file" accept=".csv,.xlsx,.xls" style="display:none;" />
                        <button id="inv-dl-template" class="settings-btn">Download CSV Template</button>
                    </div>
                    <p style="color:var(--text-muted); font-size:12px; margin-top:8px;">Template columns: name,category,qty,price,exp (YYYY-MM-DD)</p>
                    <div style="display:flex; justify-content:flex-end; margin-top:10px;">
                        <button id="inv-chooser-cancel" class="settings-btn">Close</button>
                    </div>
                </div>
            </div>
        </div>
    `,
    orders: `
        <header class="dashboard-header">
            <h1>Order Management (Real-time)</h1>
            <div class="header-actions">
                <span id="order-count-badge" style="padding:8px 16px;background:#007bff;color:white;border-radius:20px;font-weight:600;">0 Orders</span>
            </div>
        </header>
        
        <!-- Filter Tabs -->
        <div style="display:flex;gap:10px;margin-bottom:16px;">
            <button class="order-filter-btn active" data-status="all">All Orders</button>
            <button class="order-filter-btn" data-status="pending">Pending</button>
            <button class="order-filter-btn" data-status="processing">Processing</button>
            <button class="order-filter-btn" data-status="shipped">Shipped</button>
            <button class="order-filter-btn" data-status="delivered">Delivered</button>
            <button class="order-filter-btn" data-status="cancelled">Cancelled</button>
        </div>

        <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
                <h3>Orders List</h3>
                <div style="display:flex;gap:8px;align-items:center;">
                    <span id="realtime-status" style="display:flex;align-items:center;gap:6px;color:#4CAF50;font-size:14px;">
                        <span style="width:8px;height:8px;background:#4CAF50;border-radius:50%;display:inline-block;animation:pulse 2s infinite;"></span>
                        Real-time Connected
                    </span>
                </div>
            </div>
            <div style="max-height:70vh;overflow:auto;">
                <table>
                    <thead>
                        <tr>
                            <th>Order ID</th>
                            <th>User</th>
                            <th>Items</th>
                            <th>Total</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="orders-tbody">
                        <tr><td colspan="7" style="text-align:center;padding:40px;color:#999;">Loading orders...</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

    `,
    archive: `
        <header class="dashboard-header">
            <h1>Archive</h1>
        </header>
        <div class="card">
            <h3>Archived Categories</h3>
            <div style="max-height:300px; overflow:auto; margin-bottom:20px;">
                <table>
                    <thead><tr><th>When</th><th>Category Name</th><th>Products Count</th><th>Actions</th></tr></thead>
                    <tbody id="arch-cat-tbody"></tbody>
                </table>
            </div>
        </div>
        <div class="card">
            <h3>Archived Products</h3>
            <div style="max-height:420px; overflow:auto;">
                <table>
                    <thead><tr><th>When</th><th>SKU</th><th>Name</th><th>Category</th><th>Qty</th><th>Price</th><th>Actions</th></tr></thead>
                    <tbody id="arch-tbody"></tbody>
                </table>
            </div>
        </div>
    `,
    users: `
        <header class="dashboard-header">
            <h1>User Management</h1>
            <p style="color:var(--text-muted);font-size:14px;margin-top:8px;">Users are automatically added when they register on the mobile app. You can edit or delete users below.</p>
        </header>
        <div class="card">
            <div style="overflow:auto; max-height: 70vh;">
                <table>
                    <thead>
                        <tr>
                            <th>User Details</th>
                            <th>Phone</th>
                            <th>Role</th>
                            <th>Status</th>
                            <th>Joined</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="usr-tbody"></tbody>
                </table>
            </div>
        </div>
        <div class="card" id="usr-form-card" style="display:none;">
            <h3 id="usr-form-title">Edit User</h3>
            <form id="usr-form" style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
                <div><label>Full Name</label><input name="name" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" /></div>
                <div><label>Username</label><input name="username" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" /></div>
                <div><label>Email</label><input name="email" type="email" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" /></div>
                <div><label>Phone Number</label><input name="phone" type="tel" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" /></div>
                <div><label>Role</label><select name="role" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;background:#fff;"><option value="user">User</option><option value="admin">Admin</option></select></div>
                <div style="grid-column:1/span 2;display:flex;gap:8px;justify-content:flex-end;margin-top:10px;">
                    <button type="submit" class="new-orders-btn" style="background:#28a745;">Save Changes</button>
                    <button type="button" id="usr-cancel" class="settings-btn">Cancel</button>
                </div>
                <input type="hidden" name="id" />
            </form>
        </div>
    `,
    reports: `
        <header class="dashboard-header">
            <h1>Reports & Analytics</h1>
            <div class="header-actions">
                <button id="btn-export-csv" class="settings-btn">Export Report CSV</button>
            </div>
        </header>
        
        <div class="card" style="margin-top:-12px;">
            <h3>Inventory Reports</h3>
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
                <label for="inv-report-type" style="color:var(--text-muted);">Report</label>
                <select id="inv-report-type" style="padding:8px;border:1px solid var(--border-color);border-radius:5px;background:#fff;">
                    <option value="current">Current Stock Report</option>
                    <option value="low">Low Stock Items Report</option>
                    <option value="out">Out-of-Stock Report</option>
                    <option value="expire">Product Expiration Report</option>
                    <option value="movement">Stock Movement Report</option>
                </select>
            </div>
            <div id="inv-report-container" style="max-height:240px; overflow:auto;">
                <table id="rep-table">
                    <thead id="rep-thead"></thead>
                    <tbody id="rep-tbody"></tbody>
                </table>
            </div>
        </div>
        <div class="card" style="margin-top:-16px;">
            <h3>Sales Reports</h3>
            <div style="background:#e8f5e9;border-left:3px solid #4caf50;padding:8px 12px;margin-bottom:12px;border-radius:4px;">
                <small style="color:#2e7d32;font-weight:600;">✅ Sales data based on <strong>Delivered Orders Only</strong></small>
            </div>
            <div style="display:flex;gap:10px;align-items:center;margin-bottom:8px;">
                <label for="sales-report-type" style="color:var(--text-muted);">Report</label>
                <select id="sales-report-type" style="padding:8px;border:1px solid var(--border-color);border-radius:5px;background:#fff;">
                    <option value="daily">Daily Sales Summary</option>
                    <option value="weekly">Weekly Sales Summary</option>
                    <option value="monthly">Monthly Sales Summary</option>
                    <option value="top">Top Selling Products</option>
                    <option value="category">Sales per Category</option>
                    <option value="cancelled">Cancelled / Returned Orders</option>
                </select>
            </div>
            <div id="sales-view" style="max-height:360px; overflow:auto; padding-bottom:4px;"></div>
        </div>
    `,
    announcement: `
        <header class="dashboard-header">
            <h1>Announcement</h1>
            <div class="header-actions"><button id="btn-add-ann" class="new-orders-btn" style="background:#007bff;">+ New</button></div>
        </header>
        <div class="card" style="max-height:60vh; overflow:auto;">
            <ul id="ann-list" style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:12px;"></ul>
        </div>

        <!-- Modal for Add/Edit Announcement -->
        <div id="ann-modal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.35); z-index:1000; align-items:center; justify-content:center;">
            <div class="card" style="width:720px; max-width:95vw; max-height:85vh; overflow:auto;">
                <h3 id="ann-form-title" style="margin-top:0;">Add Announcement</h3>
                <form id="ann-form" style="display:grid; grid-template-columns:1fr; gap:10px;">
                    <div>
                        <label>Title</label>
                        <input name="title" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" />
                    </div>
                    <div>
                        <label>Message</label>
                        <textarea name="msg" rows="4" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;resize:vertical;"></textarea>
                    </div>
                    <div style="display:flex;gap:8px;justify-content:flex-end;">
                        <button type="submit" class="new-orders-btn" style="background:#28a745;">Save</button>
                        <button type="button" id="ann-cancel" class="settings-btn">Cancel</button>
                    </div>
                    <input type="hidden" name="id" />
                </form>
            </div>
        </div>
    `,
    prescriptions: `
        <header class="dashboard-header">
            <h1>Prescription Management</h1>
            <div class="header-actions">
                <span id="prescription-count-badge" style="padding:8px 16px;background:#007bff;color:white;border-radius:20px;font-weight:600;">0 Prescriptions</span>
            </div>
        </header>
        
        <!-- Filter Tabs -->
        <div style="display:flex;gap:10px;margin-bottom:16px;">
            <button class="prescription-filter-btn active" data-status="all">All</button>
            <button class="prescription-filter-btn" data-status="pending">Pending</button>
            <button class="prescription-filter-btn" data-status="verified">Verified</button>
            <button class="prescription-filter-btn" data-status="declined">Declined</button>
        </div>

        <div class="card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
                <h3>Prescription Submissions</h3>
                <div style="display:flex;gap:8px;align-items:center;">
                    <span id="prescription-realtime-status" style="display:flex;align-items:center;gap:6px;color:#4CAF50;font-size:14px;">
                        <span style="width:8px;height:8px;background:#4CAF50;border-radius:50%;display:inline-block;animation:pulse 2s infinite;"></span>
                        Real-time Connected
                    </span>
                </div>
            </div>
            <div style="max-height:70vh;overflow:auto;">
                <table>
                    <thead>
                        <tr>
                            <th>Submitted</th>
                            <th>Patient Name</th>
                            <th>Email</th>
                            <th>File</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="prescriptions-tbody">
                        <tr><td colspan="6" style="text-align:center;padding:40px;color:#999;">Loading prescriptions...</td></tr>
                    </tbody>
                </table>
            </div>
        </div>

        <!-- Prescription Detail Modal -->
        <div id="prescription-detail-modal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.5); z-index:1000; align-items:center; justify-content:center;">
            <div class="card" style="width:900px; max-width:95vw; max-height:90vh; overflow:auto;">
                <h3 style="margin-top:0;">Prescription Details</h3>
                <div id="prescription-detail-content"></div>
                <div id="prescription-detail-actions" style="display:flex;gap:8px;justify-content:space-between;margin-top:16px;padding-top:16px;border-top:1px solid var(--border-color);">
                    <!-- Actions will be added dynamically -->
                </div>
            </div>
        </div>

    `,
    settings: `
        <header class="dashboard-header"><h1>Settings</h1></header>
        <div class="card" style="max-width:520px;">
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <div>
                    <h3 style="margin:0 0 6px 0;">Logout</h3>
                    <div style="color:var(--text-muted);">Sign out of the application.</div>
                </div>
                <button id="btn-logout" class="new-orders-btn" style="background:#dc3545;">Logout</button>
            </div>
        </div>
    `,
    login: `
        <div class="login-container">
            <div class="login-box">
                <div class="login-header">
                    <h1>Nine27 Pharmacy</h1>
                    <p>Dashboard Login</p>
                </div>
                <form id="login-form" class="login-form">
                    <div class="form-group">
                        <label for="username">Username</label>
                        <input type="text" id="username" name="username" required autocomplete="username" />
                    </div>
                    <div class="form-group">
                        <label for="password">Password</label>
                        <input type="password" id="password" name="password" required autocomplete="current-password" />
                    </div>
                    <div id="login-error" style="display:none; color:var(--alert-red); font-size:0.9em; margin-bottom:10px; padding:8px; background:#ffe6e6; border-radius:5px;">
                        Invalid username or password
                    </div>
                    <button type="submit" class="login-btn">Login</button>
                </form>
                <div class="login-footer">
                    <small>Default: admin / admin123</small>
                </div>
            </div>
        </div>
    `,
};

//=========================================
// 2. NAVIGATION LOGIC
//=========================================

const contentArea = document.getElementById('content-area');

// Reusable confirmation modal (Yes/No)
function showConfirm(message, onYes){
    let modal = document.getElementById('confirm-modal');
    if(!modal){
        modal = document.createElement('div');
        modal.id = 'confirm-modal';
        modal.style = 'display:none; position:fixed; inset:0; background:rgba(0,0,0,0.35); z-index:2000; align-items:center; justify-content:center;';
        modal.innerHTML = `
            <div class="card" style="width:420px; max-width:90vw;">
                <h3 style="margin-top:0;">Confirmation</h3>
                <div id="confirm-msg" style="margin-bottom:12px;color:var(--text-muted);"></div>
                <div style="display:flex;gap:8px;justify-content:flex-end;">
                    <button id="confirm-yes" class="new-orders-btn" style="background:#28a745;">Yes</button>
                    <button id="confirm-no" class="settings-btn">No</button>
                </div>
            </div>`;
        document.body.appendChild(modal);
        modal.addEventListener('click',(e)=>{ if(e.target===modal) modal.style.display='none'; });
        modal.querySelector('#confirm-no').addEventListener('click', ()=>{ modal.style.display='none'; });
        modal.querySelector('#confirm-yes').addEventListener('click', ()=>{}); // replaced per call
    }
    modal.querySelector('#confirm-msg').textContent = message || 'Are you sure?';
    const yesBtn = modal.querySelector('#confirm-yes');
    const handler = ()=>{ try{ onYes&&onYes(); }finally{ modal.style.display='none'; yesBtn.removeEventListener('click', handler);} };
    yesBtn.addEventListener('click', handler);
    modal.style.display = 'flex';
}

// Intercept sidebar Logout link for confirmation
document.getElementById('sidebar-logout-link')?.addEventListener('click', (e)=>{
    e.preventDefault();
    showConfirm('Are you sure you want to logout?', async ()=>{
        try {
            await window.firebaseAuth.logout();
            // Window will reload to login page automatically
        } catch (error) {
            console.error('Logout error:', error);
            alert('Error logging out. Please try again.');
        }
    });
});
const navLinks = document.querySelectorAll('.nav-links li');
const sidebar = document.querySelector('.sidebar');

// Function to show/hide sidebar based on page
function toggleSidebar(show) {
    if (sidebar) {
        sidebar.style.display = show ? 'flex' : 'none';
    }
}

// Function to load the page content
async function loadPage(pageId) {
    const content = pageTemplates[pageId] || '<h1>404 Page Not Found</h1>';
    contentArea.innerHTML = content;
    
    // Show/hide sidebar
    toggleSidebar(pageId !== 'login');
    
    // Re-initialize Lucide icons for the sidebar
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
    
    // After content injection, run page-specific initializer if exists
    if (pageInits[pageId]) {
        await pageInits[pageId]();
    }
}

// Function to handle active link state
function setActiveLink(activeId) {
    navLinks.forEach(li => {
        if (li.getAttribute('data-page') === activeId) {
            li.classList.add('active');
        } else {
            li.classList.remove('active');
        }
    });
}

// Function to handle URL hash change (when clicking a link)
async function handleHashChange() {
    const hash = window.location.hash.substring(1) || 'dashboard';
    const authUser = getAuthUser();
    
    // Check if user is authenticated
    if (hash !== 'login' && !authUser) {
        // Not authenticated, redirect to login
        window.location.hash = '#login';
        return;
    }
    
    // If already logged in and trying to access login, redirect to dashboard
    if (hash === 'login' && authUser) {
        window.location.hash = '#dashboard';
        return;
    }
    
    // Clear inventory highlight flag when leaving inventory page
    if (hash !== 'inventory') {
        localStorage.removeItem('inv_highlight');
    }
    
    // Clear order highlight flag when leaving orders page
    if (hash !== 'orders') {
        localStorage.removeItem('order_highlight');
    }
    
    await loadPage(hash);
    setActiveLink(hash);
}

// Event Listeners
window.addEventListener('DOMContentLoaded', () => {
    // Initial load: check auth and load appropriate page
    handleHashChange();
});

window.addEventListener('hashchange', handleHashChange);

//=========================================
// 3. PAGE INITIALIZERS & INVENTORY LOGIC
//=========================================

// Simple local persistence using localStorage (temporary until DB is added)
const STORE_KEY = 'inv_items_v1';
const CATEGORIES_KEY = 'inv_categories_v1';
const USERS_KEY = 'inv_users_v1';
const ORDERS_KEY = 'inv_orders_v1';
const ARCHIVE_KEY = 'inv_archive_v1';
const CATEGORY_ARCHIVE_KEY = 'inv_category_archive_v1';
const SETTINGS_KEY = 'inv_settings_v1';
const ANNOUNCEMENTS_KEY = 'inv_ann_v1';
const AUTH_USER_KEY = 'inv_auth_user_v1';
const AUTH_RATE_KEY = 'inv_auth_rate_v1';

function lsGet(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } }
function lsSet(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
// Auth helpers (top-level)
function getAuthUser(){ return lsGet(AUTH_USER_KEY, null); }
function setAuthUser(user){ lsSet(AUTH_USER_KEY, user); }
function logout(){ localStorage.removeItem(AUTH_USER_KEY); window.location.hash = '#login'; }
function loadItems() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || []; } catch { return []; }
}
function saveItems(items) {
    lsSet(STORE_KEY, items);
}
function upsertItem(data) {
    const items = loadItems();
    if (data.id) {
        const idx = items.findIndex(i => i.id === data.id);
        if (idx !== -1) { items[idx] = data; }
    } else {
        data.id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
        items.push(data);
    }
    saveItems(items);
}
function deleteItem(id) {
    const items = loadItems();
    const idx = items.findIndex(i => i.id === id);
    if (idx !== -1) {
        const [removed] = items.splice(idx, 1);
        // archive with timestamp (category desc no longer used with Firebase)
        const arch = lsGet(ARCHIVE_KEY, []);
        arch.unshift({ ...removed, archivedAt: new Date().toISOString(), categoryDesc: '' });
        lsSet(ARCHIVE_KEY, arch);
        saveItems(items);
    }
}

function getSettings() {
    return lsGet(SETTINGS_KEY, { biz: 'Nine 27 Pharmacy', low: 10, cur: 'PHP' });
}
function saveSettings(s) { lsSet(SETTINGS_KEY, s); }

function currency(n) { const { cur } = getSettings(); return `${cur} ${Number(n||0).toFixed(2)}`; }

// Helper function to generate status badge HTML
function getStatusBadge(status) {
    const s = (status || '').toLowerCase();
    return `<span class="status-badge status-${s}">${status}</span>`;
}

function exportInventoryCSV() {
    const items = loadItems();
    const headers = ['SKU','Name','Category','Qty','Price','Total'];
    const rows = items.map(i => [i.sku, i.name, i.category||'', i.qty, i.price, (i.qty*i.price).toFixed(2)]);
    const csv = [headers.join(','), ...rows.map(r => r.map(x => `${String(x).replace(/"/g,'""')}`).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'inventory.csv'; a.click();
    URL.revokeObjectURL(url);
}

// Store products and categories globally for inventory page
let allProducts = [];
let allCategoriesMap = {};

function renderInventory(filter = '', cat = 'all') {
    const tbody = document.getElementById('inv-tbody');
    if (!tbody) return;
    const q = filter.trim().toLowerCase();
    const rows = allProducts
      .filter(i => (cat==='all' || (i.categoryId===cat || getCategoryName(i.categoryId).toLowerCase()===cat.toLowerCase())))
      .filter(i => !q || i.title.toLowerCase().includes(q) || (i.sku||'').toLowerCase().includes(q))
      .map(i => {
        const total = (Number(i.stock||0) * Number(i.price||0)).toFixed(2);
        const exp = i.date ? new Date(i.date).toLocaleDateString() : '';
        const categoryName = getCategoryName(i.categoryId);
        return `<tr data-id="${i.id}">
            <td>${i.title}</td>
            <td>${categoryName}</td>
            <td>${exp}</td>
            <td>${i.stock}</td>
            <td>${Number(i.price).toFixed(2)}</td>
            <td>${total}</td>
            <td>
                <button class="settings-btn btn-edit" data-id="${i.id}">Edit</button>
                <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${i.id}">Delete</button>
            </td>
        </tr>`;
      })
      .join('');
    tbody.innerHTML = rows || `<tr><td colspan="7"><div class="table-placeholder-box">No products found. Products will appear here from your mobile app.</div></td></tr>`;
}

function getCategoryName(categoryId) {
    if (!categoryId) return '';
    return allCategoriesMap[categoryId] || '';
}

function showForm(editData) {
    const card = document.getElementById('inv-form-card');
    const form = document.getElementById('inv-form');
    const title = document.getElementById('inv-form-title');
    if (!card || !form) return;
    card.style.display = 'block';
    title.textContent = editData ? 'Edit Item' : 'Add Item';
    form.reset();
    if (editData) {
        form.elements['id'].value = editData.id;
        form.elements['sku'].value = editData.sku || '';
        form.elements['name'].value = editData.name || '';
        form.elements['category'].value = editData.category || '';
        form.elements['qty'].value = editData.qty || 0;
        form.elements['price'].value = editData.price || 0;
    }
}

function hideForm() {
    const card = document.getElementById('inv-form-card');
    if (card) card.style.display = 'none';
}

const pageInits = {
    login: () => {
        // Ensure there is at least one user (seed admin if users list is missing/invalid/empty)
        let list = lsGet(USERS_KEY, []);
        if (!Array.isArray(list)) list = [];
        // Add default admin if not present
        const hasAdmin = list.some(u => String(u.username||'').toLowerCase() === 'admin');
        if (!hasAdmin) {
            list.push({ id:'usr-admin', name:'Administrator', role:'Admin', username:'admin', password:'admin123' });
            lsSet(USERS_KEY, list);
        }

        const form = document.getElementById('login-form');
        const err = document.getElementById('login-error');
        if (!form) return;

        const inputs = form.querySelectorAll('input');
        const submitBtn = form.querySelector('button[type="submit"]');

        const getRate = () => lsGet(AUTH_RATE_KEY, { attempts: 0, lockUntil: 0 });
        const setRate = (r) => lsSet(AUTH_RATE_KEY, r);

        let timerId = null;
        const setDisabled = (flag) => {
            inputs.forEach(i => i.disabled = flag);
            if (submitBtn) submitBtn.disabled = flag;
        };
        const showError = (msg) => { if (err) { err.textContent = msg; err.style.display = 'block'; } };
        const hideError = () => { if (err) err.style.display = 'none'; };

        const startLockCountdown = (untilTs) => {
            setDisabled(true);
            const tick = () => {
                const rem = Math.max(0, Math.ceil((untilTs - Date.now())/1000));
                if (rem <= 0) {
                    if (timerId) { clearInterval(timerId); timerId = null; }
                    setRate({ attempts: 0, lockUntil: 0 });
                    setDisabled(false);
                    hideError();
                    return;
                }
                showError(`Too many attempts. Try again in ${rem}s`);
            };
            tick();
            if (timerId) clearInterval(timerId);
            timerId = setInterval(tick, 1000);
        };

        // Initialize lock UI if currently locked
        const initRate = getRate();
        if (initRate.lockUntil && initRate.lockUntil > Date.now()) {
            startLockCountdown(initRate.lockUntil);
        } else if (initRate.lockUntil && initRate.lockUntil <= Date.now()) {
            setRate({ attempts: 0, lockUntil: 0 });
            hideError();
            setDisabled(false);
        }

        form.addEventListener('input', ()=>{ hideError(); });
        form.addEventListener('submit', (e)=>{
            e.preventDefault();

            // Check lock state
            const rate = getRate();
            if (rate.lockUntil && rate.lockUntil > Date.now()) {
                startLockCountdown(rate.lockUntil);
                return;
            }

            const u = form.elements['username'].value.trim();
            const p = form.elements['password'].value.trim();
            const users = lsGet(USERS_KEY, []);
            const found = (Array.isArray(users)?users:[])
                .find(x => String(x.username||'').toLowerCase() === u.toLowerCase() && String(x.password||'') === p);

            if (!found) {
                const attempts = (typeof rate.attempts === 'number' ? rate.attempts : 0) + 1;
                if (attempts >= 5) {
                    const lockUntil = Date.now() + 60*1000; // 1 minute lock
                    setRate({ attempts, lockUntil });
                    startLockCountdown(lockUntil);
                } else {
                    setRate({ attempts, lockUntil: 0 });
                    showError('Invalid username or password');
                }
                return;
            }

            // success
            setAuthUser({ id: found.id, name: found.name, role: found.role, username: found.username });
            setRate({ attempts: 0, lockUntil: 0 });
            window.location.hash = '#dashboard';
        });
    },
    dashboard: async () => {
        // Load data from Firebase
        let items = [];
        let orders = [];
        
        // Try to load from Firebase first
        if (window.firebaseAPI && window.firebaseAPI.getProducts) {
            try {
                items = await window.firebaseAPI.getProducts();
                console.log('✅ Dashboard loaded products from Firebase:', items.length);
            } catch (error) {
                console.error('❌ Error loading products for dashboard:', error);
                // Fallback to localStorage if Firebase fails
                items = loadItems();
            }
        } else {
            // Fallback to localStorage if Firebase is not available
            items = loadItems();
        }
        
        // Load orders from Firebase
        if (window.firebaseAPI && window.firebaseAPI.getOrders) {
            try {
                orders = await window.firebaseAPI.getOrders();
                console.log('✅ Dashboard loaded orders from Firebase:', orders.length);
            } catch (error) {
                console.error('❌ Error loading orders for dashboard:', error);
                // Fallback to localStorage if Firebase fails
                orders = lsGet(ORDERS_KEY, []);
            }
        } else {
            // Fallback to localStorage if Firebase is not available
            orders = lsGet(ORDERS_KEY, []);
        }
        
        const { low } = getSettings();
        // Use 'stock' field from Firebase Products (not 'qty')
        const lowCount = items.filter(i => Number(i.stock || 0) <= Number(low)).length;
        const soonDays = 30;
        const now = Date.now();
        const soonMs = soonDays * 24 * 60 * 60 * 1000;
        // Use 'date' field from Firebase Products (not 'exp')
        const expiringCount = items.filter(i => {
            if (!i.date) return false;
            const d = new Date(i.date).getTime();
            return d >= now && d <= now + soonMs;
        }).length;
        // Case-insensitive status check (mobile app uses lowercase 'pending')
        const pending = orders.filter(o => (o.status || '').toLowerCase() === 'pending').length;

        const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
        setText('kpi-items', items.length);
        setText('kpi-low', lowCount);
        setText('kpi-orders', pending);
        setText('kpi-value', expiringCount);

        const tbody = document.getElementById('dash-orders');
        if (tbody) {
            const rows = orders.slice(0,5).map(o => {
                // Handle different order structures (mobile app vs desktop)
                const itemsCount = o.items ? o.items.length : (o.lines ? o.lines.reduce((s,l)=>s+Number(l.qty||0),0) : 0);
                const customerName = o.userName || o.customer || 'Online';
                const totalAmount = o.totalAmount || o.total || 0;
                return `<tr><td>${o.id}</td><td>${customerName}</td><td>${itemsCount}</td><td>${currency(totalAmount)}</td><td>${getStatusBadge(o.status)}</td></tr>`;
            }).join('');
            tbody.innerHTML = rows || `<tr><td colspan="5"><div class="table-placeholder-box"></div></td></tr>`;
        }

        // KPI double-click navigation
        document.getElementById('kpi-box-low')?.addEventListener('dblclick', ()=>{
            localStorage.setItem('inv_highlight', 'low');
            window.location.hash = '#inventory';
        });
        document.getElementById('kpi-box-exp')?.addEventListener('dblclick', ()=>{
            localStorage.setItem('inv_highlight', 'exp');
            window.location.hash = '#inventory';
        });
        document.getElementById('kpi-box-orders')?.addEventListener('dblclick', ()=>{
            localStorage.setItem('order_highlight', 'pending');
            window.location.hash = '#orders';
        });

        // Monthly Sales card navigates to Reports (Sales Monthly)
        document.getElementById('dash-monthly-sales-card')?.addEventListener('click', ()=>{
            localStorage.setItem('reports_focus', 'sales-monthly');
            window.location.hash = '#reports';
        });

        // Update Orders Status Chart
        updateOrdersStatusChart(orders);
        
        // Update monthly sales chart on initial load
        updateMonthlySalesChart(orders);
        
        // Setup real-time listeners for automatic dashboard updates
        if (window.firebaseAPI && window.firebaseAPI.listenToProducts) {
            window.firebaseAPI.listenToProducts((products) => {
                console.log('📊 Dashboard: Products updated from Firebase');
                items = products;
                updateDashboardKPIs(items, orders);
            });
        }
        
        if (window.firebaseAPI && window.firebaseAPI.listenToOrders) {
            window.firebaseAPI.listenToOrders((updatedOrders) => {
                console.log('📊 Dashboard: Orders updated from Firebase');
                orders = updatedOrders;
                updateDashboardKPIs(items, orders);
                updateOrdersTable(orders);
                updateMonthlySalesChart(orders);
                updateOrdersStatusChart(orders);
            });
        }
        
        // Helper function to update dashboard KPIs
        function updateDashboardKPIs(products, orders) {
            const { low } = getSettings();
            const lowCount = products.filter(i => Number(i.stock || 0) <= Number(low)).length;
            const soonDays = 30;
            const now = Date.now();
            const soonMs = soonDays * 24 * 60 * 60 * 1000;
            const expiringCount = products.filter(i => {
                if (!i.date) return false;
                const d = new Date(i.date).getTime();
                return d >= now && d <= now + soonMs;
            }).length;
            // Case-insensitive status check (mobile app uses lowercase 'pending')
            const pending = orders.filter(o => (o.status || '').toLowerCase() === 'pending').length;
            
            // Calculate total sales from DELIVERED orders only
            const deliveredOrders = orders.filter(o => 
                (o.status || '').toLowerCase() === 'delivered' ||
                (o.status || '').toLowerCase() === 'complete' ||
                (o.status || '').toLowerCase() === 'completed'
            );
            const totalSales = deliveredOrders.reduce((sum, o) => sum + Number(o.totalPrice || o.totalAmount || o.total || 0), 0);
            console.log(`📊 Dashboard: Total sales from ${deliveredOrders.length} delivered orders = ${currency(totalSales)}`);
            
            const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
            setText('kpi-items', products.length);
            setText('kpi-low', lowCount);
            setText('kpi-orders', pending);
            setText('kpi-value', expiringCount);
        }
        
        // Helper function to update monthly sales chart
        function updateMonthlySalesChart(orders) {
            const chartEl = document.getElementById('monthly-sales-chart');
            if (!chartEl) return;
            
            // Filter only DELIVERED orders
            const deliveredOrders = orders.filter(o => 
                (o.status || '').toLowerCase() === 'delivered' ||
                (o.status || '').toLowerCase() === 'complete' ||
                (o.status || '').toLowerCase() === 'completed'
            );
            
            // Calculate monthly sales from delivered orders
            const monthlyData = Array.from({length: 12}, () => 0);
            for (const order of deliveredOrders) {
                const d = new Date(order.orderDate || Date.now());
                const month = d.getMonth();
                monthlyData[month] += Number(order.totalPrice || order.totalAmount || order.total || 0);
            }
            
            // Find max value for scaling
            const maxSales = Math.max(...monthlyData, 1);
            
            // Update each bar
            const bars = chartEl.querySelectorAll('.bar');
            bars.forEach((bar, index) => {
                const percentage = (monthlyData[index] / maxSales) * 100;
                bar.style.height = `${Math.max(percentage, 2)}%`; // Minimum 2% for visibility
                bar.title = `${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][index]}: ${currency(monthlyData[index])}`;
            });
            
            console.log(`📊 Updated monthly sales chart with ${deliveredOrders.length} delivered orders`);
        }
        
        // Helper function to update orders table
        function updateOrdersTable(orders) {
            const tbody = document.getElementById('dash-orders');
            if (tbody) {
                const rows = orders.slice(0,5).map(o => {
                    const itemsCount = o.items ? o.items.length : (o.lines ? o.lines.reduce((s,l)=>s+Number(l.qty||0),0) : 0);
                    const customerName = o.userName || o.customer || 'Online';
                    const totalAmount = o.totalAmount || o.total || 0;
                    return `<tr><td>${o.id}</td><td>${customerName}</td><td>${itemsCount}</td><td>${currency(totalAmount)}</td><td>${getStatusBadge(o.status)}</td></tr>`;
                }).join('');
                tbody.innerHTML = rows || `<tr><td colspan="5"><div class="table-placeholder-box"></div></td></tr>`;
            }
        }
        
        // Helper function to update orders status chart
        function updateOrdersStatusChart(orders) {
            // Calculate status counts
            const statusCounts = {
                pending: 0,
                processing: 0,
                shipped: 0,
                delivered: 0,
                cancelled: 0,
                refunded: 0
            };
            
            orders.forEach(order => {
                const status = (order.status || '').toLowerCase();
                if (status === 'pending') statusCounts.pending++;
                else if (status === 'processing') statusCounts.processing++;
                else if (status === 'shipped') statusCounts.shipped++;
                else if (status === 'delivered' || status === 'complete' || status === 'completed') statusCounts.delivered++;
                else if (status === 'cancelled') statusCounts.cancelled++;
                else if (status === 'refunded') statusCounts.refunded++;
            });
            
            const total = Object.values(statusCounts).reduce((sum, val) => sum + val, 0);
            
            // Update legend values
            const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
            setText('orders-total', total);
            setText('status-pending', statusCounts.pending);
            setText('status-processing', statusCounts.processing);
            setText('status-shipped', statusCounts.shipped);
            setText('status-delivered', statusCounts.delivered);
            setText('status-cancelled', statusCounts.cancelled);
            setText('status-refunded', statusCounts.refunded);
            
            // Render donut chart
            const svg = document.getElementById('orders-donut-chart');
            if (!svg) return;
            
            // Clear existing segments
            const existingSegments = svg.querySelectorAll('circle:not(:first-child)');
            existingSegments.forEach(seg => seg.remove());
            
            if (total === 0) return;
            
            const colors = {
                pending: '#9CA3AF',
                processing: '#F59E0B',
                shipped: '#3B82F6',
                delivered: '#10B981',
                cancelled: '#EF4444',
                refunded: '#14B8A6'
            };
            
            const radius = 100;
            const circumference = 2 * Math.PI * radius;
            let currentOffset = 0;
            
            // Create segments for each status
            Object.entries(statusCounts).forEach(([status, count]) => {
                if (count === 0) return;
                
                const percentage = count / total;
                const segmentLength = circumference * percentage;
                const dashArray = `${segmentLength} ${circumference - segmentLength}`;
                
                const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
                circle.setAttribute('cx', '140');
                circle.setAttribute('cy', '140');
                circle.setAttribute('r', radius.toString());
                circle.setAttribute('fill', 'transparent');
                circle.setAttribute('stroke', colors[status]);
                circle.setAttribute('stroke-width', '40');
                circle.setAttribute('stroke-dasharray', dashArray);
                circle.setAttribute('stroke-dashoffset', (-currentOffset).toString());
                circle.setAttribute('transform', 'rotate(-90 140 140)');
                
                svg.appendChild(circle);
                currentOffset += segmentLength;
            });
            
            console.log(`📊 Updated orders status chart: ${total} orders`);
        }
    },
    inventory: () => {
        console.log('🔧 Initializing inventory page...');
        const btnAdd = document.getElementById('btn-add-item');
        const btnCancel = document.getElementById('inv-cancel');
        const form = document.getElementById('inv-form');
        const search = document.getElementById('inv-search');
        const modal = document.getElementById('inv-modal');
        const catFilter = document.getElementById('inv-cat-filter');
        
        console.log('🔍 Search element found:', search ? 'YES' : 'NO');
        console.log('🔍 Category filter found:', catFilter ? 'YES' : 'NO');
        
        let categoriesFromFirebase = [];

        // Load categories from Firebase for dropdowns
        const loadCategories = async () => {
            if (window.firebaseAPI && window.firebaseAPI.getCategories) {
                try {
                    categoriesFromFirebase = await window.firebaseAPI.getCategories();
                    // Build category map
                    allCategoriesMap = {};
                    categoriesFromFirebase.forEach(c => {
                        allCategoriesMap[c.id] = c.name;
                    });
                    renderCatFormOptions();
                    renderCatFilter();
                } catch (error) {
                    console.error('Error loading categories:', error);
                }
            }
        };

        // Load products from Firebase
        const loadProducts = async () => {
            if (window.firebaseAPI && window.firebaseAPI.getProducts) {
                try {
                    allProducts = await window.firebaseAPI.getProducts();
                    console.log('✅ Loaded products from Firebase:', allProducts.length);
                    renderInventory(search?.value || '', catFilter?.value || 'all');
                    // Apply highlighting after products are loaded and rendered
                    setTimeout(() => applyHighlightIfNeeded(), 100);
                } catch (error) {
                    console.error('Error loading products:', error);
                }
            }
        };

        // Setup real-time listener for products
        if (window.firebaseAPI && window.firebaseAPI.listenToProducts) {
            window.firebaseAPI.listenToProducts((products) => {
                console.log('📦 Products updated from Firebase:', products.length);
                allProducts = products;
                renderInventory(search?.value || '', catFilter?.value || 'all');
                // Apply highlighting after products are updated
                setTimeout(() => applyHighlightIfNeeded(), 100);
            });
        }

        const renderCatFormOptions = (preselectedCategoryId = null) => {
            if (!form) return;
            const sel = form.elements['category'];
            if (!sel) return;
            
            // If a specific category is preselected (not 'all'), make it readonly
            if (preselectedCategoryId && preselectedCategoryId !== 'all') {
                sel.innerHTML = categoriesFromFirebase
                    .filter(c => c.id === preselectedCategoryId)
                    .map(c=>`<option value="${c.id}">${c.name}</option>`)
                    .join('');
                sel.disabled = true;
            } else {
                // Show all categories in dropdown
                sel.innerHTML = categoriesFromFirebase.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
                sel.disabled = false;
            }
        };

        // Populate category dropdown filter
        const renderCatFilter = () => {
            if (!catFilter) return;
            const value = catFilter.value || 'all';
            catFilter.innerHTML = `<option value="all">All Categories</option>` + categoriesFromFirebase.map(c=>`<option value="${c.id}">${c.name}</option>`).join('');
            catFilter.value = value; // keep selection if possible
        };
        
        // Load categories and products from Firebase
        loadCategories().then(() => loadProducts());

        renderInventory(search?.value || '', catFilter?.value || 'all');

        // Add Item chooser modal (Manual vs Import)
        const chooser = document.getElementById('inv-add-chooser');
        const openChooser = ()=>{ if(chooser) chooser.style.display='flex'; };
        const closeChooser = ()=>{ if(chooser) chooser.style.display='none'; };
        document.getElementById('btn-add-item')?.addEventListener('click', openChooser);
        document.getElementById('inv-chooser-cancel')?.addEventListener('click', closeChooser);
        chooser?.addEventListener('click', (e)=>{ if(e.target===chooser) closeChooser(); });
        document.getElementById('inv-add-manual')?.addEventListener('click', ()=>{ closeChooser(); openModal(); });

        // Download CSV template
        document.getElementById('inv-dl-template')?.addEventListener('click', ()=>{
            const csv = 'name,category,qty,price,exp\n';
            const blob = new Blob([csv], {type:'text/csv;charset=utf-8;'});
            const url = URL.createObjectURL(blob); const a=document.createElement('a'); a.href=url; a.download='inventory_template.csv'; a.click(); URL.revokeObjectURL(url);
        });

        // Import from CSV (.xlsx shown but parsed as CSV unless xlsx lib added)
        document.getElementById('inv-file')?.addEventListener('change', async (e)=>{
            const file = e.target.files?.[0]; if(!file) return;
            const ext = (file.name.split('.').pop()||'').toLowerCase();
            if(ext!=='csv'){ alert('For now, please upload CSV. We can add .xlsx support on request.'); return; }
            const text = await file.text();
            const lines = text.split(/\r?\n/).filter(x=>x.trim().length>0);
            if(lines.length===0){ alert('CSV is empty'); return; }
            const header = lines.shift();
            const cols = header.split(/,(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/).map(s=>s.trim().replace(/^\"|\"$/g,''));
            const idx = {
                name: cols.findIndex(c=>/^(name|product\s*name)$/i.test(c)),
                category: cols.findIndex(c=>/^category$/i.test(c)),
                qty: cols.findIndex(c=>/^qty|quantity$/i.test(c)),
                price: cols.findIndex(c=>/^price$/i.test(c)),
                exp: cols.findIndex(c=>/^exp|expiry|expiration(date)?$/i.test(c)),
            };
            if(idx.name<0){ alert('CSV must include a name column'); return; }
            const toVal = (s)=>{ const v=String(s||'').trim().replace(/^\"|\"$/g,''); return v; };
            const parsed=[];
            for(const line of lines){
                const parts = line.split(/,(?=(?:[^\"]*\"[^\"]*\")*[^\"]*$)/);
                const get = (i)=> toVal(parts[i]||'');
                const name=get(idx.name); if(!name) continue;
                const category=get(idx.category)||'';
                const qty=Number(get(idx.qty)||0);
                const price=Number(get(idx.price)||0);
                const expRaw=get(idx.exp)||'';
                const exp = expRaw? new Date(expRaw).toISOString() : undefined;
                parsed.push({ id: (crypto.randomUUID?crypto.randomUUID():String(Date.now()+Math.random())), name, category, qty, price, exp });
            }
            if(parsed.length===0){ alert('No valid rows found'); return; }
            const existing = loadItems();
            saveItems([...existing, ...parsed]);
            closeChooser();
            renderInventory(search?.value || '', catFilter?.value || 'all');
            alert(`Imported ${parsed.length} item(s)`);
            e.target.value='';
        });

        // Track if we've already scrolled to avoid annoying auto-scroll on every render
        let hasScrolledToHighlight = false;
        
        // If coming from dashboard, highlight rows
        const applyHighlightIfNeeded = () => {
            const flag = localStorage.getItem('inv_highlight');
            if (!flag) return;
            
            console.log('🎯 Applying highlight for:', flag);
            const { low } = getSettings();
            const soonDays = 30; const now = Date.now(); const soonMs = soonDays*24*60*60*1000;
            const rows = Array.from(document.querySelectorAll('#inv-tbody tr'));
            console.log('📊 Found rows:', rows.length, 'Products:', allProducts.length);
            
            let first=null;
            let matchCount = 0;
            rows.forEach(tr=>{
                const id = tr.getAttribute('data-id');
                const item = allProducts.find(i=>i.id===id);
                if(!item) return;
                
                // Use Firebase product fields: 'stock' instead of 'qty', 'date' instead of 'exp'
                const isLow = Number(item.stock || 0) <= Number(low);
                const isExp = item.date ? ((()=>{ const d=new Date(item.date).getTime(); return d>=now && d<=now+soonMs; })()) : false;
                const match = (flag==='low' && isLow) || (flag==='exp' && isExp);
                
                if (match) {
                    tr.style.backgroundColor = 'rgba(255, 230, 150, 0.8)';
                    matchCount++;
                    if(!first) first = tr;
                }
            });
            
            // Only scroll to first match on initial load, not on subsequent re-renders
            if(first && matchCount > 0 && !hasScrolledToHighlight) {
                first.scrollIntoView({behavior:'smooth', block:'center'});
                console.log('📍 Scrolled to first match. Total highlighted:', matchCount);
                hasScrolledToHighlight = true;
            } else if (matchCount > 0) {
                console.log('✨ Highlighted', matchCount, 'items');
            }
            // DON'T remove the flag - keep it persistent while on inventory page
            // It will be cleared when navigating away from inventory
        };

        const openModal = (data)=>{
            if(!modal) return; modal.style.display='flex';
            const title = document.getElementById('inv-form-title');
            if (title) title.textContent = data? 'Edit Product' : 'Add Product';
            
            // Re-enable all form inputs before resetting
            Array.from(form.elements).forEach(el => {
                if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
                    el.disabled = false;
                }
            });
            
            form.reset();
            
            // Get the current category filter value
            const currentCategoryFilter = catFilter?.value || 'all';
            
            // If editing, always show all categories (allow changing category)
            // If adding new and a specific category is selected, pre-select it
            if (data) {
                // Editing existing product - show all categories
                renderCatFormOptions(null);
                form.elements['id'].value = data.id;
                form.elements['name'].value = data.title || '';
                if (data.categoryId) form.elements['category'].value = data.categoryId;
                form.elements['qty'].value = data.stock || 0;
                form.elements['price'].value = data.price || 0;
                form.elements['exp'].value = (data.date||'').split('T')[0] || '';
            } else {
                // Adding new product - pre-select category based on filter
                renderCatFormOptions(currentCategoryFilter);
                
                // If a specific category is selected (not 'all'), set it as the default
                if (currentCategoryFilter && currentCategoryFilter !== 'all') {
                    form.elements['category'].value = currentCategoryFilter;
                }
            }
        };
        const closeModal = ()=>{ if(modal) modal.style.display='none'; };
        if (btnAdd) btnAdd.addEventListener('click', () => openModal());
        if (btnCancel) btnCancel.addEventListener('click', closeModal);
        modal?.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); });
        if (form) form.addEventListener('submit', async (e) => {
            e.preventDefault();
            const productId = form.elements['id'].value || undefined;
            const productData = {
                title: form.elements['name'].value.trim(),
                categoryId: form.elements['category'].value.trim(),
                stock: Number(form.elements['qty'].value || 0),
                price: Number(form.elements['price'].value || 0),
                date: form.elements['exp'].value ? new Date(form.elements['exp'].value).toISOString() : undefined,
                thumbnail: '',
                productType: 'single',
                sku: '',
            };
            if (!productData.title) return alert('Product name is required');
            
            try {
                if (productId) {
                    // Update existing product
                    await window.firebaseAPI.updateProduct(productId, productData);
                    alert('Product updated successfully!');
                } else {
                    // Add new product
                    await window.firebaseAPI.addProduct(productData);
                    alert('Product added successfully!');
                }
                closeModal();
            } catch (error) {
                console.error('Error saving product:', error);
                alert('Error saving product: ' + error.message);
            }
        });

        // Delegate edit/delete from table
        const tbody = document.getElementById('inv-tbody');
        if (tbody) tbody.addEventListener('click', async (e) => {
            const target = e.target;
            if (target.classList.contains('btn-edit')) {
                const id = target.getAttribute('data-id');
                const item = allProducts.find(i => i.id === id);
                if (item) openModal(item);
            } else if (target.classList.contains('btn-del')) {
                const id = target.getAttribute('data-id');
                if (confirm('Delete this product? This will be moved to archive.')) {
                    try {
                        // Find the product to archive it before deletion
                        const item = allProducts.find(i => i.id === id);
                        if (item) {
                            // Archive the product with proper mapping from Firebase structure
                            const arch = lsGet(ARCHIVE_KEY, []);
                            const categoryName = getCategoryName(item.categoryId);
                            arch.unshift({ 
                                id: item.id,
                                sku: item.sku || '',
                                name: item.title || '',
                                category: categoryName || '',
                                categoryId: item.categoryId || '',
                                qty: item.stock || 0,
                                price: item.price || 0,
                                archivedAt: new Date().toISOString(),
                                categoryDesc: '',
                                // Store original product data for complete restore
                                originalData: item
                            });
                            lsSet(ARCHIVE_KEY, arch);
                        }
                        
                        // Now delete from Firebase
                        await window.firebaseAPI.deleteProduct(id);
                        alert('Product deleted and archived successfully!');
                    } catch (error) {
                        console.error('Error deleting product:', error);
                        alert('Error deleting product: ' + error.message);
                    }
                }
            }
        });

        if (search) {
            console.log('✅ Attaching search event listener');
            search.addEventListener('input', (e) => {
                console.log('🔎 Search input changed:', e.target.value);
                renderInventory(e.target.value, catFilter?.value || 'all');
                setTimeout(() => applyHighlightIfNeeded(), 50);
            });
        } else {
            console.warn('⚠️ Search element not found, event listener not attached');
        }
        
        if (catFilter) {
            console.log('✅ Attaching category filter event listener');
            catFilter.addEventListener('change', ()=>{
                console.log('📂 Category filter changed:', catFilter.value);
                renderInventory(search?.value || '', catFilter.value);
                setTimeout(() => applyHighlightIfNeeded(), 50);
            });
        } else {
            console.warn('⚠️ Category filter not found, event listener not attached');
        }
    },
    categories: () => {
        console.log('🔧 Initializing categories page...');
        let allCategories = [];
        let currentListenerId = null;

        const render = (q='') => {
            const tbody = document.getElementById('cat-tbody'); 
            if (!tbody) return;
            
            const filtered = allCategories.filter(c=>!q||c.name.toLowerCase().includes(q.toLowerCase()));
            const rows = filtered.map(c=>`<tr><td>${c.name}</td><td>
                    <button class="settings-btn btn-edit" data-id="${c.id}">Edit</button>
                    <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${c.id}">Delete</button>
                </td></tr>`).join('');
            tbody.innerHTML = rows || `<tr><td colspan="2"><div class="table-placeholder-box">No categories found</div></td></tr>`;
        };

        // Setup real-time listener for categories from Firebase
        if (window.firebaseAPI && window.firebaseAPI.listenToCategories) {
            currentListenerId = window.firebaseAPI.listenToCategories((categories) => {
                console.log('📦 Categories updated:', categories);
                allCategories = categories;
                render(document.getElementById('cat-search')?.value || '');
            });
        } else {
            console.error('❌ firebaseAPI not available');
        }

        const modal = document.getElementById('cat-modal');
        const form = document.getElementById('cat-form');
        const title = document.getElementById('cat-form-title');
        
        const openModal = (data)=>{
            if(!modal) return; 
            modal.style.display='flex';
            title.textContent = data? 'Edit Category' : 'Add Category';
            
            // Re-enable all form inputs before resetting
            Array.from(form.elements).forEach(el => {
                if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
                    el.disabled = false;
                }
            });
            
            form.reset();
            if (data) { 
                form.elements['id'].value=data.id; 
                form.elements['name'].value=data.name; 
            }
        };
        
        const closeModal = ()=>{ 
            if(modal) modal.style.display='none'; 
        };

        document.getElementById('btn-add-cat')?.addEventListener('click',()=>openModal());
        document.getElementById('cat-cancel')?.addEventListener('click', closeModal);
        modal?.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); });
        
        document.getElementById('cat-form')?.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const categoryId = form.elements['id'].value;
            const categoryData = {
                name: form.elements['name'].value.trim(),
                image: '',
                isFeatured: false,
                parentId: null
            };

            try {
                if (categoryId) {
                    // Update existing category
                    await window.firebaseAPI.updateCategory(categoryId, categoryData);
                    console.log('✅ Category updated');
                } else {
                    // Add new category
                    await window.firebaseAPI.addCategory(categoryData);
                    console.log('✅ Category added');
                }
                closeModal();
            } catch (error) {
                console.error('❌ Error saving category:', error);
                alert('Error saving category: ' + error.message);
            }
        });

        const catSearch = document.getElementById('cat-search');
        console.log('🔍 Category search element found:', catSearch ? 'YES' : 'NO');
        if (catSearch) {
            console.log('✅ Attaching category search event listener');
            catSearch.addEventListener('input', (e) => {
                console.log('🔎 Category search input changed:', e.target.value);
                render(e.target.value);
            });
        } else {
            console.warn('⚠️ Category search element not found');
        }
        
        document.getElementById('cat-tbody')?.addEventListener('click', async (e)=>{
            const t=e.target;
            if(t.classList.contains('btn-edit')){
                const id=t.getAttribute('data-id');
                const c=allCategories.find(x=>x.id===id);
                if(c) openModal(c);
            } else if(t.classList.contains('btn-del')){
                const id=t.getAttribute('data-id');
                const cat=allCategories.find(x=>x.id===id);
                if(!cat) return;
                
                if(confirm(`Delete category "${cat.name}"? This will also archive all products under this category.`)){
                    try {
                        // Get all products under this category
                        const productsToArchive = await window.firebaseAPI.getProductsByCategory(id);
                        console.log(`📦 Found ${productsToArchive.length} products to archive`);
                        
                        // Archive all products under this category
                        const arch = lsGet(ARCHIVE_KEY, []);
                        productsToArchive.forEach(item => {
                            arch.unshift({ 
                                id: item.id,
                                sku: item.sku || '',
                                name: item.title || '',
                                category: cat.name || '',
                                categoryId: cat.id,
                                qty: item.stock || 0,
                                price: item.price || 0,
                                archivedAt: new Date().toISOString(),
                                categoryDesc: '',
                                // Store original product data for restore
                                originalData: item
                            });
                        });
                        lsSet(ARCHIVE_KEY, arch);
                        
                        // Archive the category
                        const catArch = lsGet(CATEGORY_ARCHIVE_KEY, []);
                        catArch.unshift({
                            id: cat.id,
                            name: cat.name,
                            image: cat.image || '',
                            isFeatured: cat.isFeatured || false,
                            parentId: cat.parentId || null,
                            archivedAt: new Date().toISOString(),
                            productCount: productsToArchive.length
                        });
                        lsSet(CATEGORY_ARCHIVE_KEY, catArch);
                        
                        // Delete all products from Firebase
                        for (const product of productsToArchive) {
                            await window.firebaseAPI.deleteProduct(product.id);
                        }
                        
                        // Delete category from Firebase
                        await window.firebaseAPI.deleteCategory(id);
                        console.log('✅ Category and products deleted and archived');
                        alert(`Category "${cat.name}" and ${productsToArchive.length} product(s) archived successfully!`);
                    } catch (error) {
                        console.error('❌ Error deleting category:', error);
                        alert('Error deleting category: ' + error.message);
                    }
                }
            }
        });
    },
    users: () => {
        let allUsers = [];
        let currentListenerId = null;

        const render = () => {
            const tbody = document.getElementById('usr-tbody');
            if (!tbody) return;
            
            if (allUsers.length === 0) {
                tbody.innerHTML = `<tr><td colspan="4"><div class="table-placeholder-box">No users found. Users will appear here when they sign up on mobile app.</div></td></tr>`;
                return;
            }

            const rows = allUsers.map(u => {
                const createdDate = u.createdAt?.toDate ? u.createdAt.toDate().toLocaleDateString() : 'N/A';
                const role = u.role || 'user';
                const status = u.isProfileActive ? '✅ Active' : '❌ Inactive';
                const verified = u.isEmailVerified ? '✅' : '❌';
                
                return `<tr>
                    <td>
                        <div style="font-weight:600;">${u.fullName || 'No Name'}</div>
                        <div style="color:var(--text-muted);font-size:12px;">${u.email}</div>
                        <div style="color:var(--text-muted);font-size:11px;">@${u.username || 'no-username'}</div>
                    </td>
                    <td>${u.phoneNumber || 'N/A'}</td>
                    <td>
                        <span style="text-transform:capitalize;padding:4px 8px;border-radius:4px;background:${role === 'admin' ? '#e3f2fd' : '#f5f5f5'};color:${role === 'admin' ? '#1976d2' : '#666'};font-size:12px;font-weight:600;">${role}</span>
                    </td>
                    <td style="font-size:12px;">
                        <div>Email: ${verified}</div>
                        <div>${status}</div>
                    </td>
                    <td style="font-size:11px;color:var(--text-muted);">${createdDate}</td>
                    <td>
                        <button class="settings-btn btn-edit" data-id="${u.id}">Edit</button>
                        <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${u.id}">Delete</button>
                    </td>
                </tr>`;
            }).join('');
            
            tbody.innerHTML = rows;
        };

        // Setup real-time listener for users from Firebase
        if (window.firebaseAPI && window.firebaseAPI.listenToUsers) {
            currentListenerId = window.firebaseAPI.listenToUsers((users) => {
                console.log('📦 Users updated from Firebase:', users.length);
                allUsers = users;
                render();
            });
        } else {
            console.error('❌ firebaseAPI not available for users');
        }

        const showForm=(data)=>{ 
            const card=document.getElementById('usr-form-card'); 
            const form=document.getElementById('usr-form'); 
            const title=document.getElementById('usr-form-title'); 
            card.style.display='block'; 
            title.textContent=data?'Edit User':'View User Details'; 
            
            // Re-enable all form inputs before resetting
            Array.from(form.elements).forEach(el => {
                if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
                    el.disabled = false;
                }
            });
            
            form.reset(); 
            if(data){ 
                form.elements['id'].value=data.id; 
                form.elements['name'].value=data.fullName || data.name || ''; 
                form.elements['email'].value=data.email || '';
                form.elements['phone'].value=data.phoneNumber || '';
                form.elements['role'].value=data.role || 'user'; 
                form.elements['username'].value=data.username||''; 
            } 
        };
        
        const hideForm=()=>{ 
            const card=document.getElementById('usr-form-card'); 
            if(card) card.style.display='none'; 
        };
        
        document.getElementById('usr-cancel')?.addEventListener('click', hideForm);
        
        document.getElementById('usr-form')?.addEventListener('submit', async (e)=>{
            e.preventDefault(); 
            const f=e.target;
            const userId = f.elements['id'].value;
            
            if (!userId) {
                alert('Cannot update user: User ID missing');
                return;
            }
            
            const userData = {
                fullName: f.elements['name'].value.trim(),
                email: f.elements['email'].value.trim(),
                phoneNumber: f.elements['phone'].value.trim(),
                role: f.elements['role'].value,
                username: f.elements['username'].value.trim()
            };
            
            try {
                await window.firebaseAPI.updateUser(userId, userData);
                alert('User updated successfully!');
                hideForm();
            } catch (error) {
                console.error('Error updating user:', error);
                alert('Error updating user: ' + error.message);
            }
        });
        
        document.getElementById('usr-tbody')?.addEventListener('click', async (e)=>{
            const t=e.target; 
            if(t.classList.contains('btn-edit')){
                const id=t.getAttribute('data-id'); 
                const u=allUsers.find(x=>x.id===id); 
                if(u) showForm(u);
            } else if(t.classList.contains('btn-del')){
                const id=t.getAttribute('data-id'); 
                if(confirm('Delete this user?\n\nWarning: This will permanently delete the user from Firebase.')){
                    try {
                        await window.firebaseAPI.deleteUser(id);
                        alert('User deleted successfully!');
                    } catch (error) {
                        console.error('Error deleting user:', error);
                        alert('Error deleting user: ' + error.message);
                    }
                }
            }
        });
        
        render();
    },
    orders: () => {
        console.log('🎯 ORDERS PAGE INIT FUNCTION CALLED!');
        let currentListenerId = null;
        let allOrders = [];
        let currentFilter = 'all';

        const tbody = document.getElementById('orders-tbody');
        const countBadge = document.getElementById('order-count-badge');
        console.log('📋 tbody element:', tbody ? 'Found' : 'NOT FOUND');
        console.log('🏷️ countBadge element:', countBadge ? 'Found' : 'NOT FOUND');
        
        // Helper: Get status badge HTML
        const getStatusBadge = (status) => {
            const s = status.toLowerCase();
            return `<span class="status-badge status-${s}">${status}</span>`;
        };

        // Helper: Get action buttons based on status
        const getActionButtons = (order) => {
            const status = order.status.toLowerCase();
            let buttons = '';
            
            console.log('🔧 Generating buttons for order ID:', order.id, 'Status:', status);
            
            if (!order.id) {
                console.error('❌ ORDER ID IS MISSING!', order);
                return '<span style="color:red;">Error: Order ID missing</span>';
            }
            
            if (status === 'pending') {
                buttons = `<button class="new-orders-btn btn-process" data-id="${order.id}" style="background:#2196F3;padding:6px 12px;margin-right:4px;">Process</button>`;
                buttons += `<button class="settings-btn btn-cancel-order" data-id="${order.id}" style="background:#f44336;color:white;padding:6px 12px;">Cancel</button>`;
                console.log('✅ Generated pending buttons with data-id:', order.id);
                console.log('📝 Button HTML preview:', buttons.substring(0, 150));
            } else if (status === 'processing') {
                buttons = `<button class="new-orders-btn btn-ship" data-id="${order.id}" style="background:#9C27B0;padding:6px 12px;">Ship Order</button>`;
                console.log('✅ Generated processing button with data-id:', order.id);
            } else if (status === 'shipped') {
                buttons = `<button class="new-orders-btn btn-deliver" data-id="${order.id}" style="background:#4CAF50;padding:6px 12px;">Mark as Delivered</button>`;
                console.log('✅ Generated shipped button with data-id:', order.id);
            } else if (status === 'delivered') {
                buttons = `<span style="color:#999;font-size:12px;">✅ Order Delivered</span>`;
            } else if (status === 'cancelled') {
                buttons = `<span style="color:#999;font-size:12px;">❌ Order Cancelled</span>`;
            }
            
            return buttons;
        };

        const formatOrderDate = (dateVal) => {
            if (!dateVal) return 'N/A';
            try {
                let d = null;
                if (typeof dateVal === 'object') {
                    if (typeof dateVal.toDate === 'function') {
                        d = dateVal.toDate();
                    } else if ('seconds' in dateVal && typeof dateVal.seconds === 'number') {
                        d = new Date(dateVal.seconds * 1000);
                    } else {
                        d = new Date(dateVal);
                    }
                } else if (typeof dateVal === 'string') {
                    let s = dateVal.trim();
                    if (/^\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}/.test(s)) {
                        s = s.replace(' ', 'T');
                    }
                    s = s.replace(/(\.\d{3})\d+$/, '$1');
                    const parsed = new Date(s);
                    if (!isNaN(parsed)) {
                        d = parsed;
                    } else {
                        const num = Number(s);
                        if (!isNaN(num)) d = new Date(num);
                    }
                } else if (typeof dateVal === 'number') {
                    d = new Date(dateVal);
                }
                if (!d || isNaN(d)) return 'N/A';
                return d.toLocaleString('en-PH', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit', hour12: true, timeZone: 'Asia/Manila' });
            } catch (e) {
                return 'N/A';
            }
        };

        // Render orders table
        const renderOrders = (orders) => {
            if (!tbody) return;
            
            allOrders = orders;
            
            // Filter orders
            let filtered = orders;
            if (currentFilter !== 'all') {
                filtered = orders.filter(o => o.status.toLowerCase() === currentFilter);
            }

            // Update count badge
            if (countBadge) {
                countBadge.textContent = `${filtered.length} Order${filtered.length !== 1 ? 's' : ''}`;
            }

            if (filtered.length === 0) {
                tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:40px;color:#999;">No ${currentFilter === 'all' ? '' : currentFilter} orders found</td></tr>`;
                return;
            }

            const rows = filtered.map(order => {
                const itemCount = order.items ? order.items.length : 0;
                const totalItems = order.items ? order.items.reduce((sum, item) => sum + (item.quantity || 0), 0) : 0;
                const userName = order.deliveryAddress?.name || 'N/A';
                const shortId = order.id.substring(0, 8);
                
                return `
                    <tr>
                        <td title="${order.id}">${shortId}...</td>
                        <td>${userName}</td>
                        <td>${totalItems} item${totalItems !== 1 ? 's' : ''} (${itemCount} type${itemCount !== 1 ? 's' : ''})</td>
                        <td style="font-weight:600;">₱${Number(order.totalAmount || 0).toFixed(2)}</td>
                        <td>${formatOrderDate(order.orderDate)}</td>
                        <td>${getStatusBadge(order.status)}</td>
                        <td>${getActionButtons(order)}</td>
                    </tr>
                `;
            }).join('');

            tbody.innerHTML = rows;
            console.log('✅ Rendered', filtered.length, 'orders with buttons');
        };

        // Handle action buttons
        const handleActions = async (e) => {
            // Find the button element (in case user clicked on text inside button)
            const target = e.target.closest('button');
            
            // If not a button, ignore
            if (!target) {
                console.log('Not a button click, ignoring...');
                return;
            }
            
            const orderId = target.getAttribute('data-id');
            
            console.log('🖱️ Button clicked:', target.className);
            console.log('🔍 Button outerHTML:', target.outerHTML);
            console.log('🆔 Order ID from data-id:', orderId);
            console.log('🔍 All attributes:', {
                id: target.id,
                'data-id': target.getAttribute('data-id'),
                className: target.className,
                textContent: target.textContent
            });
            
            if (!orderId) {
                console.error('❌ No order ID found on button!');
                console.error('Button HTML:', target.outerHTML);
                console.error('⚠️ THIS SHOULD NOT HAPPEN! Check button generation above.');
                return;
            }

            // Check if firebaseAPI is available
            if (!window.firebaseAPI || !window.firebaseAPI.updateOrderStatus) {
                alert('Firebase API not available. Please refresh the page.');
                console.error('❌ Firebase API not available');
                return;
            }

            try {
                let confirmMessage = '';
                let newStatus = '';
                
                if (target.classList.contains('btn-process')) {
                    confirmMessage = '🔄 Start processing this order?\n\n⚠️ User will NOT be able to cancel after this.';
                    newStatus = 'processing';
                } else if (target.classList.contains('btn-ship')) {
                    confirmMessage = '📦 Mark this order as SHIPPED?\n\nOrder will be out for delivery.';
                    newStatus = 'shipped';
                } else if (target.classList.contains('btn-deliver')) {
                    confirmMessage = '✅ Mark this order as DELIVERED?\n\nThis means order was successfully received by customer.';
                    newStatus = 'delivered';
                } else if (target.classList.contains('btn-cancel-order')) {
                    confirmMessage = '❌ Cancel this order?\n\n⚠️ This action cannot be undone.';
                    newStatus = 'cancelled';
                } else {
                    console.log('Not an action button');
                    return;
                }

                if (confirm(confirmMessage)) {
                    // Disable button to prevent double-click
                    target.disabled = true;
                    target.textContent = 'Processing...';
                    
                    console.log(`📤 Updating order ${orderId} to ${newStatus}...`);
                    const result = await window.firebaseAPI.updateOrderStatus(orderId, newStatus);
                    console.log('✅ Order updated successfully:', result);
                    
                    // Show success message
                    alert(`✅ Order updated to ${newStatus.toUpperCase()} successfully!`);
                } else {
                    console.log('❌ User cancelled the action');
                }
            } catch (error) {
                console.error('❌ Error updating order:', error);
                alert('Failed to update order:\n' + error.message);
                
                // Re-enable button on error
                target.disabled = false;
                if (target.classList.contains('btn-process')) {
                    target.textContent = 'Process';
                } else if (target.classList.contains('btn-ship')) {
                    target.textContent = 'Ship Order';
                } else if (target.classList.contains('btn-deliver')) {
                    target.textContent = 'Mark as Delivered';
                } else if (target.classList.contains('btn-cancel-order')) {
                    target.textContent = 'Cancel';
                }
            }
        };

        // Attach event listener for actions FIRST (before any rendering)
        if (tbody) {
            tbody.addEventListener('click', handleActions);
            console.log('✅ Event listener attached to tbody');
        } else {
            console.error('❌ tbody not found!');
        }

        // Setup filter buttons
        const filterButtons = document.querySelectorAll('.order-filter-btn');
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active state
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Update filter and re-render
                currentFilter = btn.getAttribute('data-status');
                renderOrders(allOrders);
            });
        });
        
        // Check if navigated from dashboard with pending filter
        const highlightFlag = localStorage.getItem('order_highlight');
        if (highlightFlag === 'pending') {
            // Automatically select pending filter
            currentFilter = 'pending';
            filterButtons.forEach(b => {
                if (b.getAttribute('data-status') === 'pending') {
                    b.classList.add('active');
                } else {
                    b.classList.remove('active');
                }
            });
            localStorage.removeItem('order_highlight');
        }

        // Setup real-time listener
        if (window.firebaseAPI && window.firebaseAPI.listenToOrders) {
            try {
                console.log('Setting up real-time order listener...');
                currentListenerId = window.firebaseAPI.listenToOrders((orders) => {
                    console.log('Orders updated:', orders.length, 'orders');
                    renderOrders(orders);
                });
                console.log('Listener ID:', currentListenerId);
            } catch (error) {
                console.error('Error setting up order listener:', error);
                tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:40px;color:#f44336;">Error: ${error.message}</td></tr>`;
            }
        } else {
            console.error('Firebase API not available');
            tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;padding:40px;color:#f44336;">Firebase API not initialized</td></tr>`;
        }

        // Cleanup on page change
        return () => {
            if (currentListenerId && window.firebaseAPI?.unsubscribeListener) {
                window.firebaseAPI.unsubscribeListener(currentListenerId);
                console.log('Unsubscribed from orders listener');
            }
        };
    },
    archive: () => {
        const catTbody = document.getElementById('arch-cat-tbody');
        const prodTbody = document.getElementById('arch-tbody');
        if (!catTbody || !prodTbody) return;
        
        const renderCategories = () => {
            const catArch = lsGet(CATEGORY_ARCHIVE_KEY, []);
            const rows = catArch.map(cat => `<tr>
                <td>${new Date(cat.archivedAt).toLocaleString()}</td>
                <td><strong>${cat.name}</strong></td>
                <td>${cat.productCount || 0}</td>
                <td>
                    <button class="settings-btn btn-restore-cat" data-id="${cat.id}">Restore</button>
                    <button class="new-orders-btn btn-del-cat" style="background:#dc3545;" data-id="${cat.id}">Delete</button>
                </td>
            </tr>`).join('');
            catTbody.innerHTML = rows || `<tr><td colspan="4"><div class="table-placeholder-box">No archived categories</div></td></tr>`;
        };
        
        const renderProducts = () => {
            const rows = lsGet(ARCHIVE_KEY, []).map(a => `<tr>
                <td>${new Date(a.archivedAt).toLocaleString()}</td>
                <td>${a.sku || 'N/A'}</td>
                <td>${a.name}</td>
                <td>${a.category || ''}</td>
                <td>${a.qty}</td>
                <td>${Number(a.price).toFixed(2)}</td>
                <td>
                    <button class="settings-btn btn-restore" data-id="${a.id}">Restore</button>
                    <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${a.id}">Delete</button>
                </td>
            </tr>`).join('');
            prodTbody.innerHTML = rows || `<tr><td colspan="7"><div class="table-placeholder-box">No archived products</div></td></tr>`;
        };
        
        // Handle category restore/delete
        catTbody.addEventListener('click', async (e) => {
            const t = e.target;
            const id = t.getAttribute?.('data-id');
            if (!id) return;
            
            if (t.classList.contains('btn-restore-cat')) {
                const catArch = lsGet(CATEGORY_ARCHIVE_KEY, []);
                const idx = catArch.findIndex(x => x.id === id);
                if (idx >= 0) {
                    const [category] = catArch.splice(idx, 1);
                    
                    try {
                        // Restore category to Firebase
                        await window.firebaseAPI.addCategory({
                            name: category.name,
                            image: category.image || '',
                            isFeatured: category.isFeatured || false,
                            parentId: category.parentId || null
                        });
                        
                        // Restore all products under this category
                        const prodArch = lsGet(ARCHIVE_KEY, []);
                        const productsToRestore = prodArch.filter(p => p.categoryId === id);
                        
                        for (const product of productsToRestore) {
                            if (product.originalData) {
                                await window.firebaseAPI.addProduct(product.originalData);
                            } else {
                                // Fallback if originalData not available
                                await window.firebaseAPI.addProduct({
                                    title: product.name,
                                    categoryId: id,
                                    stock: product.qty || 0,
                                    price: product.price || 0,
                                    sku: product.sku || '',
                                    thumbnail: '',
                                    productType: 'single',
                                    description: '',
                                    isFeatured: false,
                                    salePrice: null,
                                    images: [],
                                    date: new Date().toISOString()
                                });
                            }
                        }
                        
                        // Remove restored products from archive
                        const updatedProdArch = prodArch.filter(p => p.categoryId !== id);
                        lsSet(ARCHIVE_KEY, updatedProdArch);
                        
                        // Remove category from archive
                        lsSet(CATEGORY_ARCHIVE_KEY, catArch);
                        
                        renderCategories();
                        renderProducts();
                        alert(`Category "${category.name}" and ${productsToRestore.length} product(s) restored successfully!`);
                    } catch (error) {
                        console.error('Error restoring category:', error);
                        alert('Error restoring category: ' + error.message);
                    }
                }
            } else if (t.classList.contains('btn-del-cat')) {
                if (confirm('Permanently delete this archived category and all its products?')) {
                    const catArch = lsGet(CATEGORY_ARCHIVE_KEY, []);
                    const category = catArch.find(x => x.id === id);
                    
                    // Remove category
                    lsSet(CATEGORY_ARCHIVE_KEY, catArch.filter(x => x.id !== id));
                    
                    // Remove all products under this category
                    const prodArch = lsGet(ARCHIVE_KEY, []);
                    lsSet(ARCHIVE_KEY, prodArch.filter(p => p.categoryId !== id));
                    
                    renderCategories();
                    renderProducts();
                    alert(`Category and all its products permanently deleted.`);
                }
            }
        });
        
        // Handle product restore/delete
        prodTbody.addEventListener('click', async (e) => {
            const t = e.target;
            const id = t.getAttribute?.('data-id');
            if (!id) return;
            
            if (t.classList.contains('btn-restore')) {
                const arch = lsGet(ARCHIVE_KEY, []);
                const idx = arch.findIndex(x => x.id === id);
                if (idx >= 0) {
                    const [item] = arch.splice(idx, 1);
                    
                    try {
                        // Check if category exists, if not restore it first
                        let categoryId = item.categoryId;
                        if (categoryId) {
                            const categories = await window.firebaseAPI.getCategories();
                            const catExists = categories.some(c => c.id === categoryId);
                            
                            if (!catExists) {
                                // Check if category is in archive
                                const catArch = lsGet(CATEGORY_ARCHIVE_KEY, []);
                                const archivedCat = catArch.find(c => c.id === categoryId);
                                
                                if (archivedCat) {
                                    // Restore the category
                                    const result = await window.firebaseAPI.addCategory({
                                        name: archivedCat.name,
                                        image: archivedCat.image || '',
                                        isFeatured: archivedCat.isFeatured || false,
                                        parentId: archivedCat.parentId || null
                                    });
                                    categoryId = result.id;
                                    
                                    // Remove from category archive
                                    lsSet(CATEGORY_ARCHIVE_KEY, catArch.filter(c => c.id !== archivedCat.id));
                                    renderCategories();
                                } else {
                                    // Create new category
                                    const result = await window.firebaseAPI.addCategory({
                                        name: item.category || 'Others',
                                        image: '',
                                        isFeatured: false,
                                        parentId: null
                                    });
                                    categoryId = result.id;
                                }
                            }
                        }
                        
                        // Restore product to Firebase
                        if (item.originalData) {
                            await window.firebaseAPI.addProduct({
                                ...item.originalData,
                                categoryId: categoryId
                            });
                        } else {
                            await window.firebaseAPI.addProduct({
                                title: item.name,
                                categoryId: categoryId,
                                stock: item.qty || 0,
                                price: item.price || 0,
                                sku: item.sku || '',
                                thumbnail: '',
                                productType: 'single',
                                description: '',
                                isFeatured: false,
                                salePrice: null,
                                images: [],
                                date: new Date().toISOString()
                            });
                        }
                        
                        lsSet(ARCHIVE_KEY, arch);
                        renderProducts();
                        alert('Product restored successfully!');
                    } catch (error) {
                        console.error('Error restoring product:', error);
                        alert('Error restoring product: ' + error.message);
                    }
                }
            } else if (t.classList.contains('btn-del')) {
                if (confirm('Permanently delete this archived product?')) {
                    lsSet(ARCHIVE_KEY, lsGet(ARCHIVE_KEY, []).filter(x => x.id !== id));
                    renderProducts();
                }
            }
        });
        
        renderCategories();
        renderProducts();
    },
    reports: () => {
        // Export CSV: export report based on last interacted section (inventory/sales)
        document.getElementById('btn-export-csv')?.addEventListener('click', ()=>{
            const last = localStorage.getItem('report_focus_section');
            let table = null;
            if (last === 'sales') {
                table = document.querySelector('#sales-view table') || document.querySelector('#rep-table');
            } else if (last === 'inventory') {
                table = document.querySelector('#rep-table') || document.querySelector('#sales-view table');
            } else {
                // no focus; prefer inventory then sales
                table = document.querySelector('#rep-table') || document.querySelector('#sales-view table');
            }
            if (!table) { exportInventoryCSV(); return; }
            const rows = Array.from(table.querySelectorAll('tr')).map(tr=>Array.from(tr.children).map(td=>`"${String(td.textContent||'').replace(/"/g,'""')}"`).join(','));
            const csv = rows.join('\n');
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a'); a.href=url; a.download='report.csv'; a.click(); URL.revokeObjectURL(url);
        });

        // Store Firebase data
        let items = [];
        let orders = [];
        let categories = [];
        const { low } = getSettings();
        const soonDays = 30; const now = Date.now(); const soonMs = soonDays*24*60*60*1000;

        // Inventory report renderer
        const invHead = document.getElementById('rep-thead');
        const invBody = document.getElementById('rep-tbody');
        const invSel = document.getElementById('inv-report-type');
        
        const renderInv = (type)=>{
            if (!invHead || !invBody) return;
            let rows='';
            if (type==='current'){
                invHead.innerHTML = '<tr><th>Product Name</th><th>Category</th><th>Current Stock</th><th>Minimum Level</th><th>Status</th></tr>';
                rows = items.map(i=>{
                    const stock = Number(i.stock || 0);
                    const status = stock<=0? 'Out of Stock' : (stock<=Number(low)? 'Low Stock' : 'OK');
                    const catName = categories.find(c => c.id === i.categoryId)?.name || 'N/A';
                    return `<tr><td>${i.title || i.name || 'N/A'}</td><td>${catName}</td><td>${stock}</td><td>${low}</td><td>${status}</td></tr>`;
                }).join('');
            } else if (type==='low'){
                invHead.innerHTML = '<tr><th>Product Name</th><th>Category</th><th>Current Stock</th><th>Minimum Level</th></tr>';
                rows = items.filter(i=>Number(i.stock||0)<=Number(low)).map(i=>{
                    const catName = categories.find(c => c.id === i.categoryId)?.name || 'N/A';
                    return `<tr><td>${i.title || i.name || 'N/A'}</td><td>${catName}</td><td>${i.stock||0}</td><td>${low}</td></tr>`;
                }).join('');
            } else if (type==='out'){
                invHead.innerHTML = '<tr><th>Product Name</th><th>Category</th><th>Status</th></tr>';
                rows = items.filter(i=>Number(i.stock||0)<=0).map(i=>{
                    const catName = categories.find(c => c.id === i.categoryId)?.name || 'N/A';
                    return `<tr><td>${i.title || i.name || 'N/A'}</td><td>${catName}</td><td>Out of Stock</td></tr>`;
                }).join('');
            } else if (type==='expire'){
                invHead.innerHTML = '<tr><th>Product Name</th><th>Category</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr>';
                rows = items.filter(i=>i.date).map(i=>{
                    const t=new Date(i.date).getTime(); const days=Math.ceil(((t-now)/(24*60*60*1000)));
                    const status = t<now? 'Expired' : (t<=now+soonMs? 'Expiring Soon' : 'OK');
                    const catName = categories.find(c => c.id === i.categoryId)?.name || 'N/A';
                    return `<tr><td>${i.title || i.name || 'N/A'}</td><td>${catName}</td><td>${new Date(i.date).toLocaleDateString()}</td><td>${isNaN(days)?'':days}</td><td>${status}</td></tr>`;
                }).join('');
            } else if (type==='movement'){
                invHead.innerHTML = '<tr><th>Date</th><th>Product</th><th>Qty</th><th>Type</th><th>Reference</th></tr>';
                rows = orders.flatMap(o=>(o.items||[]).map(item=>{
                    const orderDate = o.orderDate ? new Date(o.orderDate).toLocaleString() : 'N/A';
                    const productName = item.productName || item.title || item.name || 'N/A';
                    return `<tr><td>${orderDate}</td><td>${productName}</td><td>${item.quantity||0}</td><td>OUT</td><td>${o.id||''}</td></tr>`;
                })).join('');
            }
            invBody.innerHTML = rows || '<tr><td colspan="6"><div class="table-placeholder-box">No data available</div></td></tr>';
        };
        
        invSel?.addEventListener('change', e=>{ localStorage.setItem('report_focus_section','inventory'); renderInv(e.target.value); });

        // Sales reports renderer
        const salesSel = document.getElementById('sales-report-type');
        const salesView = document.getElementById('sales-view');
        
        const renderSales = (type)=>{
            if(!salesView) return;
            const byDay = {};
            const byMonth = Array.from({length:12},()=>0);
            const byProd = new Map();
            const byCat = new Map();
            
            // Filter only DELIVERED orders for sales calculation
            const deliveredOrders = orders.filter(o => 
                (o.status || '').toLowerCase() === 'delivered' ||
                (o.status || '').toLowerCase() === 'complete' ||
                (o.status || '').toLowerCase() === 'completed'
            );
            
            console.log(`📊 Calculating sales from ${deliveredOrders.length} delivered orders (out of ${orders.length} total)`);
            
            let totalSalesAmount = 0;
            for(const o of deliveredOrders){
                const d=new Date(o.orderDate||Date.now());
                const dayKey=d.toISOString().slice(0,10);
                const orderTotal = Number(o.totalPrice || o.totalAmount || o.total || 0);
                totalSalesAmount += orderTotal;
                console.log(`  Order ${o.id?.substring(0,8)}: ₱${orderTotal} (status: ${o.status}, date: ${dayKey})`);
                byDay[dayKey]=(byDay[dayKey]||0)+orderTotal;
                byMonth[d.getMonth()]+=orderTotal;
                
                for(const item of (o.items||[])){
                    const prodName = item.productName || item.title || item.name || 'Unknown';
                    byProd.set(prodName, (byProd.get(prodName)||0)+Number(item.quantity||0));
                    
                    const product = items.find(p => p.id === item.productId);
                    const catId = product?.categoryId || '';
                    const cat = categories.find(c => c.id === catId)?.name || 'Uncategorized';
                    byCat.set(cat, (byCat.get(cat)||0)+Number(item.quantity||0));
                }
            }
            
            console.log(`💰 Total Sales Calculated: ₱${totalSalesAmount.toFixed(2)} from ${deliveredOrders.length} delivered orders`);
            
            if(type==='daily'){
                const rows=Object.entries(byDay).sort((a,b)=>a[0]<b[0]?-1:1).map(([d,v])=>`<tr><td>${d}</td><td>${currency(v)}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Date</th><th>Total Sales</th></tr></thead><tbody>${rows||'<tr><td colspan="2">No data</td></tr>'}</tbody></table>`;
            } else if(type==='weekly'){
                const byWeek=new Map();
                for(const [d,v] of Object.entries(byDay)){
                    const dt=new Date(d); const oneJan=new Date(dt.getFullYear(),0,1); const week=Math.ceil((((dt-oneJan)/86400000)+oneJan.getDay()+1)/7);
                    const key=`${dt.getFullYear()}-W${week}`; byWeek.set(key,(byWeek.get(key)||0)+v);
                }
                const rows=Array.from(byWeek.entries()).sort().map(([w,v])=>`<tr><td>${w}</td><td>${currency(v)}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Week</th><th>Total Sales</th></tr></thead><tbody>${rows||'<tr><td colspan="2">No data</td></tr>'}</tbody></table>`;
            } else if(type==='monthly'){
                const names=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
                const rows=byMonth.map((v,i)=>`<tr><td>${names[i]}</td><td>${currency(v)}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Month</th><th>Total Sales</th></tr></thead><tbody>${rows}</tbody></table>`;
            } else if(type==='top'){
                const rows=Array.from(byProd.entries()).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([n,q])=>`<tr><td>${n}</td><td>${q}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Product</th><th>Qty Sold</th></tr></thead><tbody>${rows||'<tr><td colspan="2">No data</td></tr>'}</tbody></table>`;
            } else if(type==='category'){
                const rows=Array.from(byCat.entries()).sort((a,b)=>b[1]-a[1]).map(([c,q])=>`<tr><td>${c}</td><td>${q}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Category</th><th>Qty Sold</th></tr></thead><tbody>${rows||'<tr><td colspan="2">No data</td></tr>'}</tbody></table>`;
            } else if(type==='cancelled'){
                const rows=orders.filter(o=>/cancel|return/i.test(o.status||'')).map(o=>{
                    const orderDate = o.orderDate ? new Date(o.orderDate).toLocaleString() : 'N/A';
                    return `<tr><td>${o.id}</td><td>${o.userName||'Online'}</td><td>${currency(o.totalPrice||0)}</td><td>${o.status||''}</td><td>${orderDate}</td></tr>`;
                }).join('');
                salesView.innerHTML = `<table><thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>${rows||'<tr><td colspan="5">No cancelled orders</td></tr>'}</tbody></table>`;
            }
        };
        
        salesSel?.addEventListener('change', e=>{ localStorage.setItem('report_focus_section','sales'); renderSales(e.target.value); });

        // Setup Firebase real-time listeners for Products, Orders, and Categories
        if (window.firebaseAPI) {
            console.log('📊 Setting up real-time listeners for reports...');
            
            // Listen to Products
            window.firebaseAPI.listenToProducts((products) => {
                console.log('📊 Products updated:', products.length);
                items = products;
                renderInv(invSel?.value||'current');
                renderSales(salesSel?.value||'daily');
            });
            
            // Listen to Orders
            window.firebaseAPI.listenToOrders((firebaseOrders) => {
                console.log('📊 Orders updated:', firebaseOrders.length);
                orders = firebaseOrders;
                renderInv(invSel?.value||'current');
                renderSales(salesSel?.value||'daily');
            });
            
            // Listen to Categories
            window.firebaseAPI.listenToCategories((firebaseCategories) => {
                console.log('📊 Categories updated:', firebaseCategories.length);
                categories = firebaseCategories;
                renderInv(invSel?.value||'current');
                renderSales(salesSel?.value||'daily');
            });
        } else {
            console.warn('⚠️ Firebase API not available, reports will be empty');
            renderInv(invSel?.value||'current');
            renderSales(salesSel?.value||'daily');
        }
        
        // Handle navigation focus from dashboard (e.g., clicking monthly sales chart)
        const reportsFocus = localStorage.getItem('reports_focus');
        if (reportsFocus === 'sales-monthly' && salesSel) {
            salesSel.value = 'monthly';
            renderSales('monthly');
            localStorage.setItem('report_focus_section', 'sales');
            localStorage.removeItem('reports_focus'); // Clear after use
            console.log('📊 Switched to monthly sales report from dashboard navigation');
        }
    },
    announcement: () => {
        let allAnnouncements = [];
        
        const render=()=>{
            const ul=document.getElementById('ann-list');
            if(!ul) return;
            const rows=allAnnouncements.map(a=>{
                const when = a.createdAt?.toDate ? a.createdAt.toDate().toLocaleString() : (a.createdAt ? new Date(a.createdAt).toLocaleString() : '');
                return `<li class="card" style="padding:12px;display:flex;justify-content:space-between;gap:10px;align-items:flex-start;">
                    <div style="flex:1;">
                        <div style="font-weight:700;font-size:16px;">${a.title}</div>
                        <div style="color:var(--text-muted);margin-top:4px;white-space:pre-wrap;">${a.msg}</div>
                        <div style="margin-top:6px;color:var(--text-muted);font-size:12px;">${when}</div>
                    </div>
                    <div style="white-space:nowrap;">
                        <button class="settings-btn btn-edit" data-id="${a.id}">Edit</button>
                        <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${a.id}">Delete</button>
                    </div>
                </li>`;
            }).join('');
            ul.innerHTML=rows || '<div class="table-placeholder-box">Loading announcements from Firebase...</div>';
        };

        // Setup Firebase real-time listener
        if (window.firebaseAPI) {
            console.log('📢 Setting up real-time announcements listener...');
            window.firebaseAPI.listenToAnnouncements((announcements) => {
                console.log('📢 Announcements updated:', announcements.length);
                allAnnouncements = announcements;
                render();
            });
        }

        const modal=document.getElementById('ann-modal');
        const form=document.getElementById('ann-form');
        const titleEl=document.getElementById('ann-form-title');
        const openModal=(data)=>{
            if(!modal) return; modal.style.display='flex';
            titleEl.textContent = data? 'Edit Announcement' : 'Add Announcement';
            
            // Re-enable all form inputs before resetting
            Array.from(form.elements).forEach(el => {
                if (el.tagName === 'INPUT' || el.tagName === 'SELECT' || el.tagName === 'TEXTAREA') {
                    el.disabled = false;
                }
            });
            
            form.reset();
            if(data){ form.elements['id'].value=data.id; form.elements['title'].value=data.title; form.elements['msg'].value=data.msg; }
        };
        const closeModal=()=>{ if(modal) modal.style.display='none'; };
        document.getElementById('btn-add-ann')?.addEventListener('click',()=>openModal());
        document.getElementById('ann-cancel')?.addEventListener('click', closeModal);
        modal?.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); });
        document.getElementById('ann-form')?.addEventListener('submit',async (e)=>{
            e.preventDefault();
            const f=e.target;
            const id = f.elements['id'].value;
            const data={ title: f.elements['title'].value.trim(), msg: f.elements['msg'].value.trim() };
            
            try {
                if(id) {
                    // Update existing announcement
                    await window.firebaseAPI.updateAnnouncement(id, data);
                    alert('Announcement updated successfully!');
                } else {
                    // Add new announcement
                    await window.firebaseAPI.addAnnouncement(data);
                    alert('Announcement added successfully!');
                }
                closeModal();
            } catch(error) {
                console.error('Error saving announcement:', error);
                alert('Error saving announcement: ' + error.message);
            }
        });
        document.getElementById('ann-list')?.addEventListener('click',async (e)=>{
            const t=e.target;
            if(t.classList.contains('btn-edit')){
                const id=t.getAttribute('data-id');
                const a=allAnnouncements.find(x=>x.id===id);
                if(a) openModal(a);
            } else if(t.classList.contains('btn-del')){
                const id=t.getAttribute('data-id');
                if(confirm('Delete this announcement?')){
                    try {
                        await window.firebaseAPI.deleteAnnouncement(id);
                        alert('Announcement deleted successfully!');
                    } catch(error) {
                        console.error('Error deleting announcement:', error);
                        alert('Error deleting announcement: ' + error.message);
                    }
                }
            }
        });
        render();
    },
    prescriptions: () => {
        let allPrescriptions = [];
        let currentFilter = 'all';
        
        const render = (filterStatus = 'all') => {
            currentFilter = filterStatus;
            const tbody = document.getElementById('prescriptions-tbody');
            const badge = document.getElementById('prescription-count-badge');
            
            if (!tbody) return;
            
            // Filter prescriptions
            const filtered = filterStatus === 'all' 
                ? allPrescriptions 
                : allPrescriptions.filter(p => (p.status || 'pending').toLowerCase() === filterStatus);
            
            // Update badge
            if (badge) {
                badge.textContent = `${filtered.length} Prescription${filtered.length !== 1 ? 's' : ''}`;
            }
            
            // Render table rows
            if (filtered.length === 0) {
                tbody.innerHTML = `<tr><td colspan="6" style="text-align:center;padding:40px;color:#999;">No ${filterStatus === 'all' ? '' : filterStatus + ' '}prescriptions found</td></tr>`;
                return;
            }
            
            const rows = filtered.map(p => {
                const submittedDate = p.submittedAt?.toDate ? p.submittedAt.toDate().toLocaleString() : (p.submittedAt ? new Date(p.submittedAt).toLocaleString() : 'N/A');
                const status = (p.status || 'pending').toLowerCase();
                const statusClass = `status-${status}`;
                const fileName = p.fileName || 'prescription.jpg';
                const fileExt = fileName.split('.').pop().toLowerCase();
                const isPDF = fileExt === 'pdf';
                
                // Determine source: check 'source' field first, then fallback to checking data structure
                // Website uploads have 'fileData' (base64), Mobile uploads have 'imageUrl' (ImgBB URL)
                let source = p.source ? p.source.toLowerCase() : null;
                if (!source) {
                    // Fallback: if no source field, detect by data structure
                    source = p.fileData ? 'website' : 'mobile';
                }
                const isFromWebsite = source === 'website';
                const isFromMobile = source === 'mobile';
                
                // Source badge with icon
                const sourceBadge = isFromWebsite 
                    ? '<span style="background:#17a2b8;color:white;padding:4px 8px;border-radius:12px;font-size:11px;font-weight:600;"><i class="fa-solid fa-globe"></i> Website</span>'
                    : '<span style="background:#28a745;color:white;padding:4px 8px;border-radius:12px;font-size:11px;font-weight:600;"><i class="fa-solid fa-mobile-screen"></i> Mobile</span>';
                
                return `
                    <tr>
                        <td>${submittedDate}</td>
                        <td>
                            ${p.patientName || 'N/A'}<br>
                            <small>${sourceBadge}</small>
                        </td>
                        <td>${p.email || 'N/A'}</td>
                        <td>
                            <span style="color:#666;">
                                <i class="fa-solid fa-image"></i> ${fileName.substring(0, 20)}${fileName.length > 20 ? '...' : ''}
                            </span>
                        </td>
                        <td><span class="status-badge ${statusClass}">${status}</span></td>
                        <td style="white-space:nowrap;">
                            <button class="settings-btn btn-view-prescription" data-id="${p.id}" title="View Details" style="font-size:12px;padding:6px 10px;">
                                <i class="fa-solid fa-eye"></i> View
                            </button>
                            ${status === 'pending' ? `
                                <button class="new-orders-btn btn-verify-prescription" data-id="${p.id}" style="background:#28a745;font-size:12px;padding:6px 10px;" title="Verify Prescription">
                                    <i class="fa-solid fa-check"></i> Verify
                                </button>
                                <button class="new-orders-btn btn-decline-prescription" data-id="${p.id}" style="background:#dc3545;font-size:12px;padding:6px 10px;" title="Decline Prescription">
                                    <i class="fa-solid fa-times"></i> Decline
                                </button>
                            ` : ''}
                            <button class="new-orders-btn btn-delete-prescription" data-id="${p.id}" style="background:#6c757d;font-size:12px;padding:6px 10px;" title="Delete">
                                <i class="fa-solid fa-trash"></i> Delete
                            </button>
                            ${status === 'verified' && !p.emailSent && isFromWebsite ? `
                                <button class="new-orders-btn btn-send-verified-email" data-id="${p.id}" style="background:#007bff;font-size:12px;padding:6px 10px;" title="Send Email to Website User">
                                    <i class="fa-solid fa-envelope"></i> Send Email
                                </button>
                            ` : ''}
                            ${status === 'verified' && !p.emailSent && isFromMobile ? `
                                <button class="new-orders-btn btn-send-verified-notification" data-id="${p.id}" style="background:#28a745;font-size:12px;padding:6px 10px;" title="Send Push Notification">
                                    <i class="fa-solid fa-bell"></i> Send Notification
                                </button>
                            ` : ''}
                            ${status === 'verified' && p.emailSent ? `
                                <span style="color:#28a745;font-size:12px;font-weight:600;">
                                    <i class="fa-solid fa-check-circle"></i> ${isFromWebsite ? 'Email' : 'Notification'} Sent
                                </span>
                            ` : ''}
                            ${(status === 'declined' || status === 'cancelled') && !p.emailSent && isFromWebsite ? `
                                <button class="new-orders-btn btn-send-declined-email" data-id="${p.id}" style="background:#ffc107;color:#000;font-size:12px;padding:6px 10px;" title="Send Decline Email">
                                    <i class="fa-solid fa-envelope"></i> Send Email
                                </button>
                            ` : ''}
                            ${(status === 'declined' || status === 'cancelled') && !p.emailSent && isFromMobile ? `
                                <button class="new-orders-btn btn-send-declined-notification" data-id="${p.id}" style="background:#ffc107;color:#000;font-size:12px;padding:6px 10px;" title="Send Decline Notification">
                                    <i class="fa-solid fa-bell"></i> Send Notification
                                </button>
                            ` : ''}
                            ${(status === 'declined' || status === 'cancelled') && p.emailSent ? `
                                <span style="color:#666;font-size:12px;font-weight:600;">
                                    <i class="fa-solid fa-check-circle"></i> Email Sent
                                </span>
                            ` : ''}
                            <button class="settings-btn btn-print-prescription" data-id="${p.id}" title="Print" style="font-size:12px;padding:6px 10px;background:#17a2b8;color:white;">
                                <i class="fa-solid fa-print"></i> Print
                            </button>
                        </td>
                    </tr>
                `;
            }).join('');
            
            tbody.innerHTML = rows;
        };
        
        // Setup Firebase real-time listener
        if (window.firebaseAPI) {
            console.log('📋 Setting up real-time prescriptions listener...');
            window.firebaseAPI.listenToPrescriptions((prescriptions) => {
                console.log('📋 Prescriptions updated:', prescriptions.length);
                allPrescriptions = prescriptions;
                render(currentFilter);
            });
        }
        
        // Filter button handlers
        const filterBtns = document.querySelectorAll('.prescription-filter-btn');
        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                const status = e.target.getAttribute('data-status');
                render(status);
            });
        });
        
        // Action button handlers
        const tbody = document.getElementById('prescriptions-tbody');
        tbody?.addEventListener('click', async (e) => {
            const target = e.target.closest('button');
            if (!target) return;
            
            const prescriptionId = target.getAttribute('data-id');
            const prescription = allPrescriptions.find(p => p.id === prescriptionId);
            
            if (!prescription) return;
            
            // View prescription details
            if (target.classList.contains('btn-view-prescription')) {
                showPrescriptionDetail(prescription);
            }
            
            // Verify prescription
            else if (target.classList.contains('btn-verify-prescription')) {
                if (confirm(`Verify prescription for ${prescription.patientName}?`)) {
                    try {
                        const result = await window.firebaseAPI.updatePrescription(prescriptionId, {
                            status: 'verified',
                            processedBy: 'Admin',
                            processedAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString()
                        });
                        
                        // Show detailed success message
                        let message = '✅ Prescription verified successfully!';
                        if (result.notificationSent) {
                            message += '\n\n🔔 Push notification sent to user!';
                        } else if (result.notificationError) {
                            if (result.notificationError.includes('Website user')) {
                                message += '\n\nℹ️ Note: Website user needs to download mobile app to receive notifications.';
                            } else {
                                message += '\n\n⚠️ Notification note: ' + result.notificationError;
                            }
                        }
                        alert(message);
                    } catch (error) {
                        console.error('❌ Error verifying prescription:', error);
                        alert('Error verifying prescription: ' + error.message);
                    }
                }
            }
            
            // Decline prescription
            else if (target.classList.contains('btn-decline-prescription')) {
                // Create custom prompt dialog (prompt() doesn't work in Electron)
                const reason = await new Promise((resolve) => {
                    const dialog = document.createElement('div');
                    dialog.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:10000;';
                    dialog.innerHTML = `
                        <div style="background:white;padding:30px;border-radius:10px;max-width:500px;width:90%;">
                            <h3 style="margin:0 0 15px 0;color:#333;">Decline Prescription</h3>
                            <p style="margin:0 0 15px 0;color:#666;">Please provide a reason for declining:</p>
                            <textarea id="decline-reason-input" style="width:100%;min-height:100px;padding:10px;border:1px solid #ddd;border-radius:5px;font-family:inherit;resize:vertical;" placeholder="Enter reason..."></textarea>
                            <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end;">
                                <button id="decline-cancel-btn" style="padding:10px 20px;border:1px solid #ddd;background:white;border-radius:5px;cursor:pointer;">Cancel</button>
                                <button id="decline-submit-btn" style="padding:10px 20px;border:none;background:#dc3545;color:white;border-radius:5px;cursor:pointer;font-weight:600;">Decline</button>
                            </div>
                        </div>
                    `;
                    document.body.appendChild(dialog);
                    
                    const input = dialog.querySelector('#decline-reason-input');
                    const cancelBtn = dialog.querySelector('#decline-cancel-btn');
                    const submitBtn = dialog.querySelector('#decline-submit-btn');
                    
                    input.focus();
                    
                    cancelBtn.onclick = () => {
                        document.body.removeChild(dialog);
                        resolve(null);
                    };
                    
                    submitBtn.onclick = () => {
                        const value = input.value.trim();
                        document.body.removeChild(dialog);
                        resolve(value || null);
                    };
                    
                    input.onkeydown = (e) => {
                        if (e.key === 'Escape') {
                            document.body.removeChild(dialog);
                            resolve(null);
                        }
                    };
                });
                
                if (reason) {
                    try {
                        const result = await window.firebaseAPI.updatePrescription(prescriptionId, {
                            status: 'declined',
                            notes: reason,
                            processedBy: 'Admin',
                            processedAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString()
                        });
                        
                        // Show detailed success message
                        let message = '✅ Prescription declined successfully!';
                        if (result.notificationSent) {
                            message += '\n\n🔔 Push notification sent to user!';
                        } else if (result.notificationError) {
                            if (result.notificationError.includes('Website user')) {
                                message += '\n\nℹ️ Note: Website user needs to download mobile app to receive notifications.';
                            } else {
                                message += '\n\n⚠️ Notification note: ' + result.notificationError;
                            }
                        }
                        alert(message);
                    } catch (error) {
                        console.error('❌ Error declining prescription:', error);
                        alert('Error declining prescription: ' + error.message);
                    }
                }
            }
            
            // Delete prescription
            else if (target.classList.contains('btn-delete-prescription')) {
                if (confirm(`⚠️ Delete prescription from ${prescription.patientName}?\n\nThis action cannot be undone.`)) {
                    try {
                        await window.firebaseAPI.deletePrescription(prescriptionId);
                        alert('✅ Prescription deleted successfully!');
                    } catch (error) {
                        console.error('❌ Error deleting prescription:', error);
                        alert('Error deleting prescription: ' + error.message);
                    }
                }
            }
            
            // Send verification email
            else if (target.classList.contains('btn-send-verified-email')) {
                if (confirm(`Send verification email to ${prescription.email}?`)) {
                    target.disabled = true;
                    target.textContent = 'Sending...';
                    
                    try {
                        const emailResult = await window.emailAPI.sendPrescriptionEmail(
                            prescription.email,
                            prescription.patientName,
                            'verified'
                        );
                        
                        if (emailResult.success) {
                            // Update Firestore to mark email as sent
                            await window.firebaseAPI.updatePrescription(prescriptionId, {
                                emailSent: true,
                                emailSentAt: new Date().toISOString(),
                                updatedAt: new Date().toISOString()
                            });
                            
                            alert('✅ Verification email sent successfully!');
                        } else {
                            throw new Error(emailResult.error || 'Failed to send email');
                        }
                    } catch (error) {
                        console.error('❌ Error sending email:', error);
                        alert('Error sending email: ' + error.message);
                        target.disabled = false;
                        target.innerHTML = '<i class="fa-solid fa-envelope"></i> Send Email';
                    }
                }
            }
            
            // Send decline email
            else if (target.classList.contains('btn-send-declined-email')) {
                if (confirm(`Send decline notification email to ${prescription.email}?`)) {
                    target.disabled = true;
                    target.textContent = 'Sending...';
                    
                    try {
                        const emailResult = await window.emailAPI.sendPrescriptionEmail(
                            prescription.email,
                            prescription.patientName,
                            'cancelled'
                        );
                        
                        if (emailResult.success) {
                            // Update Firestore to mark email as sent
                            await window.firebaseAPI.updatePrescription(prescriptionId, {
                                emailSent: true,
                                emailSentAt: new Date().toISOString(),
                                updatedAt: new Date().toISOString()
                            });
                            
                            alert('✅ Decline email sent successfully!');
                        } else {
                            throw new Error(emailResult.error || 'Failed to send email');
                        }
                    } catch (error) {
                        console.error('❌ Error sending email:', error);
                        alert('Error sending email: ' + error.message);
                        target.disabled = false;
                        target.innerHTML = '<i class="fa-solid fa-envelope"></i> Send Email';
                    }
                }
            }
            
            // Send verified notification (for mobile users)
            else if (target.classList.contains('btn-send-verified-notification')) {
                if (confirm(`Send verification notification to ${prescription.patientName}?`)) {
                    target.disabled = true;
                    target.textContent = 'Sending...';
                    
                    try {
                        // Update Firestore - notification will be auto-sent by firebase-bridge
                        await window.firebaseAPI.updatePrescription(prescriptionId, {
                            emailSent: true,
                            emailSentAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString()
                        });
                        
                        alert('✅ Push notification sent successfully!');
                    } catch (error) {
                        console.error('❌ Error sending notification:', error);
                        alert('Error sending notification: ' + error.message);
                        target.disabled = false;
                        target.innerHTML = '<i class="fa-solid fa-bell"></i> Send Notification';
                    }
                }
            }
            
            // Send declined notification (for mobile users)
            else if (target.classList.contains('btn-send-declined-notification')) {
                if (confirm(`Send decline notification to ${prescription.patientName}?`)) {
                    target.disabled = true;
                    target.textContent = 'Sending...';
                    
                    try {
                        // Update Firestore - notification will be auto-sent by firebase-bridge
                        await window.firebaseAPI.updatePrescription(prescriptionId, {
                            emailSent: true,
                            emailSentAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString()
                        });
                        
                        alert('✅ Decline notification sent successfully!');
                    } catch (error) {
                        console.error('❌ Error sending notification:', error);
                        alert('Error sending notification: ' + error.message);
                        target.disabled = false;
                        target.innerHTML = '<i class="fa-solid fa-bell"></i> Send Notification';
                    }
                }
            }
            
            // Print prescription
            else if (target.classList.contains('btn-print-prescription')) {
                printPrescription(prescription);
            }
        });
        
        // Print prescription function
        function printPrescription(prescription) {
            const printWindow = window.open('', '_blank', 'width=800,height=600');
            
            const submittedDate = prescription.submittedAt?.toDate ? prescription.submittedAt.toDate().toLocaleString() : 'N/A';
            const status = (prescription.status || 'pending').toUpperCase();
            
            const printContent = `
                <!DOCTYPE html>
                <html>
                <head>
                    <title>Print Prescription - ${prescription.patientName}</title>
                    <style>
                        body {
                            font-family: Arial, sans-serif;
                            padding: 40px;
                            max-width: 800px;
                            margin: 0 auto;
                        }
                        .header {
                            text-align: center;
                            margin-bottom: 30px;
                            border-bottom: 3px solid #007bff;
                            padding-bottom: 20px;
                        }
                        .header h1 {
                            margin: 0;
                            color: #007bff;
                        }
                        .section {
                            margin: 20px 0;
                        }
                        .section h3 {
                            background: #f0f0f0;
                            padding: 10px;
                            margin: 10px 0;
                        }
                        .field {
                            margin: 10px 0;
                            display: flex;
                        }
                        .field label {
                            font-weight: bold;
                            width: 200px;
                        }
                        .status {
                            display: inline-block;
                            padding: 5px 15px;
                            background: #ffc107;
                            color: #000;
                            border-radius: 5px;
                            font-weight: bold;
                        }
                        .image-container {
                            margin-top: 20px;
                            text-align: center;
                            border: 2px solid #ddd;
                            padding: 20px;
                        }
                        .image-container img {
                            max-width: 100%;
                            height: auto;
                        }
                        .footer {
                            margin-top: 40px;
                            padding-top: 20px;
                            border-top: 1px solid #ddd;
                            text-align: center;
                            color: #666;
                            font-size: 12px;
                        }
                        @media print {
                            .no-print { display: none; }
                        }
                    </style>
                </head>
                <body>
                    <div class="header">
                        <h1>Nine27 Pharmacy</h1>
                        <p>Prescription Details</p>
                    </div>
                    
                    <div class="section">
                        <h3>Patient Information</h3>
                        <div class="field">
                            <label>Patient Name:</label>
                            <span>${prescription.patientName || 'N/A'}</span>
                        </div>
                        <div class="field">
                            <label>Email Address:</label>
                            <span>${prescription.email || 'N/A'}</span>
                        </div>
                        <div class="field">
                            <label>Submitted Date:</label>
                            <span>${submittedDate}</span>
                        </div>
                        <div class="field">
                            <label>Status:</label>
                            <span class="status">${status}</span>
                        </div>
                    </div>
                    
                    <div class="section">
                        <h3>File Information</h3>
                        <div class="field">
                            <label>Filename:</label>
                            <span>${prescription.fileName || 'N/A'}</span>
                        </div>
                        <div class="field">
                            <label>File Size:</label>
                            <span>${prescription.fileSize ? (prescription.fileSize / 1024).toFixed(2) + ' KB' : 'N/A'}</span>
                        </div>
                    </div>
                    
                    ${prescription.fileData ? `
                        <div class="section">
                            <h3>Prescription Image</h3>
                            <div class="image-container">
                                <img src="${prescription.fileData}" alt="Prescription">
                            </div>
                        </div>
                    ` : ''}
                    
                    ${prescription.notes ? `
                        <div class="section">
                            <h3>Notes</h3>
                            <p>${prescription.notes}</p>
                        </div>
                    ` : ''}
                    
                    <div class="footer">
                        <p>Nine27 Pharmacy - Prescription Management System</p>
                        <p>Printed on: ${new Date().toLocaleString()}</p>
                    </div>
                    
                    <div class="no-print" style="text-align:center; margin-top:20px;">
                        <button onclick="window.print()" style="padding:10px 30px; background:#007bff; color:white; border:none; border-radius:5px; cursor:pointer; font-size:16px;">
                            Print
                        </button>
                        <button onclick="window.close()" style="padding:10px 30px; background:#6c757d; color:white; border:none; border-radius:5px; cursor:pointer; font-size:16px; margin-left:10px;">
                            Close
                        </button>
                    </div>
                </body>
                </html>
            `;
            
            printWindow.document.write(printContent);
            printWindow.document.close();
        }
        
        // Prescription detail modal
        function showPrescriptionDetail(prescription) {
            const modal = document.getElementById('prescription-detail-modal');
            const content = document.getElementById('prescription-detail-content');
            
            if (!modal || !content) return;
            
            const submittedDate = prescription.submittedAt?.toDate ? prescription.submittedAt.toDate().toLocaleString() : 'N/A';
            const processedDate = prescription.processedAt ? new Date(prescription.processedAt).toLocaleString() : 'N/A';
            const status = (prescription.status || 'pending').toLowerCase();
            const fileExt = (prescription.fileName || '').split('.').pop().toLowerCase();
            const isPDF = fileExt === 'pdf';
            
            content.innerHTML = `
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;">
                    <div>
                        <h4 style="margin:0 0 12px 0;color:var(--text-muted);font-size:14px;text-transform:uppercase;">Patient Information</h4>
                        <div style="margin-bottom:8px;"><strong>Name:</strong> ${prescription.patientName || 'N/A'}</div>
                        <div style="margin-bottom:8px;"><strong>Email:</strong> ${prescription.email || 'N/A'}</div>
                        <div style="margin-bottom:8px;"><strong>Submitted:</strong> ${submittedDate}</div>
                        <div style="margin-bottom:8px;"><strong>Status:</strong> <span class="status-badge status-${status}">${status}</span></div>
                        ${prescription.processedBy ? `<div style="margin-bottom:8px;"><strong>Processed By:</strong> ${prescription.processedBy}</div>` : ''}
                        ${prescription.processedAt ? `<div style="margin-bottom:8px;"><strong>Processed At:</strong> ${processedDate}</div>` : ''}
                        ${prescription.notes ? `<div style="margin-bottom:8px;"><strong>Notes:</strong> ${prescription.notes}</div>` : ''}
                    </div>
                    <div>
                        <h4 style="margin:0 0 12px 0;color:var(--text-muted);font-size:14px;text-transform:uppercase;">Prescription File</h4>
                        <div style="margin-bottom:8px;"><strong>Filename:</strong> ${prescription.fileName || 'N/A'}</div>
                        <div style="margin-bottom:8px;"><strong>File Size:</strong> ${prescription.fileSize ? (prescription.fileSize / 1024).toFixed(2) + ' KB' : 'N/A'}</div>
                        <div style="margin-bottom:12px;"></div>
                        ${prescription.imageUrl || prescription.fileData ? `
                            <div style="border:1px solid var(--border-color);border-radius:8px;overflow:hidden;max-height:400px;">
                                <img src="${prescription.imageUrl || prescription.fileData}" alt="Prescription" style="width:100%;height:auto;display:block;" onerror="this.parentElement.innerHTML='<div style=\\'padding:40px;text-align:center;\\'><i class=\\'fa-solid fa-exclamation-triangle\\' style=\\'font-size:64px;color:#ff9800;margin-bottom:12px;\\'></i><p style=\\'margin:0;color:#666;\\'>Failed to load image</p></div>'">
                            </div>
                        ` : `
                            <div style="border:1px solid var(--border-color);border-radius:8px;padding:40px;text-align:center;background:#f5f5f5;">
                                <i class="fa-solid fa-image" style="font-size:64px;color:#999;margin-bottom:12px;"></i>
                                <p style="margin:0;color:var(--text-muted);">No image data available</p>
                            </div>
                        `}
                    </div>
                </div>
            `;
            
            // Add action buttons dynamically
            const actionsDiv = document.getElementById('prescription-detail-actions');
            if (actionsDiv) {
                actionsDiv.innerHTML = `
                    <div style="display:flex;gap:8px;">
                        ${status === 'pending' ? `
                            <button id="modal-verify-btn" class="new-orders-btn" style="background:#28a745;font-size:16px;padding:10px 20px;">
                                <i class="fa-solid fa-check"></i> Verify
                            </button>
                            <button id="modal-decline-btn" class="new-orders-btn" style="background:#dc3545;font-size:16px;padding:10px 20px;">
                                <i class="fa-solid fa-times"></i> Decline
                            </button>
                        ` : ''}
                        <button id="modal-print-btn" class="new-orders-btn" style="background:#007bff;">
                            <i class="fa-solid fa-print"></i> Print
                        </button>
                        <button id="modal-delete-btn" class="new-orders-btn" style="background:#6c757d;">
                            <i class="fa-solid fa-trash"></i> Delete
                        </button>
                    </div>
                    <button id="prescription-detail-close" class="settings-btn">Close</button>
                `;
            }
            
            modal.style.display = 'flex';
            
            // Add event listeners for modal action buttons
            const modalVerifyBtn = document.getElementById('modal-verify-btn');
            const modalDeclineBtn = document.getElementById('modal-decline-btn');
            const modalPrintBtn = document.getElementById('modal-print-btn');
            const modalDeleteBtn = document.getElementById('modal-delete-btn');
            
            // Verify from modal
            modalVerifyBtn?.addEventListener('click', async () => {
                if (confirm(`Verify prescription for ${prescription.patientName}?`)) {
                    try {
                        const result = await window.firebaseAPI.updatePrescription(prescription.id, {
                            status: 'verified',
                            processedBy: 'Admin',
                            processedAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString()
                        });
                        
                        // Show detailed success message
                        let message = '✅ Prescription verified successfully!';
                        if (result.notificationSent) {
                            message += '\n\n🔔 Push notification sent to user!';
                        } else if (result.notificationError) {
                            if (result.notificationError.includes('Website user')) {
                                message += '\n\nℹ️ Note: Website user needs to download mobile app to receive notifications.';
                            } else {
                                message += '\n\n⚠️ Notification note: ' + result.notificationError;
                            }
                        }
                        alert(message);
                        modal.style.display = 'none';
                    } catch (error) {
                        console.error('❌ Error verifying prescription:', error);
                        alert('Error verifying prescription: ' + error.message);
                    }
                }
            });
            
            // Decline from modal
            modalDeclineBtn?.addEventListener('click', async () => {
                // Create custom prompt dialog (prompt() doesn't work in Electron)
                const reason = await new Promise((resolve) => {
                    const dialog = document.createElement('div');
                    dialog.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;background:rgba(0,0,0,0.5);display:flex;align-items:center;justify-content:center;z-index:10001;';
                    dialog.innerHTML = `
                        <div style="background:white;padding:30px;border-radius:10px;max-width:500px;width:90%;">
                            <h3 style="margin:0 0 15px 0;color:#333;">Decline Prescription</h3>
                            <p style="margin:0 0 15px 0;color:#666;">Please provide a reason for declining:</p>
                            <textarea id="decline-reason-input-modal" style="width:100%;min-height:100px;padding:10px;border:1px solid #ddd;border-radius:5px;font-family:inherit;resize:vertical;" placeholder="Enter reason..."></textarea>
                            <div style="display:flex;gap:10px;margin-top:20px;justify-content:flex-end;">
                                <button id="decline-cancel-btn-modal" style="padding:10px 20px;border:1px solid #ddd;background:white;border-radius:5px;cursor:pointer;">Cancel</button>
                                <button id="decline-submit-btn-modal" style="padding:10px 20px;border:none;background:#dc3545;color:white;border-radius:5px;cursor:pointer;font-weight:600;">Decline</button>
                            </div>
                        </div>
                    `;
                    document.body.appendChild(dialog);
                    
                    const input = dialog.querySelector('#decline-reason-input-modal');
                    const cancelBtn = dialog.querySelector('#decline-cancel-btn-modal');
                    const submitBtn = dialog.querySelector('#decline-submit-btn-modal');
                    
                    input.focus();
                    
                    cancelBtn.onclick = () => {
                        document.body.removeChild(dialog);
                        resolve(null);
                    };
                    
                    submitBtn.onclick = () => {
                        const value = input.value.trim();
                        document.body.removeChild(dialog);
                        resolve(value || null);
                    };
                    
                    input.onkeydown = (e) => {
                        if (e.key === 'Escape') {
                            document.body.removeChild(dialog);
                            resolve(null);
                        }
                    };
                });
                
                if (reason) {
                    try {
                        const result = await window.firebaseAPI.updatePrescription(prescription.id, {
                            status: 'declined',
                            notes: reason,
                            processedBy: 'Admin',
                            processedAt: new Date().toISOString(),
                            updatedAt: new Date().toISOString()
                        });
                        
                        // Show detailed success message
                        let message = '✅ Prescription declined successfully!';
                        if (result.notificationSent) {
                            message += '\n\n🔔 Push notification sent to user!';
                        } else if (result.notificationError) {
                            if (result.notificationError.includes('Website user')) {
                                message += '\n\nℹ️ Note: Website user needs to download mobile app to receive notifications.';
                            } else {
                                message += '\n\n⚠️ Notification note: ' + result.notificationError;
                            }
                        }
                        alert(message);
                        modal.style.display = 'none';
                    } catch (error) {
                        console.error('❌ Error declining prescription:', error);
                        alert('Error declining prescription: ' + error.message);
                    }
                }
            });
            
            // Delete from modal
            modalDeleteBtn?.addEventListener('click', async () => {
                if (confirm(`⚠️ Delete prescription from ${prescription.patientName}?\n\nThis action cannot be undone.`)) {
                    try {
                        await window.firebaseAPI.deletePrescription(prescription.id);
                        alert('✅ Prescription deleted successfully!');
                        modal.style.display = 'none';
                    } catch (error) {
                        console.error('❌ Error deleting prescription:', error);
                        alert('Error deleting prescription: ' + error.message);
                    }
                }
            });
            
            // Print from modal
            modalPrintBtn?.addEventListener('click', () => {
                printPrescription(prescription);
            });
            
            // Close modal button
            const closeBtn = document.getElementById('prescription-detail-close');
            closeBtn?.addEventListener('click', () => {
                modal.style.display = 'none';
            });
        }
        
        // Close on background click
        document.getElementById('prescription-detail-modal')?.addEventListener('click', (e) => {
            if (e.target.id === 'prescription-detail-modal') {
                e.target.style.display = 'none';
            }
        });
        
        render();
    },
    settings: () => {
        const btn=document.getElementById('btn-logout');
        btn?.addEventListener('click', ()=>{
            showConfirm('Are you sure you want to logout?', async ()=>{
                try {
                    await window.firebaseAuth.logout();
                    // Window will reload to login page automatically
                } catch (error) {
                    console.error('Logout error:', error);
                    alert('Error logging out. Please try again.');
                }
            });
        });
    },
};