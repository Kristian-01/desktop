//=========================================
// 1. CONTENT TEMPLATES (Pages)
// Dito ilalagay ang HTML ng bawat page.
//=========================================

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
                <div class="chart-placeholder">
                    <div class="bar-chart-visual">
                        <div class="bar-wrapper"><div class="bar" style="height: 40%;"></div><small>Jan</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 55%;"></div><small>Feb</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 60%;"></div><small>Mar</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 80%;"></div><small>Apr</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 70%;"></div><small>May</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 95%;"></div><small>Jun</small></div>
                        <div class="bar-wrapper"><div class="bar" style="height: 50%;"></div><small>Jul</small></div>
                    </div>
                </div>
            </div>

            <div class="right-panel">
                <div class="card stock-trend-right">
                    <h3>Stock Level Trend</h3>
                    <ul id="stock-trend-list"></ul>
                </div>
                
                <div class="card pending-orders">
                    <h3>Pending Orders</h3>
                    <table>
                        <thead><tr><th>Order</th><th>Status</th></tr></thead>
                        <tbody><tr><td>*</td><td></td></tr><tr><td colspan="2"><div class="table-placeholder-box"></div></td></tr></tbody>
                    </table>
                </div>

                <div class="critical-items"><p>✅ No critical stock items</p></div>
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
        <div id="cat-modal" style="display:none; position:fixed; inset:0; background:rgba(0,0,0,0.35); z-index:1000; align-items:center; justify-content:center;">
            <div class="card" style="width:520px; max-width:90vw; max-height:85vh; overflow:auto;">
                <h3 id="cat-form-title" style="margin-top:0;">Add Category</h3>
                <form id="cat-form" style="display:grid; grid-template-columns:1fr auto auto; gap:10px; align-items:end;">
                    <div>
                        <label>Category Name</label>
                        <input name="name" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" />
                    </div>
                    <button type="submit" class="new-orders-btn" style="background:#28a745;">Save</button>
                    <button type="button" id="cat-cancel" class="settings-btn">Cancel</button>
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
            <h1>Order Management</h1>
            <div class="header-actions"></div>
        </header>
        <div class="card" id="order-form-card" style="display:none;">
            <h3>Create Order</h3>
            <div style="display:grid;grid-template-columns:2fr 2fr 1fr auto;gap:10px;align-items:end;">
                <div><label>Customer</label><input id="ord-customer" placeholder="Walk-in" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" /></div>
                <div><label>Item</label><select id="ord-item" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;"></select></div>
                <div><label>Qty</label><input id="ord-qty" type="number" min="1" value="1" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" /></div>
                <button id="ord-add-item" class="new-orders-btn" style="height:38px;">Add</button>
            </div>
            <div style="margin-top:10px;overflow:auto;">
                <table>
                    <thead><tr><th>Name</th><th>Qty</th><th>Price</th><th>Total</th><th></th></tr></thead>
                    <tbody id="ord-lines"></tbody>
                </table>
            </div>
            <div style="display:flex;justify-content:flex-end;gap:10px;margin-top:10px;">
                <div style="font-weight:700;">Order Total: <span id="ord-total">0.00</span></div>
                <button id="ord-save" class="new-orders-btn" style="background:#28a745;">Save Order</button>
                <button id="ord-cancel" class="settings-btn">Cancel</button>
            </div>
        </div>
        <div class="card">
            <h3>Orders</h3>
            <table>
                <thead><tr><th>Order ID</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody id="orders-tbody"></tbody>
            </table>
        </div>
    `,
    archive: `
        <header class="dashboard-header">
            <h1>Archive</h1>
        </header>
        <div class="card">
            <h3>Archived Inventory Items</h3>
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
            <div class="header-actions"></div>
        </header>
        <div class="card">
            <table>
                <thead><tr><th>Name</th><th>Role</th><th>Actions</th></tr></thead>
                <tbody id="user-tbody"></tbody>
            </table>
        </div>
        <div class="card" id="usr-form-card" style="display:none;">
            <h3 id="usr-form-title">Add User</h3>
            <form id="usr-form" style="display:grid;grid-template-columns:2fr 1.5fr 1.5fr 1.2fr auto;gap:10px;align-items:end;">
                <div><label>Name</label><input name="name" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" /></div>
                <div><label>Username</label><input name="username" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" /></div>
                <div><label>Password</label><input name="password" type="password" required style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;" /></div>
                <div><label>Role</label><select name="role" style="width:100%;padding:8px;border:1px solid var(--border-color);border-radius:5px;"><option>Admin</option><option>Staff</option></select></div>
                <div style="display:flex;gap:8px;align-items:center;">
                    <button type="submit" class="new-orders-btn" style="background:#28a745;">Save</button>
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
    login: ``,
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
    showConfirm('Are you sure you want to logout?', ()=>{
        try { localStorage.removeItem('session_user'); } catch {}
        window.location.hash = '#dashboard';
    });
});
const navLinks = document.querySelectorAll('.nav-links li');

// Function to load the page content
function loadPage(pageId) {
    const content = pageTemplates[pageId] || '<h1>404 Page Not Found</h1>';
    contentArea.innerHTML = content;
    // After content injection, run page-specific initializer if exists
    if (pageInits[pageId]) {
        pageInits[pageId]();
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
function handleHashChange() {
    // Kukunin ang hash mula sa URL (e.g., #inventory -> inventory)
    const hash = window.location.hash.substring(1) || 'dashboard'; 
    
    loadPage(hash);
    setActiveLink(hash);
}

// Event Listeners
window.addEventListener('DOMContentLoaded', () => {
    // Initial load: kapag nag-start ang app, tingnan ang URL hash o i-load ang dashboard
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
const SETTINGS_KEY = 'inv_settings_v1';
const ANNOUNCEMENTS_KEY = 'inv_ann_v1';
const AUTH_USER_KEY = 'inv_auth_user_v1';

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
        // archive with timestamp
        const arch = lsGet(ARCHIVE_KEY, []);
        // capture category description (if exists) so we can restore it later
        const cats = lsGet(CATEGORIES_KEY, []);
        const catMatch = cats.find(c => (c.name||'').toLowerCase() === (removed.category||'').toLowerCase());
        arch.unshift({ ...removed, archivedAt: new Date().toISOString(), categoryDesc: catMatch?.desc || '' });
        lsSet(ARCHIVE_KEY, arch);
        saveItems(items);
    }
}

function getSettings() {
    return lsGet(SETTINGS_KEY, { biz: 'Nine 27 Pharmacy', low: 10, cur: 'PHP' });
}
function saveSettings(s) { lsSet(SETTINGS_KEY, s); }

function currency(n) { const { cur } = getSettings(); return `${cur} ${Number(n||0).toFixed(2)}`; }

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

function renderInventory(filter = '', cat = 'all') {
    const tbody = document.getElementById('inv-tbody');
    if (!tbody) return;
    const q = filter.trim().toLowerCase();
    const rows = loadItems()
      .filter(i => (cat==='all' || (i.category||'').toLowerCase()===cat.toLowerCase()))
      .filter(i => !q || i.name.toLowerCase().includes(q) || (i.sku||'').toLowerCase().includes(q))
      .map(i => {
        const total = (Number(i.qty||0) * Number(i.price||0)).toFixed(2);
        const exp = i.exp ? new Date(i.exp).toLocaleDateString() : '';
        return `<tr data-id="${i.id}">
            <td>${i.name}</td>
            <td>${i.category||''}</td>
            <td>${exp}</td>
            <td>${i.qty}</td>
            <td>${Number(i.price).toFixed(2)}</td>
            <td>${total}</td>
            <td>
                <button class="settings-btn btn-edit" data-id="${i.id}">Edit</button>
                <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${i.id}">Delete</button>
            </td>
        </tr>`;
      })
      .join('');
    tbody.innerHTML = rows || `<tr><td colspan="7"><div class="table-placeholder-box"></div></td></tr>`;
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
        // Seed default admin if none
        if (!localStorage.getItem(USERS_KEY)) {
            lsSet(USERS_KEY, [{ id:'usr-admin', name:'Administrator', role:'Admin', username:'admin', password:'admin123' }]);
        }
        const form = document.getElementById('login-form');
        const err = document.getElementById('login-error');
        form?.addEventListener('submit', (e)=>{
            e.preventDefault();
            const u = form.elements['username'].value.trim();
            const p = form.elements['password'].value;
            const users = lsGet(USERS_KEY, []);
            const found = users.find(x => x.username === u && x.password === p);
            if (!found) { if(err) err.style.display='block'; return; }
            setAuthUser({ id: found.id, name: found.name, role: found.role, username: found.username });
            window.location.hash = '#dashboard';
        });
    },
    dashboard: () => {
        const items = loadItems();
        const orders = lsGet(ORDERS_KEY, []);
        const { low } = getSettings();
        const lowCount = items.filter(i => Number(i.qty) <= Number(low)).length;
        const soonDays = 30;
        const now = Date.now();
        const soonMs = soonDays * 24 * 60 * 60 * 1000;
        const expiringCount = items.filter(i => {
            if (!i.exp) return false;
            const d = new Date(i.exp).getTime();
            return d >= now && d <= now + soonMs;
        }).length;
        const pending = orders.filter(o => o.status === 'Pending').length;

        const setText = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = String(val); };
        setText('kpi-items', items.length);
        setText('kpi-low', lowCount);
        setText('kpi-orders', pending);
        setText('kpi-value', expiringCount);

        const tbody = document.getElementById('dash-orders');
        if (tbody) {
            const rows = orders.slice(0,5).map(o => {
                const itemsCount = o.lines.reduce((s,l)=>s+Number(l.qty),0);
                return `<tr><td>${o.id}</td><td>${o.customer||'Walk-in'}</td><td>${itemsCount}</td><td>${currency(o.total)}</td><td>${o.status}</td></tr>`;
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

        // Monthly Sales card navigates to Reports (Sales Monthly)
        document.getElementById('dash-monthly-sales-card')?.addEventListener('click', ()=>{
            localStorage.setItem('reports_focus', 'sales-monthly');
            window.location.hash = '#reports';
        });

        // Stock Level Trend dynamic list
        const trendUl = document.getElementById('stock-trend-list');
        if (trendUl) {
            const soonDays = 30; const now = Date.now(); const soonMs = soonDays*24*60*60*1000;
            const lowItems = items.filter(i => Number(i.qty) <= Number(low)).map(i=>`🔻 Low stock: ${i.name} (${i.qty})`);
            const expSoon = items.filter(i=> i.exp && ( (d=>{ const t=new Date(d).getTime(); return t>=now && t<=now+soonMs; })(i.exp) ) ).map(i=>`⏳ Expiring soon: ${i.name} (${new Date(i.exp).toLocaleDateString()})`);
            const expired = items.filter(i=> i.exp && new Date(i.exp).getTime() < now).map(i=>`❗ Expired: ${i.name}`);
            const lines = [...expSoon, ...lowItems, ...expired];
            trendUl.innerHTML = lines.slice(0,8).map(li=>`<li>${li}</li>`).join('') || '<li>No alerts</li>';
        }
    },
    inventory: () => {
        // Seed sample data on first run
        if (!localStorage.getItem(STORE_KEY)) {
            saveItems([
                { id: 'seed-1', sku: 'PARA-500', name: 'Paracetamol 500mg', category: 'Medicine', qty: 120, price: 2.5 },
                { id: 'seed-2', sku: 'VITA-C', name: 'Vitamin C 1000mg', category: 'Supplement', qty: 80, price: 5.0 }
            ]);
        }

        const btnAdd = document.getElementById('btn-add-item');
        const btnCancel = document.getElementById('inv-cancel');
        const form = document.getElementById('inv-form');
        const search = document.getElementById('inv-search');
        const modal = document.getElementById('inv-modal');
        const catFilter = document.getElementById('inv-cat-filter');

        // Ensure categories store exists and populate datalist
        if (!localStorage.getItem(CATEGORIES_KEY)) {
            lsSet(CATEGORIES_KEY, [ { id: 'cat-default', name: 'Medicine', desc: 'Default' } ]);
        }
        const renderCatFormOptions = () => {
            if (!form) return;
            const sel = form.elements['category'];
            if (!sel) return;
            const cats = lsGet(CATEGORIES_KEY, []);
            sel.innerHTML = cats.map(c=>`<option value="${c.name}">${c.name}</option>`).join('');
        };
        renderCatFormOptions();

        // Populate category dropdown filter
        const renderCatFilter = () => {
            if (!catFilter) return;
            const cats = lsGet(CATEGORIES_KEY, []);
            const value = catFilter.value || 'all';
            catFilter.innerHTML = `<option value="all">All Categories</option>` + cats.map(c=>`<option value="${c.name}">${c.name}</option>`).join('');
            catFilter.value = value; // keep selection if possible
        };
        renderCatFilter();

        renderInventory(search?.value || '', catFilter?.value || 'all');

        // Add Item chooser modal (Manual vs Import)
        const chooser = document.getElementById('inv-add-chooser');
        const openChooser = ()=>{ if(chooser) chooser.style.display='flex'; };
        const closeChooser = ()=>{ if(chooser) chooser.style.display='none'; };
        document.getElementById('btn-add-item')?.addEventListener('click', openChooser);
        document.getElementById('inv-chooser-cancel')?.addEventListener('click', closeChooser);
        chooser?.addEventListener('click', (e)=>{ if(e.target===chooser) closeChooser(); });
        document.getElementById('inv-add-manual')?.addEventListener('click', ()=>{ closeChooser(); document.getElementById('inv-modal').style.display='flex'; });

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

        // If coming from dashboard, highlight rows
        const applyHighlightIfNeeded = () => {
            const flag = localStorage.getItem('inv_highlight');
            if (!flag) return;
            const { low } = getSettings();
            const soonDays = 30; const now = Date.now(); const soonMs = soonDays*24*60*60*1000;
            const rows = Array.from(document.querySelectorAll('#inv-tbody tr'));
            let first=null;
            rows.forEach(tr=>{
                const id = tr.getAttribute('data-id');
                const item = loadItems().find(i=>i.id===id);
                if(!item) return;
                const isLow = Number(item.qty) <= Number(low);
                const isExp = item.exp ? ((()=>{ const d=new Date(item.exp).getTime(); return d>=now && d<=now+soonMs; })()) : false;
                const match = (flag==='low' && isLow) || (flag==='exp' && isExp);
                if (match) {
                    tr.style.backgroundColor = 'rgba(255, 230, 150, 0.8)';
                    if(!first) first = tr;
                }
            });
            if(first) first.scrollIntoView({behavior:'smooth', block:'center'});
            localStorage.removeItem('inv_highlight');
        };
        applyHighlightIfNeeded();

        const openModal = (data)=>{
            if(!modal) return; modal.style.display='flex';
            const title = document.getElementById('inv-form-title');
            if (title) title.textContent = data? 'Edit Item' : 'Add Item';
            form.reset();
            renderCatFormOptions();
            if (data) {
                form.elements['id'].value = data.id;
                form.elements['name'].value = data.name || '';
                if (data.category) form.elements['category'].value = data.category;
                form.elements['qty'].value = data.qty || 0;
                form.elements['price'].value = data.price || 0;
                form.elements['exp'].value = (data.exp||'').split('T')[0] || '';
            }
        };
        const closeModal = ()=>{ if(modal) modal.style.display='none'; };
        if (btnAdd) btnAdd.addEventListener('click', () => openModal());
        if (btnCancel) btnCancel.addEventListener('click', closeModal);
        modal?.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); });
        if (form) form.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                id: form.elements['id'].value || undefined,
                name: form.elements['name'].value.trim(),
                category: form.elements['category'].value.trim(),
                qty: Number(form.elements['qty'].value || 0),
                price: Number(form.elements['price'].value || 0),
                exp: form.elements['exp'].value ? new Date(form.elements['exp'].value).toISOString() : undefined,
            };
            if (!data.name) return alert('Name is required');
            upsertItem(data);
            closeModal();
            renderCatFilter(); // in case new category was added by typing
            renderInventory(search?.value || '', catFilter?.value || 'all');
        });

        // Delegate edit/delete from table
        const tbody = document.getElementById('inv-tbody');
        if (tbody) tbody.addEventListener('click', (e) => {
            const target = e.target;
            if (target.classList.contains('btn-edit')) {
                const id = target.getAttribute('data-id');
                const item = loadItems().find(i => i.id === id);
                if (item) openModal(item);
            } else if (target.classList.contains('btn-del')) {
                const id = target.getAttribute('data-id');
                if (confirm('Delete this item?')) {
                    deleteItem(id);
                    renderInventory(search?.value || '', catFilter?.value || 'all');
                }
            }
        });

        if (search) search.addEventListener('input', (e) => {
            renderInventory(e.target.value, catFilter?.value || 'all');
        });
        if (catFilter) catFilter.addEventListener('change', ()=>{
            renderInventory(search?.value || '', catFilter.value);
        });
    },
    categories: () => {
        if (!localStorage.getItem(CATEGORIES_KEY)) {
            lsSet(CATEGORIES_KEY, [ { id: 'cat-default', name: 'Medicine', desc: 'Default' } ]);
        }
        const render = (q='') => {
            const tbody = document.getElementById('cat-tbody'); if (!tbody) return;
            const rows = lsGet(CATEGORIES_KEY, []).filter(c=>!q||c.name.toLowerCase().includes(q.toLowerCase()))
                .map(c=>`<tr><td>${c.name}</td><td>
                    <button class="settings-btn btn-edit" data-id="${c.id}">Edit</button>
                    <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${c.id}">Delete</button>
                </td></tr>`).join('');
            tbody.innerHTML = rows || `<tr><td colspan="2"><div class="table-placeholder-box"></div></td></tr>`;
        };
        const modal = document.getElementById('cat-modal');
        const form = document.getElementById('cat-form');
        const title = document.getElementById('cat-form-title');
        const openModal = (data)=>{
            if(!modal) return; modal.style.display='flex';
            title.textContent = data? 'Edit Category' : 'Add Category';
            form.reset();
            if (data) { form.elements['id'].value=data.id; form.elements['name'].value=data.name; }
        };
        const closeModal = ()=>{ if(modal) modal.style.display='none'; };
        document.getElementById('btn-add-cat')?.addEventListener('click',()=>openModal());
        document.getElementById('cat-cancel')?.addEventListener('click', closeModal);
        modal?.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); });
        document.getElementById('cat-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            const data = {
                id: form.elements['id'].value || (crypto.randomUUID?crypto.randomUUID():String(Date.now())),
                name: form.elements['name'].value.trim()
            };
            const cats = lsGet(CATEGORIES_KEY, []);
            const idx = cats.findIndex(x=>x.id===data.id); if (idx>=0) cats[idx]=data; else cats.push(data);
            lsSet(CATEGORIES_KEY, cats); closeModal(); render(document.getElementById('cat-search')?.value||'');
        });
        document.getElementById('cat-search')?.addEventListener('input', (e)=>render(e.target.value));
        document.getElementById('cat-tbody')?.addEventListener('click', (e)=>{
            const t=e.target;
            if(t.classList.contains('btn-edit')){
                const id=t.getAttribute('data-id');
                const c=lsGet(CATEGORIES_KEY,[]).find(x=>x.id===id);
                if(c) openModal(c);
            } else if(t.classList.contains('btn-del')){
                const id=t.getAttribute('data-id');
                const cats=lsGet(CATEGORIES_KEY,[]);
                const cat=cats.find(x=>x.id===id);
                if(!cat) return;
                if(confirm(`Delete category "${cat.name}"? All inventory under this category will be archived.`)){
                    // Move all items under this category to archive, then remove from inventory
                    const items=loadItems();
                    const arch=lsGet(ARCHIVE_KEY, []);
                    const remaining=[];
                    for(const it of items){
                        if((it.category||'').toLowerCase() === (cat.name||'').toLowerCase()){
                            arch.unshift({ ...it, archivedAt: new Date().toISOString(), categoryDesc: '' });
                        } else {
                            remaining.push(it);
                        }
                    }
                    lsSet(ARCHIVE_KEY, arch);
                    saveItems(remaining);

                    // Remove the category itself
                    lsSet(CATEGORIES_KEY, cats.filter(x=>x.id!==id));
                    render(document.getElementById('cat-search')?.value||'');
                }
            }
        });
        render('');
    },
    users: () => {
        if (!localStorage.getItem(USERS_KEY)) {
            lsSet(USERS_KEY, [ { id: 'usr-admin', name: 'Administrator', role: 'Admin', username:'admin', password:'admin123' } ]);
        }
        const render = () => {
            const tbody = document.getElementById('usr-tbody'); if (!tbody) return;
            const rows = lsGet(USERS_KEY, []).map(u=>`<tr><td>${u.name}<div style="color:var(--text-muted);font-size:12px;">${u.username||''}</div></td><td>${u.role}</td><td>
                <button class="settings-btn btn-edit" data-id="${u.id}">Edit</button>
                <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${u.id}">Delete</button>
            </td></tr>`).join('');
            tbody.innerHTML = rows || `<tr><td colspan="3"><div class="table-placeholder-box"></div></td></tr>`;
        };
        const showForm=(data)=>{ const card=document.getElementById('usr-form-card'); const form=document.getElementById('usr-form'); const title=document.getElementById('usr-form-title'); card.style.display='block'; title.textContent=data?'Edit User':'Add User'; form.reset(); if(data){ form.elements['id'].value=data.id; form.elements['name'].value=data.name; form.elements['role'].value=data.role; form.elements['username'].value=data.username||''; form.elements['password'].value=data.password||''; } };
        const hideForm=()=>{ const card=document.getElementById('usr-form-card'); if(card) card.style.display='none'; };
        document.getElementById('btn-add-user')?.addEventListener('click',()=>showForm());
        document.getElementById('usr-cancel')?.addEventListener('click', hideForm);
        document.getElementById('usr-form')?.addEventListener('submit', (e)=>{
            e.preventDefault(); const f=e.target; const users=lsGet(USERS_KEY, []);
            const data={ id: f.elements['id'].value || (crypto.randomUUID?crypto.randomUUID():String(Date.now())), name: f.elements['name'].value.trim(), role: f.elements['role'].value, username: f.elements['username'].value.trim(), password: f.elements['password'].value };
            const idx=users.findIndex(x=>x.id===data.id); if(idx>=0) users[idx]=data; else users.push(data); lsSet(USERS_KEY, users); hideForm(); render();
        });
        document.getElementById('usr-tbody')?.addEventListener('click', (e)=>{
            const t=e.target; if(t.classList.contains('btn-edit')){ const id=t.getAttribute('data-id'); const u=lsGet(USERS_KEY,[]).find(x=>x.id===id); if(u) showForm(u);} else if(t.classList.contains('btn-del')){ const id=t.getAttribute('data-id'); if(confirm('Delete user?')){ lsSet(USERS_KEY, lsGet(USERS_KEY,[]).filter(x=>x.id!==id)); render(); } }
        });
        render();
    },
    orders: () => {
        const renderOrders = () => {
            const tbody=document.getElementById('orders-tbody'); if(!tbody) return;
            const orders=lsGet(ORDERS_KEY, []);
            const rows=orders.map(o=>`<tr><td>${o.id}</td><td>${o.customer||'Walk-in'}</td><td>${o.lines.reduce((s,l)=>s+Number(l.qty),0)}</td><td>${currency(o.total)}</td><td>${o.status}</td><td>
                <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${o.id}">Delete</button>
            </td></tr>`).join('');
            tbody.innerHTML = rows || `<tr><td colspan="6"><div class="table-placeholder-box"></div></td></tr>`;
        };
        const showForm=()=>{ document.getElementById('order-form-card').style.display='block'; resetForm(); };
        const hideForm=()=>{ document.getElementById('order-form-card').style.display='none'; };
        document.getElementById('btn-new-order')?.addEventListener('click', showForm);
        document.getElementById('ord-cancel')?.addEventListener('click', hideForm);

        // populate item select (use name if SKU is missing)
        const sel=document.getElementById('ord-item'); if(sel){ sel.innerHTML = loadItems().map(i=>`<option value="${i.id}" data-price="${i.price}">${i.name}</option>`).join(''); }
        const lines=[];
        const linesBody=document.getElementById('ord-lines');
        const qtyInput=document.getElementById('ord-qty');
        const totalEl=document.getElementById('ord-total');
        function recalc(){ const t=lines.reduce((s,l)=>s+Number(l.qty)*Number(l.price),0); totalEl.textContent=Number(t).toFixed(2); }
        function resetForm(){ lines.length=0; linesBody.innerHTML=''; document.getElementById('ord-customer').value=''; qtyInput.value=1; recalc(); }
        document.getElementById('ord-add-item')?.addEventListener('click', ()=>{
            const id=sel.value; const item=loadItems().find(i=>i.id===id); const qty=Number(qtyInput.value||1);
            if(!item) return; if(qty<=0) return;
            lines.push({ id:item.id, sku:item.sku, name:item.name, qty, price:Number(item.price)});
            linesBody.innerHTML = lines.map((l,idx)=>`<tr><td>${l.name}</td><td>${l.qty}</td><td>${Number(l.price).toFixed(2)}</td><td>${(l.qty*l.price).toFixed(2)}</td><td><button class="settings-btn" data-rm="${idx}">Remove</button></td></tr>`).join('');
            recalc();
        });
        linesBody?.addEventListener('click',(e)=>{ const t=e.target; const rm=t.getAttribute?.('data-rm'); if(rm!=null){ lines.splice(Number(rm),1); linesBody.innerHTML = lines.map((l,idx)=>`<tr><td>${l.name}</td><td>${l.qty}</td><td>${Number(l.price).toFixed(2)}</td><td>${(l.qty*l.price).toFixed(2)}</td><td><button class=\"settings-btn\" data-rm=\"${idx}\">Remove</button></td></tr>`).join(''); recalc(); }});
        document.getElementById('ord-save')?.addEventListener('click', ()=>{
            if(lines.length===0) return alert('Add at least one line');
            const orders=lsGet(ORDERS_KEY, []);
            const total=lines.reduce((s,l)=>s+Number(l.qty)*Number(l.price),0);
            const order={ id: 'ORD-' + (Date.now()), customer: document.getElementById('ord-customer').value.trim(), lines: [...lines], total, status: 'Pending', createdAt: new Date().toISOString() };
            orders.unshift(order); lsSet(ORDERS_KEY, orders); hideForm(); renderOrders();
        });
        document.getElementById('orders-tbody')?.addEventListener('click',(e)=>{ const t=e.target; if(t.classList.contains('btn-del')){ const id=t.getAttribute('data-id'); if(confirm('Delete order?')){ lsSet(ORDERS_KEY, lsGet(ORDERS_KEY,[]).filter(o=>o.id!==id)); renderOrders(); } } });
        renderOrders();
    },
    archive: () => {
        const tbody=document.getElementById('arch-tbody'); if(!tbody) return;
        const render=()=>{
            const rows=lsGet(ARCHIVE_KEY, []).map(a=>`<tr>
                <td>${new Date(a.archivedAt).toLocaleString()}</td>
                <td>${a.sku}</td>
                <td>${a.name}</td>
                <td>${a.category||''}</td>
                <td>${a.qty}</td>
                <td>${Number(a.price).toFixed(2)}</td>
                <td>
                    <button class="settings-btn btn-restore" data-id="${a.id}">Restore</button>
                    <button class="new-orders-btn btn-del" style="background:#dc3545;" data-id="${a.id}">Delete</button>
                </td>
            </tr>`).join('');
            tbody.innerHTML = rows || `<tr><td colspan="7"><div class="table-placeholder-box"></div></td></tr>`;
        };
        tbody.addEventListener('click', (e)=>{
            const t=e.target; const id=t.getAttribute?.('data-id'); if(!id) return;
            if(t.classList.contains('btn-restore')){
                const arch=lsGet(ARCHIVE_KEY, []);
                const idx=arch.findIndex(x=>x.id===id);
                if(idx>=0){
                    const [item]=arch.splice(idx,1);
                    lsSet(ARCHIVE_KEY, arch);
                    const items=loadItems();
                    const iIdx=items.findIndex(i=>i.id===item.id);
                    const restored={ id:item.id, sku:item.sku, name:item.name, category:item.category, qty:item.qty, price:item.price };
                    if(iIdx>=0) items[iIdx]=restored; else items.push(restored);
                    saveItems(items);
                    // Ensure category exists upon restore
                    if (restored.category) {
                        const cats = lsGet(CATEGORIES_KEY, []);
                        const exists = cats.some(c => (c.name||'').toLowerCase() === restored.category.toLowerCase());
                        if (!exists) {
                            cats.push({ id: (crypto.randomUUID?crypto.randomUUID():String(Date.now())), name: restored.category, desc: restored.categoryDesc || '' });
                            lsSet(CATEGORIES_KEY, cats);
                        }
                    }
                    render();
                    alert('Item restored to Inventory.');
                }
            } else if(t.classList.contains('btn-del')){
                if(confirm('Permanently delete this archived item?')){
                    lsSet(ARCHIVE_KEY, lsGet(ARCHIVE_KEY, []).filter(x=>x.id!==id));
                    render();
                }
            }
        });
        render();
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

        const orders = lsGet(ORDERS_KEY, []);

        // Inventory report renderer
        const invHead = document.getElementById('rep-thead');
        const invBody = document.getElementById('rep-tbody');
        const invSel = document.getElementById('inv-report-type');
        const items = loadItems();
        const { low } = getSettings();
        const soonDays = 30; const now = Date.now(); const soonMs = soonDays*24*60*60*1000;
        const renderInv = (type)=>{
            if (!invHead || !invBody) return;
            let rows='';
            if (type==='current'){
                invHead.innerHTML = '<tr><th>Product Name</th><th>Category</th><th>Current Stock</th><th>Minimum Level</th><th>Status</th></tr>';
                rows = items.map(i=>{
                    const status = Number(i.qty)<=0? 'Out of Stock' : (Number(i.qty)<=Number(low)? 'Low Stock' : 'OK');
                    return `<tr><td>${i.name}</td><td>${i.category||''}</td><td>${i.qty}</td><td>${low}</td><td>${status}</td></tr>`;
                }).join('');
            } else if (type==='low'){
                invHead.innerHTML = '<tr><th>Product Name</th><th>Category</th><th>Current Stock</th><th>Minimum Level</th></tr>';
                rows = items.filter(i=>Number(i.qty)<=Number(low)).map(i=>`<tr><td>${i.name}</td><td>${i.category||''}</td><td>${i.qty}</td><td>${low}</td></tr>`).join('');
            } else if (type==='out'){
                invHead.innerHTML = '<tr><th>Product Name</th><th>Category</th><th>Status</th></tr>';
                rows = items.filter(i=>Number(i.qty)<=0).map(i=>`<tr><td>${i.name}</td><td>${i.category||''}</td><td>Out of Stock</td></tr>`).join('');
            } else if (type==='expire'){
                invHead.innerHTML = '<tr><th>Product Name</th><th>Category</th><th>Expiry</th><th>Days Left</th><th>Status</th></tr>';
                rows = items.filter(i=>i.exp).map(i=>{
                    const t=new Date(i.exp).getTime(); const days=Math.ceil(((t-now)/(24*60*60*1000)));
                    const status = t<now? 'Expired' : (t<=now+soonMs? 'Expiring Soon' : 'OK');
                    return `<tr><td>${i.name}</td><td>${i.category||''}</td><td>${new Date(i.exp).toLocaleDateString()}</td><td>${isNaN(days)?'':days}</td><td>${status}</td></tr>`;
                }).join('');
            } else if (type==='movement'){
                invHead.innerHTML = '<tr><th>Date</th><th>Product</th><th>Qty</th><th>Type</th><th>Reference</th></tr>';
                rows = orders.flatMap(o=>o.lines.map(l=>`<tr><td>${new Date(o.createdAt).toLocaleString()}</td><td>${l.name}</td><td>${l.qty}</td><td>OUT</td><td>${o.id||''}</td></tr>`)).join('');
            }
            invBody.innerHTML = rows || '<tr><td colspan="6"><div class="table-placeholder-box"></div></td></tr>';
        };
        invSel?.addEventListener('change', e=>{ localStorage.setItem('report_focus_section','inventory'); renderInv(e.target.value); });
        renderInv(invSel?.value||'current');

        // Sales reports renderer
        const salesSel = document.getElementById('sales-report-type');
        const salesView = document.getElementById('sales-view');
        const itemsById = Object.fromEntries(items.map(i=>[i.id,i]));
        const renderSales = (type)=>{
            if(!salesView) return;
            const byDay = {};
            const byMonth = Array.from({length:12},()=>0);
            const byProd = new Map();
            const byCat = new Map();
            for(const o of orders){
                const d=new Date(o.createdAt||Date.now());
                const dayKey=d.toISOString().slice(0,10);
                byDay[dayKey]=(byDay[dayKey]||0)+Number(o.total||0);
                byMonth[d.getMonth()]+=Number(o.total||0);
                for(const l of (o.lines||[])){
                    byProd.set(l.name, (byProd.get(l.name)||0)+Number(l.qty||0));
                    const cat = itemsById[l.id]?.category || 'Uncategorized';
                    byCat.set(cat, (byCat.get(cat)||0)+Number(l.qty||0));
                }
            }
            if(type==='daily'){
                const rows=Object.entries(byDay).sort((a,b)=>a[0]<b[0]?-1:1).map(([d,v])=>`<tr><td>${d}</td><td>${currency(v)}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Date</th><th>Total Sales</th></tr></thead><tbody>${rows||''}</tbody></table>`;
            } else if(type==='weekly'){
                const byWeek=new Map();
                for(const [d,v] of Object.entries(byDay)){
                    const dt=new Date(d); const oneJan=new Date(dt.getFullYear(),0,1); const week=Math.ceil((((dt-oneJan)/86400000)+oneJan.getDay()+1)/7);
                    const key=`${dt.getFullYear()}-W${week}`; byWeek.set(key,(byWeek.get(key)||0)+v);
                }
                const rows=Array.from(byWeek.entries()).sort().map(([w,v])=>`<tr><td>${w}</td><td>${currency(v)}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Week</th><th>Total Sales</th></tr></thead><tbody>${rows||''}</tbody></table>`;
            } else if(type==='monthly'){
                const names=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
                const rows=byMonth.map((v,i)=>`<tr><td>${names[i]}</td><td>${currency(v)}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Month</th><th>Total Sales</th></tr></thead><tbody>${rows}</tbody></table>`;
            } else if(type==='top'){
                const rows=Array.from(byProd.entries()).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([n,q])=>`<tr><td>${n}</td><td>${q}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Product</th><th>Qty Sold</th></tr></thead><tbody>${rows||''}</tbody></table>`;
            } else if(type==='category'){
                const rows=Array.from(byCat.entries()).sort((a,b)=>b[1]-a[1]).map(([c,q])=>`<tr><td>${c}</td><td>${q}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Category</th><th>Qty Sold</th></tr></thead><tbody>${rows||''}</tbody></table>`;
            } else if(type==='cancelled'){
                const rows=orders.filter(o=>/cancel|return/i.test(o.status||'')).map(o=>`<tr><td>${o.id}</td><td>${o.customer||'Walk-in'}</td><td>${currency(o.total)}</td><td>${o.status||''}</td><td>${new Date(o.createdAt).toLocaleString()}</td></tr>`).join('');
                salesView.innerHTML = `<table><thead><tr><th>Order ID</th><th>Customer</th><th>Total</th><th>Status</th><th>Date</th></tr></thead><tbody>${rows||''}</tbody></table>`;
            }
        };
        salesSel?.addEventListener('change', e=>{ localStorage.setItem('report_focus_section','sales'); renderSales(e.target.value); });
        renderSales(salesSel?.value||'daily');
    },
    announcement: () => {
        if(!localStorage.getItem(ANNOUNCEMENTS_KEY)) lsSet(ANNOUNCEMENTS_KEY, []);
        const render=()=>{
            const ul=document.getElementById('ann-list');
            const rows=lsGet(ANNOUNCEMENTS_KEY,[]).map(a=>{
                const when = a.createdAt? new Date(a.createdAt).toLocaleString() : '';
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
            ul.innerHTML=rows || '<div class="table-placeholder-box"></div>';
        };

        const modal=document.getElementById('ann-modal');
        const form=document.getElementById('ann-form');
        const titleEl=document.getElementById('ann-form-title');
        const openModal=(data)=>{
            if(!modal) return; modal.style.display='flex';
            titleEl.textContent = data? 'Edit Announcement' : 'Add Announcement';
            form.reset();
            if(data){ form.elements['id'].value=data.id; form.elements['title'].value=data.title; form.elements['msg'].value=data.msg; }
        };
        const closeModal=()=>{ if(modal) modal.style.display='none'; };
        document.getElementById('btn-add-ann')?.addEventListener('click',()=>openModal());
        document.getElementById('ann-cancel')?.addEventListener('click', closeModal);
        modal?.addEventListener('click',(e)=>{ if(e.target===modal) closeModal(); });
        document.getElementById('ann-form')?.addEventListener('submit',(e)=>{
            e.preventDefault();
            const f=e.target; const list=lsGet(ANNOUNCEMENTS_KEY,[]);
            const id = f.elements['id'].value || (crypto.randomUUID?crypto.randomUUID():String(Date.now()));
            const existing = list.find(x=>x.id===id);
            const data={ id, title: f.elements['title'].value.trim(), msg: f.elements['msg'].value.trim(), createdAt: existing?.createdAt || new Date().toISOString() };
            const idx=list.findIndex(x=>x.id===id); if(idx>=0) list[idx]=data; else list.unshift(data);
            lsSet(ANNOUNCEMENTS_KEY, list); closeModal(); render();
        });
        document.getElementById('ann-list')?.addEventListener('click',(e)=>{
            const t=e.target;
            if(t.classList.contains('btn-edit')){
                const id=t.getAttribute('data-id'); const a=lsGet(ANNOUNCEMENTS_KEY,[]).find(x=>x.id===id); if(a) openModal(a);
            } else if(t.classList.contains('btn-del')){
                const id=t.getAttribute('data-id'); if(confirm('Delete this announcement?')){ lsSet(ANNOUNCEMENTS_KEY, lsGet(ANNOUNCEMENTS_KEY,[]).filter(x=>x.id!==id)); render(); }
            }
        });
        render();
    },
    settings: () => {
        const btn=document.getElementById('btn-logout');
        btn?.addEventListener('click', ()=>{
            const ok = confirm('Are you sure you want to logout?');
            if(!ok) return;
            // Clear any session-like flags if present
            try { localStorage.removeItem('session_user'); } catch {}
            // Navigate to dashboard (or reload app)
            window.location.hash = '#dashboard';
        });
    },
};