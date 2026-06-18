/* ========================================================
   BathLux Sanitary Store Admin Panel JS Logic (Controller)
   ======================================================== */

(function() {
  // --- MOCK DATABASE INITIALIZATION ---
  
  // 1. Initial Coupons
  const DEFAULT_COUPONS = [
    { code: "GANPATI10", type: "percentage", value: 10, minCart: 5000, expiry: "2026-12-31", active: true },
    { code: "FLAT5000", type: "flat", value: 5000, minCart: 50000, expiry: "2026-09-30", active: true },
    { code: "FREESHIP", type: "freeship", value: 0, minCart: 10000, expiry: "2026-12-31", active: true }
  ];

  // 2. Initial B2B Quote Inquiries
  const DEFAULT_INQUIRIES = [
    { id: "INQ-101", name: "Rajesh Malhotra", business: "Malhotra Builders & Developers", type: "Builder", email: "rajesh@malhotrabuilders.com", phone: "+91 98100 12345", city: "Mumbai", projectSize: "50-100 Luxury Apartments", status: "Pending", date: "2026-06-16", message: "Looking for quote on 80 Wall-Hung WCs and countertop wash basins for our new luxury residential high-rise project." },
    { id: "INQ-102", name: "Sunita Rao", business: "Studio Blue Architects", type: "Architect", email: "sunita@studioblue.in", phone: "+91 99200 98765", city: "Bengaluru", projectSize: "Private Premium Villa", status: "Processed", date: "2026-06-15", message: "Need customized premium faucets and multi-flow shower systems from Artize/Jaquar range for a client villa." },
    { id: "INQ-103", name: "Vikram Sen", business: "D-Square Interiors", type: "Designer", email: "vikram@dsquare.com", phone: "+91 98450 54321", city: "New Delhi", projectSize: "Boutique Corporate Office", status: "Pending", date: "2026-06-17", message: "Required quotes on 15 matte black Wash Basins and sensor taps for corporate washrooms." }
  ];

  // 3. Initial Mock Orders
  const DEFAULT_ORDERS = [
    { id: "ORD-92831", customerName: "Aarav Sharma", email: "aarav.sharma@gmail.com", phone: "+91 98234 56789", date: "2026-06-10", total: 327250, status: "Delivered", items: [{ id: 1, name: "Veil Intelligent Wall-Hung Toilet", price: 385000, discount: 15, qty: 1 }] },
    { id: "ORD-47218", customerName: "Meera Nair", email: "meera.nair@outlook.com", phone: "+91 99450 12345", date: "2026-06-15", total: 3510, status: "Shipped", items: [{ id: 46, name: "Somany Carrara White Glazed Vitrified Tiles", price: 1950, discount: 15, qty: 2 }] },
    { id: "ORD-88201", customerName: "Amit Patel", email: "amit.patel@yahoo.com", phone: "+91 98980 99999", date: "2026-06-16", total: 43650, status: "Pending", items: [{ id: 2, name: "Cera Rimless One-Piece Smart WC", price: 48500, discount: 10, qty: 1 }] },
    { id: "ORD-73921", customerName: "Karan Johar", email: "karan@dharmaprod.com", phone: "+91 90040 11111", date: "2026-06-17", total: 27200, status: "Pending", items: [{ id: 10, name: "Jaquar Artize Premium Countertop Basin", price: 34000, discount: 20, qty: 1 }] }
  ];

  // 4. Initial Audit Logs
  const DEFAULT_AUDIT_LOGS = [
    { timestamp: "2026-06-17 10:15:32", role: "Super Admin", action: "Admin System Initialized", details: "Loaded default data templates" }
  ];

  // 5. Initial Homepage settings
  const DEFAULT_HOMEPAGE = {
    heroTitle: "Transform Your Bathroom Into Luxury",
    heroDesc: "Discover premium sanitaryware, modern designs and world-class quality for your dream space.",
    heroImage: "https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80",
    promoText: "Luxury Sanitaryware Autumn Collection - Up to 25% Off. Use Code: GANPATI10"
  };

  // Safe localStorage helper
  function getStorage(key, fallback) {
    const data = localStorage.getItem(key);
    if (!data) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    try { return JSON.parse(data); } catch(e) { return fallback; }
  }

  function setStorage(key, value) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  // --- APP STATE ---
  const state = {
    role: "Super Admin", // Active Role: Super Admin, Inventory Staff, Sales Agent
    isLoggedIn: localStorage.getItem('bathlux_admin_logged_in') === 'true',
    activeTab: "dashboard",
    products: getStorage('bathlux_products', []), // Shared with js/products.js
    orders: getStorage('bathlux_orders', DEFAULT_ORDERS),
    inquiries: getStorage('bathlux_inquiries', DEFAULT_INQUIRIES),
    coupons: getStorage('bathlux_coupons', DEFAULT_COUPONS),
    auditLogs: getStorage('bathlux_audit_logs', DEFAULT_AUDIT_LOGS),
    homepage: getStorage('bathlux_homepage', DEFAULT_HOMEPAGE),
    currentProductEditId: null,
    searchQuery: "",
    theme: localStorage.getItem('bathlux_admin_theme') || 'light'
  };

  // --- LOGGING UTILITY ---
  function logAction(action, details = "") {
    const date = new Date();
    const timestamp = date.toISOString().replace('T', ' ').substring(0, 19);
    state.auditLogs.unshift({ timestamp, role: state.role, action, details });
    setStorage('bathlux_audit_logs', state.auditLogs);
  }

  // --- PERMISSION GUARD ---
  function checkPermission(actionType) {
    // Return true if permitted, false if blocked
    if (state.role === "Super Admin") return true;
    
    if (state.role === "Inventory Staff") {
      // Allowed: view everything, edit product stock, toggle product status
      // Restricted: edit coupons, delete products, edit homepage, edit settings, update orders
      if (actionType === "edit_product_stock" || actionType === "view") return true;
      showToast(`Access Denied: Inventory Staff cannot perform '${actionType}'`, "error");
      logAction(`Blocked Action (${state.role})`, `Attempted to perform restricted action: ${actionType}`);
      return false;
    }
    
    if (state.role === "Sales Agent") {
      // Allowed: view everything, update orders, print invoices/labels
      // Restricted: modify products, coupons, homepage, settings
      if (actionType === "update_order" || actionType === "print" || actionType === "view") return true;
      showToast(`Access Denied: Sales Agent cannot perform '${actionType}'`, "error");
      logAction(`Blocked Action (${state.role})`, `Attempted to perform restricted action: ${actionType}`);
      return false;
    }
    
    return false;
  }

  // --- VIEW RENDERING ENGINE ---
  
  // Toggle Drawer Open/Close
  function toggleProductDrawer(open, productId = null) {
    if (open && !checkPermission("modify_products")) return;
    
    const overlay = document.getElementById('admin-drawer-overlay');
    const drawer = document.getElementById('product-drawer');
    const form = document.getElementById('drawer-product-form');
    const title = document.getElementById('drawer-title');
    
    if (open) {
      overlay.classList.add('active');
      drawer.classList.add('active');
      form.reset();
      
      if (productId) {
        // Edit Mode
        state.currentProductEditId = productId;
        title.innerText = "Edit Premium Product";
        const product = getProductById(productId);
        if (product) {
          document.getElementById('form-product-id').value = product.id;
          document.getElementById('form-product-name').value = product.name;
          document.getElementById('form-product-sku').value = product.specs?.["SKU"] || product.id;
          document.getElementById('form-product-brand').value = product.brand;
          document.getElementById('form-product-category').value = product.category;
          document.getElementById('form-product-status').value = product.inStock ? "Active" : "Out of Stock";
          document.getElementById('form-product-price').value = product.price;
          document.getElementById('form-product-discount').value = product.discount;
          // Stock quantity: parse from specs or hardcode (e.g. low stock has 5, in stock has 30)
          document.getElementById('form-product-stock').value = product.stockQty || (product.stockStatus === 'Low Stock' ? 4 : (product.inStock ? 28 : 0));
          document.getElementById('form-product-desc').value = product.description;
          document.getElementById('form-product-spec-dimensions').value = product.specs?.["Dimensions"] || "";
          document.getElementById('form-product-spec-material').value = product.specs?.["Material"] || product.specs?.["Finish"] || "";
        }
      } else {
        // Add Mode
        state.currentProductEditId = null;
        title.innerText = "Add Premium Product";
        document.getElementById('form-product-id').value = "";
      }
    } else {
      overlay.classList.remove('active');
      drawer.classList.remove('active');
      state.currentProductEditId = null;
    }
  }

  // Form Save Product
  function saveProduct(event) {
    event.preventDefault();
    if (!checkPermission("modify_products") && !(state.role === "Inventory Staff" && state.currentProductEditId)) {
      showToast("Access Denied to modify products", "error");
      return;
    }

    const idVal = document.getElementById('form-product-id').value;
    const name = document.getElementById('form-product-name').value;
    const sku = document.getElementById('form-product-sku').value;
    const brand = document.getElementById('form-product-brand').value;
    const category = document.getElementById('form-product-category').value;
    const status = document.getElementById('form-product-status').value;
    const price = parseFloat(document.getElementById('form-product-price').value);
    const discount = parseInt(document.getElementById('form-product-discount').value) || 0;
    const stockQty = parseInt(document.getElementById('form-product-stock').value) || 0;
    const desc = document.getElementById('form-product-desc').value;
    const dims = document.getElementById('form-product-spec-dimensions').value;
    const material = document.getElementById('form-product-spec-material').value;

    let inStock = status === "Active" && stockQty > 0;
    let stockStatus = stockQty === 0 ? "Out of Stock" : (stockQty < 10 ? "Low Stock" : "In Stock");

    // We can use a default image based on the category or keep existing
    let imageLink = "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80";
    if (category === "Wash Basins") imageLink = "https://images.unsplash.com/photo-1620626011761-996317b8d101?auto=format&fit=crop&w=800&q=80";
    if (category === "Faucets & Taps") imageLink = "https://images.unsplash.com/photo-1585797149665-17730db00067?auto=format&fit=crop&w=800&q=80";
    if (category === "Tiles") imageLink = "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80";
    if (category === "Mirrors") imageLink = "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80";
    if (category === "Showers") imageLink = "https://images.unsplash.com/photo-1564540583246-a4e17ca37b28?auto=format&fit=crop&w=800&q=80";

    // Grab globally defined PRODUCTS variable from products.js
    if (idVal) {
      // Edit mode
      const idx = PRODUCTS.findIndex(p => p.id === parseInt(idVal));
      if (idx > -1) {
        // Ensure inventory staff can only change stock and status if restricted
        if (state.role === "Inventory Staff") {
          PRODUCTS[idx].stockQty = stockQty;
          PRODUCTS[idx].stockStatus = stockStatus;
          PRODUCTS[idx].inStock = inStock;
          logAction("Updated Product Stock", `${name} (SKU: ${sku}) stock updated to ${stockQty}`);
        } else {
          PRODUCTS[idx].name = name;
          PRODUCTS[idx].brand = brand;
          PRODUCTS[idx].category = category;
          PRODUCTS[idx].price = price;
          PRODUCTS[idx].discount = discount;
          PRODUCTS[idx].stockQty = stockQty;
          PRODUCTS[idx].stockStatus = stockStatus;
          PRODUCTS[idx].inStock = inStock;
          PRODUCTS[idx].description = desc;
          PRODUCTS[idx].specs = {
            "SKU": sku,
            "Dimensions": dims,
            "Material": material,
            ...PRODUCTS[idx].specs
          };
          logAction("Updated Product Details", `${name} (SKU: ${sku}) updated by Admin`);
        }
      }
    } else {
      // Add mode
      const newId = PRODUCTS.length > 0 ? Math.max(...PRODUCTS.map(p => p.id)) + 1 : 1;
      const newProduct = {
        id: newId,
        name: name,
        brand: brand,
        category: category,
        price: price,
        discount: discount,
        rating: 5.0,
        reviewsCount: 0,
        stockQty: stockQty,
        stockStatus: stockStatus,
        inStock: inStock,
        badge: "New",
        images: [imageLink],
        description: desc,
        specs: { "SKU": sku, "Dimensions": dims, "Material": material },
        reviews: []
      };
      PRODUCTS.push(newProduct);
      logAction("Added New Product", `${name} (SKU: ${sku}) added to catalog`);
    }

    // Save back to localStorage
    setStorage('bathlux_products', PRODUCTS);
    toggleProductDrawer(false);
    showToast("Product saved successfully!", "success");
    
    // Refresh products catalog view
    renderProducts();
  }

  // Duplicate Product
  function duplicateProduct(id) {
    if (!checkPermission("modify_products")) return;
    const original = PRODUCTS.find(p => p.id === parseInt(id));
    if (original) {
      const newId = PRODUCTS.length > 0 ? Math.max(...PRODUCTS.map(p => p.id)) + 1 : 1;
      const copy = JSON.parse(JSON.stringify(original));
      copy.id = newId;
      copy.name = `${copy.name} (Copy)`;
      if (copy.specs) copy.specs["SKU"] = `${copy.specs["SKU"] || copy.id}-COPY`;
      PRODUCTS.push(copy);
      setStorage('bathlux_products', PRODUCTS);
      logAction("Duplicated Product", `Created copy of ${original.name} (ID: ${newId})`);
      showToast("Product duplicated successfully!", "success");
      renderProducts();
    }
  }

  // Delete Product
  function deleteProduct(id) {
    if (!checkPermission("modify_products")) return;
    if (confirm("Are you sure you want to delete this premium product? This cannot be undone.")) {
      const original = PRODUCTS.find(p => p.id === parseInt(id));
      const idx = PRODUCTS.findIndex(p => p.id === parseInt(id));
      if (idx > -1) {
        PRODUCTS.splice(idx, 1);
        setStorage('bathlux_products', PRODUCTS);
        logAction("Deleted Product", `${original?.name || 'Unknown'} (ID: ${id}) removed`);
        showToast("Product deleted successfully!", "success");
        renderProducts();
      }
    }
  }

  // Update Order Status
  function updateOrderStatus(id, newStatus) {
    if (!checkPermission("update_order")) return;
    const order = state.orders.find(o => o.id === id);
    if (order) {
      const oldStatus = order.status;
      order.status = newStatus;
      setStorage('bathlux_orders', state.orders);
      logAction("Updated Order Status", `${id} status changed from ${oldStatus} to ${newStatus}`);
      showToast(`Order status updated to ${newStatus}`, "success");
      renderOrders();
    }
  }

  // B2B Inquiry status update
  function updateInquiryStatus(id, newStatus) {
    if (!checkPermission("view")) return;
    const inq = state.inquiries.find(i => i.id === id);
    if (inq) {
      inq.status = newStatus;
      setStorage('bathlux_inquiries', state.inquiries);
      logAction("Updated B2B Inquiry Status", `${id} set to ${newStatus}`);
      showToast(`Inquiry status updated to ${newStatus}`, "success");
      renderEnquiries();
    }
  }

  // Create Coupon Code
  function createCoupon(event) {
    event.preventDefault();
    if (!checkPermission("modify_marketing")) return;

    const code = document.getElementById('coupon-code').value.toUpperCase().replace(/\s/g, '');
    const type = document.getElementById('coupon-type').value;
    const val = parseFloat(document.getElementById('coupon-value').value);
    const minCart = parseFloat(document.getElementById('coupon-min-cart').value) || 0;
    const expiry = document.getElementById('coupon-expiry').value;

    const exists = state.coupons.find(c => c.code === code);
    if (exists) {
      showToast(`Coupon code ${code} already exists`, "error");
      return;
    }

    state.coupons.push({ code, type, value: val, minCart, expiry, active: true });
    setStorage('bathlux_coupons', state.coupons);
    logAction("Created Coupon Code", `Added coupon ${code} (${type}: ${val})`);
    showToast(`Coupon code ${code} created successfully`, "success");
    
    document.getElementById('coupon-form').reset();
    renderMarketing();
  }

  // Toggle Coupon Active Status
  function toggleCoupon(code) {
    if (!checkPermission("modify_marketing")) return;
    const coupon = state.coupons.find(c => c.code === code);
    if (coupon) {
      coupon.active = !coupon.active;
      setStorage('bathlux_coupons', state.coupons);
      logAction("Toggled Coupon Status", `Coupon ${code} set to ${coupon.active ? 'Active' : 'Disabled'}`);
      showToast(`Coupon ${code} ${coupon.active ? 'enabled' : 'disabled'}`, "success");
      renderMarketing();
    }
  }

  // Save Homepage visual customizer settings
  function saveHomepageSettings(event) {
    event.preventDefault();
    if (!checkPermission("modify_settings")) return;

    state.homepage.heroTitle = document.getElementById('set-hero-title').value;
    state.homepage.heroDesc = document.getElementById('set-hero-desc').value;
    state.homepage.heroImage = document.getElementById('set-hero-image').value;
    state.homepage.promoText = document.getElementById('set-promo-text').value;

    setStorage('bathlux_homepage', state.homepage);
    logAction("Customized Homepage", "Updated visual banners & announcements on storefront");
    showToast("Homepage customizer settings saved successfully!", "success");
  }

  // CSV Exporter Simulation
  function exportCSV(type) {
    if (!checkPermission("view")) return;
    let headers = [];
    let rows = [];
    let filename = `${type}_export.csv`;

    if (type === 'products') {
      headers = ['ID', 'Name', 'Brand', 'Category', 'Price (INR)', 'Discount (%)', 'Stock Quantity', 'Stock Status', 'SKU'];
      rows = PRODUCTS.map(p => [p.id, `"${p.name}"`, p.brand, p.category, p.price, p.discount, p.stockQty || 25, p.stockStatus || 'In Stock', p.specs?.["SKU"] || 'N/A']);
    } else if (type === 'orders') {
      headers = ['Order ID', 'Customer Name', 'Email', 'Phone', 'Date', 'Total Value (INR)', 'Status'];
      rows = state.orders.map(o => [o.id, o.customerName, o.email, o.phone, o.date, o.total, o.status]);
    } else if (type === 'enquiries') {
      headers = ['Inquiry ID', 'Client Name', 'Business/Firm', 'Type', 'Email', 'Phone', 'City', 'Project Size', 'Status', 'Date'];
      rows = state.inquiries.map(i => [i.id, i.name, `"${i.business}"`, i.type, i.email, i.phone, i.city, `"${i.projectSize}"`, i.status, i.date]);
    }

    let csvContent = "data:text/csv;charset=utf-8," 
      + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    logAction("Exported CSV Database", `Downloaded local spreadsheet of ${type}`);
    showToast(`Spreadsheet exported: ${filename}`, "success");
  }

  // Modal Print / Invoice Generator
  function printInvoice(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;

    const invoiceWindow = window.open('', '_blank', 'width=800,height=600');
    const itemsHtml = order.items.map(item => `
      <tr>
        <td style="padding:10px; border-bottom:1px solid #ddd;">${item.name}</td>
        <td style="padding:10px; border-bottom:1px solid #ddd; text-align:right;">₹${item.price.toLocaleString('en-IN')}</td>
        <td style="padding:10px; border-bottom:1px solid #ddd; text-align:center;">${item.qty}</td>
        <td style="padding:10px; border-bottom:1px solid #ddd; text-align:right;">₹${(item.price * item.qty).toLocaleString('en-IN')}</td>
      </tr>
    `).join('');

    invoiceWindow.document.write(`
      <html>
      <head>
        <title>Invoice | ${order.id}</title>
        <style>
          body { font-family: 'Helvetica Neue', Arial, sans-serif; color: #333; padding: 40px; line-height: 1.5; }
          .invoice-header { display: flex; justify-content: space-between; border-bottom: 2px solid #2563EB; padding-bottom: 20px; margin-bottom: 30px; }
          .logo { font-size: 24px; font-weight: 800; letter-spacing: 2px; }
          .company-details { text-align: right; font-size: 13px; color: #666; }
          .invoice-info { display: flex; justify-content: space-between; margin-bottom: 30px; font-size: 14px; }
          .billing-to { font-weight: bold; margin-bottom: 8px; }
          table { width: 100%; border-collapse: collapse; margin-bottom: 30px; }
          th { background-color: #F3F4F6; padding: 12px 10px; text-align: left; font-size: 13px; }
          .invoice-total { text-align: right; font-size: 18px; font-weight: bold; color: #2563EB; }
          .footer { margin-top: 50px; font-size: 12px; color: #999; text-align: center; border-top: 1px solid #eee; padding-top: 20px; }
          .btn-print { margin-bottom:20px; background:#2563EB; color:#fff; border:none; padding:10px 20px; font-weight:bold; border-radius:5px; cursor:pointer; }
          @media print { .btn-print { display:none; } }
        </style>
      </head>
      <body>
        <button class="btn-print" onclick="window.print()">Print This Invoice</button>
        <div class="invoice-header">
          <div>
            <div class="logo">GANPATI SALE'S</div>
            <div style="font-size:11px; letter-spacing:2px; color:#D4AF37;">SANITARY STORE</div>
          </div>
          <div class="company-details">
            <strong>Ganpati Corporate HQ</strong><br>
            In Front of new petrol pump,<br>
            Sikandra road, Bandikui,<br>
            Dausa, Rajasthan - 303313<br>
            skgupta0050@gmail.com | +91 9461230050
          </div>
        </div>
        <div class="invoice-info">
          <div>
            <div class="billing-to">BILL TO:</div>
            <strong>${order.customerName}</strong><br>
            Phone: ${order.phone}<br>
            Email: ${order.email}
          </div>
          <div style="text-align:right;">
            <strong>INVOICE NO:</strong> ${order.id}<br>
            <strong>DATE:</strong> ${order.date}<br>
            <strong>STATUS:</strong> <span style="text-transform:uppercase;">${order.status}</span>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th style="text-align:left;">Product Details</th>
              <th style="text-align:right;">Unit Price</th>
              <th style="text-align:center;">Qty</th>
              <th style="text-align:right;">Amount</th>
            </tr>
          </thead>
          <tbody>
            ${itemsHtml}
          </tbody>
        </table>
        <div class="invoice-total">
          TOTAL DUE: ₹${order.total.toLocaleString('en-IN')}
        </div>
        <div class="footer">
          Thank you for choosing luxury. Ganpati sale's guarantees genuine premium fixtures.
        </div>
      </body>
      </html>
    `);
    invoiceWindow.document.close();
    logAction("Generated PDF/Print Invoice", `Invoice rendered for Order: ${orderId}`);
  }

  // Print Shipping Label Simulator
  function printShippingLabel(orderId) {
    const order = state.orders.find(o => o.id === orderId);
    if (!order) return;

    const labelWindow = window.open('', '_blank', 'width=500,height=550');
    labelWindow.document.write(`
      <html>
      <head>
        <title>Shipping Label | ${order.id}</title>
        <style>
          body { font-family: monospace; padding: 20px; margin: 0; }
          .label-box { border: 4px solid #000; padding: 15px; width: 400px; height: 480px; display: flex; flex-direction: column; justify-content: space-between; }
          .border-double { border-bottom: 2px dashed #000; padding-bottom: 10px; margin-bottom: 10px; }
          .header { display: flex; justify-content: space-between; font-weight: bold; font-size: 16px; }
          .address-section { margin-top: 15px; font-size: 14px; }
          .barcode { background: repeating-linear-gradient(90deg, #000, #000 2px, #fff 2px, #fff 8px); height: 60px; margin: 20px 0; }
          .footer-code { text-align: center; font-weight: bold; font-size: 18px; letter-spacing: 4px; }
          .btn-print { margin-bottom: 15px; font-weight: bold; padding: 6px 12px; cursor: pointer; }
          @media print { .btn-print { display:none; } }
        </style>
      </head>
      <body>
        <button class="btn-print" onclick="window.print()">Print Shipping Label</button>
        <div class="label-box">
          <div class="border-double">
            <div class="header">
              <span>GANPATI EXPR</span>
              <span>IN-DELV</span>
            </div>
            <div style="font-size: 11px; margin-top: 5px;">SENDER: Ganpati Fulfillment Center, Warehouse Zone B, IMT Manesar, HR</div>
          </div>
          <div>
            <div style="font-size: 11px; font-weight: bold;">SHIP TO:</div>
            <div class="address-section">
              <strong>${order.customerName}</strong><br>
              PH: ${order.phone}<br>
              In Front of new petrol pump, Sikandra road,<br>
              Bandikui, Dausa, Rajasthan - 303313
            </div>
          </div>
          <div class="border-double" style="margin-top:15px;">
            <div style="font-size: 11px;">WEIGHT: 12.8 KG | SHIPPING TYPE: SPECIAL HANDLING</div>
            <div style="font-size: 12px; font-weight: bold; margin-top: 5px;">TRACKING #: BL-${order.id}-IN</div>
          </div>
          <div>
            <div class="barcode"></div>
            <div class="footer-code">*${order.id}*</div>
          </div>
        </div>
      </body>
      </html>
    `);
    labelWindow.document.close();
    logAction("Printed Shipping Label", `Generated shipping barcode label for ${orderId}`);
  }

  // Global Search
  function handleGlobalSearch(query) {
    state.searchQuery = query;
    if (state.activeTab === 'products') renderProducts();
    if (state.activeTab === 'orders') renderOrders();
  }

  // --- SUBVIEW RENDERING ROUTERS ---

  // RENDER: DASHBOARD VIEW
  function renderDashboard() {
    const revenue = state.orders.filter(o => o.status !== 'Cancelled').reduce((sum, o) => sum + o.total, 0);
    const totalOrders = state.orders.length;
    const lowStockCount = PRODUCTS.filter(p => p.stockStatus === 'Low Stock' || p.stockQty < 10).length;
    const pendingQuotes = state.inquiries.filter(i => i.status === 'Pending').length;

    const content = document.getElementById('admin-content-view');
    content.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Dashboard Overview</h2>
          <p style="font-size:0.85rem; color:var(--admin-text-light); margin-top:4px;">Welcome back, ${state.role}! Here is what is happening in your sanitary store.</p>
        </div>
        <button class="btn-primary" onclick="window.AdminPanel.exportCSV('orders')"><i data-lucide="download"></i> Export Sales Summary</button>
      </div>

      <!-- Stats Grid -->
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-info">
            <h4>Total Revenue</h4>
            <div class="stat-value">₹${revenue.toLocaleString('en-IN')}</div>
            <div class="stat-trend trend-up"><i data-lucide="arrow-up-right" style="width:14px;"></i> +18.4% this month</div>
          </div>
          <div class="stat-icon-container">
            <i data-lucide="indian-rupee"></i>
          </div>
        </div>
        
        <div class="stat-card">
          <div class="stat-info">
            <h4>Concurred Orders</h4>
            <div class="stat-value">${totalOrders}</div>
            <div class="stat-trend trend-up"><i data-lucide="arrow-up-right" style="width:14px;"></i> +12% vs last week</div>
          </div>
          <div class="stat-icon-container">
            <i data-lucide="shopping-bag"></i>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-info">
            <h4>Low Stock Alerts</h4>
            <div class="stat-value" style="color: ${lowStockCount > 0 ? 'var(--admin-accent-gold)' : 'inherit'};">${lowStockCount} items</div>
            <div class="stat-trend trend-down"><i data-lucide="alert-triangle" style="width:14px;"></i> Action recommended</div>
          </div>
          <div class="stat-icon-container gold">
            <i data-lucide="package-search"></i>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-info">
            <h4>B2B Quote Requests</h4>
            <div class="stat-value">${pendingQuotes} pending</div>
            <div class="stat-trend trend-up"><i data-lucide="users" style="width:14px;"></i> Architects & Builders</div>
          </div>
          <div class="stat-icon-container">
            <i data-lucide="file-text"></i>
          </div>
        </div>
      </div>

      <!-- Business Analytics Charts Grid -->
      <div class="dashboard-grid-2">
        <div class="dashboard-card">
          <div class="card-header">
            <h3 class="card-title">Sales & Orders Trend (2026)</h3>
            <span style="font-size:0.75rem; color:var(--admin-text-light);">Monthly Insights (in Lakhs)</span>
          </div>
          <div style="position:relative; height:280px; width:100%;">
            <canvas id="salesChart"></canvas>
          </div>
        </div>

        <div class="dashboard-card">
          <div class="card-header">
            <h3 class="card-title">Top Selling Categories</h3>
          </div>
          <div style="position:relative; height:280px; width:100%; display:flex; justify-content:center; align-items:center;">
            <canvas id="categoryChart"></canvas>
          </div>
        </div>
      </div>

      <!-- Bottom Dashboard Lists Grid -->
      <div class="dashboard-grid-2">
        <!-- Recent Orders -->
        <div class="dashboard-card">
          <div class="card-header">
            <h3 class="card-title">Recent Customer Orders</h3>
            <button onclick="location.hash='#orders'" style="font-size:0.8rem; color:var(--admin-primary); font-weight:600;">View All</button>
          </div>
          <div class="table-container">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Date</th>
                  <th>Total</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                ${state.orders.slice(0, 5).map(o => `
                  <tr>
                    <td><strong>${o.id}</strong></td>
                    <td>${o.customerName}</td>
                    <td>${o.date}</td>
                    <td>₹${o.total.toLocaleString('en-IN')}</td>
                    <td><span class="badge-status badge-${o.status.toLowerCase().replace(' ', '')}">${o.status}</span></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Hot B2B Leads -->
        <div class="dashboard-card">
          <div class="card-header">
            <h3 class="card-title">Pending B2B Inquiries</h3>
            <button onclick="location.hash='#enquiries'" style="font-size:0.8rem; color:var(--admin-primary); font-weight:600;">Manage Inbox</button>
          </div>
          <div style="display:flex; flex-direction:column; gap:12px;">
            ${state.inquiries.filter(i => i.status === 'Pending').slice(0, 3).map(i => `
              <div style="padding:12px; border:1px solid var(--admin-border); border-radius:8px; font-size:0.8rem;">
                <div class="flex justify-between" style="margin-bottom:4px;">
                  <strong>${i.business}</strong>
                  <span style="font-size:0.7rem; color:var(--admin-accent-gold); font-weight:700; text-transform:uppercase;">${i.type}</span>
                </div>
                <div style="color:var(--admin-text-secondary); margin-bottom:4px;">Lead: ${i.name} (${i.city})</div>
                <div style="font-style:italic; color:var(--admin-text-light); text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">"${i.message}"</div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();
    initDashboardCharts();
  }

  // INITIALIZE CHARTS
  function initDashboardCharts() {
    const ctxSales = document.getElementById('salesChart');
    const ctxCategory = document.getElementById('categoryChart');
    if (!ctxSales || !ctxCategory) return;

    // Destroy existing charts to prevent memory leaks/glitches if they exist
    if (window.salesChartInstance) window.salesChartInstance.destroy();
    if (window.categoryChartInstance) window.categoryChartInstance.destroy();

    const isDark = document.body.classList.contains('admin-dark-theme');
    const gridColor = isDark ? '#334155' : '#E5E7EB';
    const textColor = isDark ? '#CBD5E1' : '#4B5563';

    // Sales Line Chart
    window.salesChartInstance = new Chart(ctxSales, {
      type: 'line',
      data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [{
          label: 'Revenue (₹ in Lakhs)',
          data: [12.5, 15.8, 18.2, 24.5, 21.0, 28.5],
          borderColor: '#2563EB',
          borderWidth: 3,
          backgroundColor: 'rgba(37, 99, 235, 0.05)',
          fill: true,
          tension: 0.4,
          yAxisID: 'y1'
        }, {
          label: 'Orders Count',
          data: [65, 84, 98, 120, 110, 145],
          borderColor: '#D4AF37',
          borderWidth: 2,
          backgroundColor: 'transparent',
          borderDash: [5, 5],
          tension: 0.4,
          yAxisID: 'y2'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { labels: { color: textColor, font: { family: 'Inter' } } }
        },
        scales: {
          x: { grid: { color: gridColor }, ticks: { color: textColor } },
          y1: { 
            position: 'left',
            grid: { color: gridColor }, 
            ticks: { color: textColor, callback: value => '₹' + value + 'L' } 
          },
          y2: { 
            position: 'right',
            grid: { drawOnChartArea: false }, 
            ticks: { color: textColor } 
          }
        }
      }
    });

    // Category Doughnut Chart
    window.categoryChartInstance = new Chart(ctxCategory, {
      type: 'doughnut',
      data: {
        labels: ['Toilets & WC', 'Wash Basins', 'Faucets', 'Showers', 'Others'],
        datasets: [{
          data: [35, 20, 15, 12, 18],
          backgroundColor: ['#2563EB', '#3B82F6', '#60A5FA', '#D4AF37', '#CBD5E1'],
          borderWidth: isDark ? 2 : 1,
          borderColor: isDark ? '#1E293B' : '#FFF'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { color: textColor, font: { family: 'Inter' } } }
        },
        cutout: '65%'
      }
    });
  }

  // RENDER: PRODUCTS CATALOG VIEW
  function renderProducts() {
    const content = document.getElementById('admin-content-view');
    
    // Filter the PRODUCTS array based on query
    let filteredList = PRODUCTS;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      filteredList = PRODUCTS.filter(p => 
        p.name.toLowerCase().includes(q) || 
        p.brand.toLowerCase().includes(q) || 
        p.category.toLowerCase().includes(q) ||
        (p.specs?.["SKU"] && p.specs["SKU"].toLowerCase().includes(q))
      );
    }

    content.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Product Catalog</h2>
          <p style="font-size:0.85rem; color:var(--admin-text-light); margin-top:4px;">Manage your premium catalog items, inventory limits, and spec variants.</p>
        </div>
        <div class="flex" style="gap:12px;">
          <button class="btn-secondary" onclick="window.AdminPanel.exportCSV('products')"><i data-lucide="file-text"></i> Export CSV</button>
          <button class="btn-primary" onclick="window.AdminPanel.toggleProductDrawer(true)"><i data-lucide="plus"></i> Add Product</button>
        </div>
      </div>

      <div class="dashboard-card">
        <div class="table-container">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Brand</th>
                <th>Category</th>
                <th>Price (INR)</th>
                <th>Stock</th>
                <th>Status</th>
                <th style="text-align:right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filteredList.map(p => {
                const finalPrice = p.price * (1 - p.discount/100);
                const stockVal = p.stockQty !== undefined ? p.stockQty : (p.stockStatus === 'Low Stock' ? 4 : (p.inStock ? 28 : 0));
                
                let stockClass = "healthy";
                if (stockVal === 0) stockClass = "critical";
                else if (stockVal < 10) stockClass = "low";

                return `
                  <tr>
                    <td>
                      <div class="flex align-center" style="gap:12px;">
                        <img src="${p.images?.[0] || 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=80&q=80'}" class="tbl-product-thumb" alt="${p.name}">
                        <div>
                          <div style="font-weight:600; color:var(--admin-text-primary); max-width:280px; text-overflow:ellipsis; overflow:hidden; white-space:nowrap;">${p.name}</div>
                          <span style="font-size:0.7rem; color:var(--admin-text-light);">SKU: ${p.specs?.["SKU"] || p.id}</span>
                        </div>
                      </div>
                    </td>
                    <td><strong>${p.brand}</strong></td>
                    <td>${p.category}</td>
                    <td>
                      <div><strong>₹${finalPrice.toLocaleString('en-IN')}</strong></div>
                      ${p.discount > 0 ? `<span style="font-size:0.7rem; text-decoration:line-through; color:var(--admin-text-light);">₹${p.price.toLocaleString('en-IN')}</span>` : ''}
                    </td>
                    <td>
                      <span class="badge-status badge-${stockClass}">${stockVal} in stock</span>
                    </td>
                    <td>
                      <span class="badge-status badge-${p.inStock ? 'active' : 'out'}">${p.inStock ? 'ACTIVE' : 'DRAFT'}</span>
                    </td>
                    <td>
                      <div class="tbl-actions" style="justify-content:flex-end;">
                        <!-- Preview link to storefront -->
                        <a href="index.html#product-detail?id=${p.id}" target="_blank" class="action-icon-btn" title="View in Store"><i data-lucide="external-link" style="width:16px;"></i></a>
                        <button onclick="window.AdminPanel.toggleProductDrawer(true, ${p.id})" class="action-icon-btn edit" title="Edit"><i data-lucide="edit-3" style="width:16px;"></i></button>
                        <button onclick="window.AdminPanel.duplicateProduct(${p.id})" class="action-icon-btn duplicate" title="Duplicate"><i data-lucide="copy" style="width:16px;"></i></button>
                        <button onclick="window.AdminPanel.deleteProduct(${p.id})" class="action-icon-btn delete" title="Delete"><i data-lucide="trash-2" style="width:16px;"></i></button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
              ${filteredList.length === 0 ? `
                <tr>
                  <td colspan="7" style="text-align:center; padding: 40px; color:var(--admin-text-light);">
                    <i data-lucide="search-code" style="width:40px; height:40px; margin-bottom:10px;"></i>
                    <p>No products match your search queries.</p>
                  </td>
                </tr>
              ` : ''}
            </tbody>
          </table>
        </div>
      </div>
    `;

    lucide.createIcons();
  }

  // RENDER: ORDERS VIEW
  function renderOrders() {
    const content = document.getElementById('admin-content-view');
    
    let filteredOrders = state.orders;
    if (state.searchQuery) {
      const q = state.searchQuery.toLowerCase();
      filteredOrders = state.orders.filter(o => 
        o.id.toLowerCase().includes(q) || 
        o.customerName.toLowerCase().includes(q) || 
        o.status.toLowerCase().includes(q)
      );
    }

    content.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Order Shipments</h2>
          <p style="font-size:0.85rem; color:var(--admin-text-light); margin-top:4px;">Fulfill orders, check payment status, print packing slips and shipping labels.</p>
        </div>
        <button class="btn-secondary" onclick="window.AdminPanel.exportCSV('orders')"><i data-lucide="file-text"></i> Export Excel</button>
      </div>

      <div class="dashboard-card">
        <div class="table-container">
          <table class="admin-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer Name</th>
                <th>Purchase Date</th>
                <th>Total Bill</th>
                <th>Fulfillment Status</th>
                <th style="text-align:right;">Actions</th>
              </tr>
            </thead>
            <tbody>
              ${filteredOrders.map(o => `
                <tr>
                  <td><strong>${o.id}</strong></td>
                  <td>
                    <div><strong>${o.customerName}</strong></div>
                    <span style="font-size:0.7rem; color:var(--admin-text-light);">${o.email}</span>
                  </td>
                  <td>${o.date}</td>
                  <td><strong>₹${o.total.toLocaleString('en-IN')}</strong></td>
                  <td>
                    <select class="admin-form-input" style="padding:4px 8px; width:130px; font-size:0.8rem; font-weight:600; display:inline-block;" 
                      onchange="window.AdminPanel.updateOrderStatus('${o.id}', this.value)">
                      <option value="Pending" ${o.status === 'Pending' ? 'selected' : ''}>Pending</option>
                      <option value="Processing" ${o.status === 'Processing' ? 'selected' : ''}>Processing</option>
                      <option value="Shipped" ${o.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                      <option value="Delivered" ${o.status === 'Delivered' ? 'selected' : ''}>Delivered</option>
                      <option value="Cancelled" ${o.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                    </select>
                  </td>
                  <td>
                    <div class="tbl-actions" style="justify-content:flex-end;">
                      <button onclick="window.AdminPanel.printInvoice('${o.id}')" class="btn-secondary" style="padding:6px 12px; font-size:0.75rem;"><i data-lucide="printer" style="width:14px;"></i> Invoice</button>
                      <button onclick="window.AdminPanel.printShippingLabel('${o.id}')" class="btn-primary" style="padding:6px 12px; font-size:0.75rem;"><i data-lucide="tag" style="width:14px;"></i> Label</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
              ${filteredOrders.length === 0 ? `
                <tr>
                  <td colspan="6" style="text-align:center; padding: 40px; color:var(--admin-text-light);">
                    <p>No orders found matching search criteria.</p>
                  </td>
                </tr>
              ` : ''}
            </tbody>
          </table>
        </div>
      </div>
    `;

    lucide.createIcons();
  }

  // RENDER: B2B INQUIRIES VIEW
  function renderEnquiries() {
    const content = document.getElementById('admin-content-view');
    content.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">B2B Quote Desk</h2>
          <p style="font-size:0.85rem; color:var(--admin-text-light); margin-top:4px;">Incoming project inquiries from Builders, Contractors, Architects, and Interior Designers.</p>
        </div>
        <button class="btn-secondary" onclick="window.AdminPanel.exportCSV('enquiries')"><i data-lucide="download"></i> Export Inquiries (CSV)</button>
      </div>

      <div style="display:grid; grid-template-columns:1fr; gap:20px;">
        ${state.inquiries.map(inq => `
          <div class="quote-card">
            <div class="flex justify-between" style="border-bottom:1px solid var(--admin-border); padding-bottom:12px; margin-bottom:12px; align-items:center;">
              <div>
                <span class="badge-status badge-healthy" style="margin-right:8px;">${inq.type}</span>
                <strong style="font-size:1.1rem; color:var(--admin-text-primary);">${inq.business}</strong>
              </div>
              <div class="flex align-center" style="gap:12px;">
                <span style="font-size:0.8rem; color:var(--admin-text-light);">${inq.date}</span>
                <select class="admin-form-input" style="padding:4px 8px; width:120px; font-size:0.8rem;" onchange="window.AdminPanel.updateInquiryStatus('${inq.id}', this.value)">
                  <option value="Pending" ${inq.status === 'Pending' ? 'selected' : ''}>Pending</option>
                  <option value="Processed" ${inq.status === 'Processed' ? 'selected' : ''}>Processed</option>
                  <option value="Ignored" ${inq.status === 'Ignored' ? 'selected' : ''}>Ignored</option>
                </select>
              </div>
            </div>
            
            <div class="grid" style="grid-template-columns:repeat(auto-fit, minmax(200px, 1fr)); gap:15px; margin-bottom:15px; font-size:0.85rem; color:var(--admin-text-secondary);">
              <div><strong>Contact Person:</strong> ${inq.name}</div>
              <div><strong>Phone:</strong> ${inq.phone}</div>
              <div><strong>Email:</strong> ${inq.email}</div>
              <div><strong>City/Region:</strong> ${inq.city}</div>
              <div><strong>Estimated Scale:</strong> ${inq.projectSize}</div>
            </div>
            
            <div style="background-color:var(--admin-bg-primary); padding:15px; border-radius:6px; border:1px solid var(--admin-border); font-size:0.85rem; color:var(--admin-text-secondary);">
              <strong style="display:block; margin-bottom:6px; font-size:0.8rem; color:var(--admin-text-primary);">PROJECT BRIEF & MESSAGE:</strong>
              "${inq.message}"
            </div>
            
            <div class="flex justify-between" style="margin-top:15px; align-items:center;">
              <span style="font-size:0.75rem; color:var(--admin-text-light);">Quote Desk ID: ${inq.id}</span>
              <button onclick="alert('B2B Quote email draft opened: sending to ${inq.email}')" class="btn-primary" style="padding:6px 12px; font-size:0.75rem;"><i data-lucide="mail-check" style="width:14px;"></i> Reply Quote</button>
            </div>
          </div>
        `).join('')}
      </div>
    `;

    lucide.createIcons();
  }

  // RENDER: MARKETING & COUPON VIEW
  function renderMarketing() {
    const content = document.getElementById('admin-content-view');
    content.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Marketing & Promos</h2>
          <p style="font-size:0.85rem; color:var(--admin-text-light); margin-top:4px;">Manage promotional campaigns, flat discounts, and cart coupon code offers.</p>
        </div>
      </div>

      <div class="dashboard-grid-2">
        <!-- Coupon Form -->
        <div class="dashboard-card">
          <div class="card-header">
            <h3 class="card-title">Create Promo Coupon</h3>
          </div>
          <form id="coupon-form" onsubmit="window.AdminPanel.createCoupon(event)">
            <div class="admin-form-group">
              <label for="coupon-code">Coupon Code (Uppercase, no spaces)</label>
              <input type="text" id="coupon-code" class="admin-form-input" placeholder="e.g. GANPATI25" required>
            </div>
            
            <div class="admin-form-grid-2">
              <div class="admin-form-group">
                <label for="coupon-type">Discount Type</label>
                <select id="coupon-type" class="admin-form-input" required>
                  <option value="percentage">Percentage (%)</option>
                  <option value="flat">Flat Value (INR)</option>
                  <option value="freeship">Free Shipping</option>
                </select>
              </div>
              <div class="admin-form-group">
                <label for="coupon-value">Discount Value</label>
                <input type="number" id="coupon-value" class="admin-form-input" placeholder="e.g. 25" required>
              </div>
            </div>

            <div class="admin-form-grid-2">
              <div class="admin-form-group">
                <label for="coupon-min-cart">Min. Cart Value (INR)</label>
                <input type="number" id="coupon-min-cart" class="admin-form-input" placeholder="e.g. 10000" value="0">
              </div>
              <div class="admin-form-group">
                <label for="coupon-expiry">Expiry Date</label>
                <input type="date" id="coupon-expiry" class="admin-form-input" required>
              </div>
            </div>

            <button type="submit" class="btn-primary w-full" style="justify-content:center;"><i data-lucide="plus-circle"></i> Generate Coupon</button>
          </form>
        </div>

        <!-- Coupons List -->
        <div class="dashboard-card">
          <div class="card-header">
            <h3 class="card-title">Active Campaign Codes</h3>
          </div>
          <div class="table-container">
            <table class="admin-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Discount</th>
                  <th>Min Cart</th>
                  <th>Status</th>
                  <th style="text-align:right;">Action</th>
                </tr>
              </thead>
              <tbody>
                ${state.coupons.map(c => `
                  <tr>
                    <td><strong>${c.code}</strong></td>
                    <td>${c.type === 'percentage' ? `${c.value}%` : (c.type === 'flat' ? `₹${c.value}` : 'Free Delivery')}</td>
                    <td>₹${c.minCart}</td>
                    <td>
                      <span class="badge-status badge-${c.active ? 'healthy' : 'critical'}">${c.active ? 'ACTIVE' : 'DISABLED'}</span>
                    </td>
                    <td>
                      <div class="tbl-actions" style="justify-content:flex-end;">
                        <button onclick="window.AdminPanel.toggleCoupon('${c.code}')" class="btn-secondary" style="padding:4px 8px; font-size:0.7rem;">
                          ${c.active ? 'Disable' : 'Enable'}
                        </button>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();
  }

  // RENDER: HOMEPAGE CUSTOMIZER VIEW
  function renderHomepage() {
    const content = document.getElementById('admin-content-view');
    content.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Storefront Editor</h2>
          <p style="font-size:0.85rem; color:var(--admin-text-light); margin-top:4px;">Customize headers, landing page sliders, and alert banners in real-time.</p>
        </div>
      </div>

      <div class="dashboard-card" style="max-width:800px;">
        <div class="card-header" style="border-bottom:1px solid var(--admin-border); padding-bottom:12px; margin-bottom:20px;">
          <h3 class="card-title">Visual Layout Customizer</h3>
        </div>
        <form id="homepage-customizer-form" onsubmit="window.AdminPanel.saveHomepageSettings(event)">
          <div class="admin-form-group">
            <label for="set-hero-title">Main Hero Slide Title</label>
            <input type="text" id="set-hero-title" class="admin-form-input" value="${state.homepage.heroTitle}" required>
          </div>
          
          <div class="admin-form-group">
            <label for="set-hero-desc">Main Hero Subtext Description</label>
            <textarea id="set-hero-desc" class="admin-form-input" rows="3" required>${state.homepage.heroDesc}</textarea>
          </div>

          <div class="admin-form-group">
            <label for="set-hero-image">Hero Background Image URL (Unsplash / CDN Link)</label>
            <input type="url" id="set-hero-image" class="admin-form-input" value="${state.homepage.heroImage}" required>
          </div>

          <div class="admin-form-group" style="margin-bottom:30px;">
            <label for="set-promo-text">Top Promo Announcement Alert Banner</label>
            <input type="text" id="set-promo-text" class="admin-form-input" value="${state.homepage.promoText}" required>
          </div>

          <div class="flex" style="gap:12px; justify-content:flex-end;">
            <button type="reset" class="btn-secondary">Reset Changes</button>
            <button type="submit" class="btn-primary"><i data-lucide="check-square"></i> Push Changes Online</button>
          </div>
        </form>
      </div>
    `;

    lucide.createIcons();
  }

  // RENDER: SYSTEM SETTINGS VIEW (Audit logs, roles and backups)
  function renderSettings() {
    const content = document.getElementById('admin-content-view');
    content.innerHTML = `
      <div class="page-header">
        <div>
          <h2 class="page-title">Enterprise System Settings</h2>
          <p style="font-size:0.85rem; color:var(--admin-text-light); margin-top:4px;">Supervise user roles, backup databases, audit operations history, and reset default databases.</p>
        </div>
      </div>

      <div class="dashboard-grid-2">
        <!-- Permissions / Role status card -->
        <div class="dashboard-card">
          <div class="card-header">
            <h3 class="card-title">Role Privileges Simulator</h3>
          </div>
          
          <div style="background-color:var(--admin-bg-primary); padding:15px; border-radius:8px; border:1px solid var(--admin-border); margin-bottom:20px; font-size:0.85rem;">
            <strong style="display:block; margin-bottom:8px; color:var(--admin-primary);">ACTIVE ROLE: ${state.role}</strong>
            <ul style="padding-left:20px; color:var(--admin-text-secondary); line-height:1.8;">
              ${state.role === 'Super Admin' ? `
                <li>All CRUD privileges allowed.</li>
                <li>Audit logs management access.</li>
                <li>Homepage builder customizations enabled.</li>
                <li>Coupon builder modules active.</li>
              ` : (state.role === 'Inventory Staff' ? `
                <li style="color:#F59E0B;">RESTRICTED ACCESS</li>
                <li>Can only modify product stock levels.</li>
                <li>Cannot modify prices, descriptions, delete items or add new products.</li>
                <li>Cannot access marketing tools or coupon managers.</li>
              ` : `
                <li style="color:#EF4444;">SALES PRIVILEGES ONLY</li>
                <li>Can update order shipment status only.</li>
                <li>Can print invoices and shipping barcodes.</li>
                <li>Cannot add, edit or duplicate products.</li>
                <li>Cannot change site customizer settings.</li>
              `)}
            </ul>
          </div>
          
          <button class="btn-secondary w-full" style="justify-content:center; color:#EF4444; border-color:rgba(239,68,68,0.2);" onclick="window.AdminPanel.resetDatabase()">
            <i data-lucide="refresh-cw"></i> Reset Database to Factory Settings
          </button>
        </div>

        <!-- System Audit Log -->
        <div class="dashboard-card">
          <div class="card-header">
            <h3 class="card-title">Security Audit History</h3>
            <button onclick="window.AdminPanel.clearAuditLogs()" style="font-size:0.8rem; color:#EF4444; font-weight:600;">Clear Logs</button>
          </div>
          
          <div style="max-height:350px; overflow-y:auto; border:1px solid var(--admin-border); border-radius:8px; background-color:var(--admin-bg-primary); padding:10px;">
            ${state.auditLogs.map(log => `
              <div style="padding:10px; border-bottom:1px solid var(--admin-border); font-size:0.75rem;">
                <div class="flex justify-between" style="color:var(--admin-text-light); margin-bottom:4px;">
                  <span>${log.timestamp}</span>
                  <span style="font-weight:700; color:var(--admin-accent-gold);">${log.role}</span>
                </div>
                <div><strong>${log.action}:</strong> <span style="color:var(--admin-text-secondary);">${log.details}</span></div>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    `;

    lucide.createIcons();
  }

  // Clear Audit Logs
  function clearAuditLogs() {
    if (!checkPermission("modify_settings")) return;
    if (confirm("Are you sure you want to clear security audit logs?")) {
      state.auditLogs = [];
      setStorage('bathlux_audit_logs', []);
      showToast("Security audit history cleared", "success");
      renderSettings();
    }
  }

  // Reset database back to hardcoded defaults
  function resetDatabase() {
    if (!checkPermission("modify_settings")) return;
    if (confirm("Are you sure you want to restore the entire sanitary database? All custom products, coupons, and orders will be deleted.")) {
      localStorage.removeItem('bathlux_products');
      localStorage.removeItem('bathlux_orders');
      localStorage.removeItem('bathlux_inquiries');
      localStorage.removeItem('bathlux_coupons');
      localStorage.removeItem('bathlux_homepage');
      localStorage.removeItem('bathlux_audit_logs');
      
      showToast("Restoring default data...", "success");
      setTimeout(() => {
        window.location.reload();
      }, 1000);
    }
  }

  // --- APP THEME CONTROL ---
  function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('admin-dark-theme');
    
    if (isDark) {
      body.classList.remove('admin-dark-theme');
      body.classList.add('admin-light-theme');
      state.theme = 'light';
    } else {
      body.classList.remove('admin-light-theme');
      body.classList.add('admin-dark-theme');
      state.theme = 'dark';
    }
    
    localStorage.setItem('bathlux_admin_theme', state.theme);
    
    // Toggle visual icons
    const sunIcons = document.querySelectorAll('.sun-icon-admin');
    const moonIcons = document.querySelectorAll('.moon-icon-admin');
    sunIcons.forEach(el => el.style.display = state.theme === 'dark' ? 'block' : 'none');
    moonIcons.forEach(el => el.style.display = state.theme === 'light' ? 'block' : 'none');
    
    // Refresh dashboard charts if on dashboard to match theme grid colors
    if (state.activeTab === 'dashboard') {
      initDashboardCharts();
    }
  }

  function initTheme() {
    const body = document.body;
    body.className = state.theme === 'dark' ? 'admin-dark-theme' : 'admin-light-theme';
    
    const sunIcons = document.querySelectorAll('.sun-icon-admin');
    const moonIcons = document.querySelectorAll('.moon-icon-admin');
    sunIcons.forEach(el => el.style.display = state.theme === 'dark' ? 'block' : 'none');
    moonIcons.forEach(el => el.style.display = state.theme === 'light' ? 'block' : 'none');
  }

  // --- TOAST NOTIFICATIONS ---
  function showToast(message, type = "success") {
    const toast = document.createElement('div');
    toast.className = `admin-toast ${type}`;
    toast.style.cssText = `
      position: fixed;
      bottom: 24px;
      right: 24px;
      background: ${type === 'success' ? '#10B981' : '#EF4444'};
      color: white;
      padding: 12px 24px;
      border-radius: 8px;
      font-size: 0.85rem;
      font-weight: 700;
      box-shadow: 0 4px 12px rgba(0,0,0,0.15);
      z-index: 9999;
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    `;
    toast.innerText = message;
    document.body.appendChild(toast);
    
    // Animate in
    setTimeout(() => {
      toast.style.opacity = '1';
      toast.style.transform = 'translateY(0)';
    }, 10);

    // Animate out
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(-20px)';
      setTimeout(() => {
        document.body.removeChild(toast);
      }, 300);
    }, 3000);
  }

  // --- NOTIFICATIONS DROPDOWN ---
  function toggleNotifications() {
    const drop = document.getElementById('admin-notifications');
    if (drop) {
      const isVisible = drop.style.display === 'block';
      drop.style.display = isVisible ? 'none' : 'block';
      if (!isVisible) {
        // Clear count
        const count = document.getElementById('notifications-count');
        if (count) count.style.display = 'none';
      }
    }
  }

  // Close dropdowns on click outside
  document.addEventListener('click', function(e) {
    const bellBtn = e.target.closest('[title="Notifications"]');
    const drop = document.getElementById('admin-notifications');
    if (!bellBtn && drop && drop.style.display === 'block') {
      drop.style.display = 'none';
    }
  });

  // --- ROLE MANAGER ---
  function changeRole(newRole) {
    state.role = newRole;
    logAction("Role Switched", `Switched administrator profile to ${newRole}`);
    showToast(`Logged in as ${newRole}`, "success");
    
    // Update profile badges
    const badge = document.getElementById('avatar-badge');
    const name = document.getElementById('profile-name');
    const role = document.getElementById('profile-role');
    
    if (badge && name && role) {
      if (newRole === 'Super Admin') {
        badge.innerText = "SA";
        badge.style.backgroundColor = "var(--admin-primary)";
        name.innerText = "Super Admin";
        role.innerText = "All Access";
      } else if (newRole === 'Inventory Staff') {
        badge.innerText = "IS";
        badge.style.backgroundColor = "var(--admin-accent-gold)";
        name.innerText = "Inventory Staff";
        role.innerText = "Warehouse Access";
      } else {
        badge.innerText = "SA";
        badge.style.backgroundColor = "#10B981";
        name.innerText = "Sales Agent";
        role.innerText = "Billing Access";
      }
    }

    // Reload active tab to sync with privileges
    router();
  }

  // --- LOGIN ROUTING ENGINE ---
  function handleLogin(event) {
    event.preventDefault();
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-password').value;

    if (email === "admin@bathlux.com" && pass === "admin123") {
      state.isLoggedIn = true;
      localStorage.setItem('bathlux_admin_logged_in', 'true');
      showToast("Access Granted. Welcome to Ganpati sale's HQ", "success");
      
      // Update hash to dashboard
      location.hash = "#dashboard";
      initLayoutShell();
      router();
    } else {
      showToast("Access Denied: Invalid administrator credentials", "error");
    }
  }

  function logout() {
    state.isLoggedIn = false;
    localStorage.removeItem('bathlux_admin_logged_in');
    location.hash = "#login";
    router();
  }

  // Render Login Card View
  function renderLoginView() {
    const viewport = document.getElementById('admin-viewport');
    viewport.innerHTML = `
      <div class="login-container">
        <div class="login-bg-pattern"></div>
        <div class="login-card">
          <div class="login-logo">
            <span class="logo-main" style="color: white;">GANPATI SALE'S</span>
            <div class="logo-sub">ENTERPRISE ADMIN</div>
          </div>
          <h2 class="login-title">Administrator Portal</h2>
          <form id="admin-login-form" onsubmit="window.AdminPanel.handleLogin(event)">
            <div class="login-form-group">
              <label for="login-email">SECURE EMAIL ADDRESS</label>
              <input type="email" id="login-email" class="login-input" placeholder="admin@bathlux.com" required value="admin@bathlux.com">
            </div>
            <div class="login-form-group" style="margin-bottom: 24px;">
              <label for="login-password">PORTAL KEY / PASSWORD</label>
              <input type="password" id="login-password" class="login-input" placeholder="••••••••" required value="admin123">
            </div>
            <div class="login-actions">
              <label style="display:flex; align-items:center; gap:6px;">
                <input type="checkbox" checked style="accent-color:var(--admin-primary)"> Remember Portal
              </label>
              <a onclick="alert('Password reset simulation: Contact systems administrator or IT desk.')" style="color:var(--admin-accent-gold); cursor:pointer;">Reset Key?</a>
            </div>
            <button type="submit" class="btn-login">ESTABLISH SECURE LINK</button>
          </form>
          <div style="margin-top:20px; text-align:center; font-size:0.75rem; color:var(--admin-text-light);">
            Demo account: admin@bathlux.com / admin123
          </div>
        </div>
      </div>
    `;
  }

  // Build the layout frame around the pages
  function initLayoutShell() {
    const viewport = document.getElementById('admin-viewport');
    viewport.innerHTML = `
      <div class="admin-layout">
        <aside class="admin-sidebar">
          <div class="sidebar-header">
            <div class="sidebar-logo">
              <span class="logo-main">GANPATI SALE'S</span>
              <span class="logo-sub">ENTERPRISE</span>
            </div>
          </div>
          <div class="sidebar-menu-container">
            <div class="sidebar-submenu-title">Core</div>
            <ul class="sidebar-menu-list">
              <li class="sidebar-menu-item" id="menu-dashboard"><a onclick="location.hash='#dashboard'"><i data-lucide="layout-dashboard"></i>Dashboard</a></li>
              <li class="sidebar-menu-item" id="menu-products"><a onclick="location.hash='#products'"><i data-lucide="package"></i>Products</a></li>
              <li class="sidebar-menu-item" id="menu-orders"><a onclick="location.hash='#orders'"><i data-lucide="shopping-cart"></i>Orders</a></li>
            </ul>
            <div class="sidebar-submenu-title">Customers & B2B</div>
            <ul class="sidebar-menu-list">
              <li class="sidebar-menu-item" id="menu-enquiries"><a onclick="location.hash='#enquiries'"><i data-lucide="mail"></i>B2B Enquiries</a></li>
            </ul>
            <div class="sidebar-submenu-title">Customizations</div>
            <ul class="sidebar-menu-list">
              <li class="sidebar-menu-item" id="menu-marketing"><a onclick="location.hash='#marketing'"><i data-lucide="ticket"></i>Coupons</a></li>
              <li class="sidebar-menu-item" id="menu-homepage"><a onclick="location.hash='#homepage'"><i data-lucide="home"></i>Homepage Settings</a></li>
            </ul>
            <div class="sidebar-submenu-title">System</div>
            <ul class="sidebar-menu-list">
              <li class="sidebar-menu-item" id="menu-settings"><a onclick="location.hash='#settings'"><i data-lucide="settings"></i>Settings</a></li>
            </ul>
          </div>
          <div style="padding: 20px; border-top: 1px solid var(--admin-border);">
            <button class="btn-secondary w-full" onclick="window.AdminPanel.logout()" style="display:flex; justify-content:center; align-items:center; gap:8px;">
              <i data-lucide="log-out"></i> Logout
            </button>
          </div>
        </aside>
        
        <div style="display:flex; flex-direction:column; overflow:hidden; width:100%;">
          <header class="admin-header">
            <div class="header-search">
              <i data-lucide="search" style="width:16px; height:16px; color:var(--admin-text-light);"></i>
              <input type="text" placeholder="Search products, orders..." id="global-admin-search" oninput="window.AdminPanel.handleGlobalSearch(this.value)">
            </div>
            
            <div class="header-actions">
              <!-- Role Dropdown Selector -->
              <div class="flex align-center" style="gap:8px; border-right:1px solid var(--admin-border); padding-right:16px;">
                <span style="font-size:0.75rem; font-weight:600; color:var(--admin-text-light);">Role:</span>
                <select id="role-selector" class="admin-form-input" style="padding:4px 8px; width:140px; font-size:0.8rem;" onchange="window.AdminPanel.changeRole(this.value)">
                  <option value="Super Admin" ${state.role === 'Super Admin' ? 'selected' : ''}>Super Admin</option>
                  <option value="Inventory Staff" ${state.role === 'Inventory Staff' ? 'selected' : ''}>Inventory Staff</option>
                  <option value="Sales Agent" ${state.role === 'Sales Agent' ? 'selected' : ''}>Sales Agent</option>
                </select>
              </div>
            
              <!-- Theme Toggle -->
              <button class="header-action-btn" onclick="window.AdminPanel.toggleTheme()" title="Toggle Theme">
                <i data-lucide="sun" class="sun-icon-admin" style="display:none; width:20px; height:20px;"></i>
                <i data-lucide="moon" class="moon-icon-admin" style="width:20px; height:20px;"></i>
              </button>
              
              <!-- Notifications Dropdown -->
              <button class="header-action-btn" onclick="window.AdminPanel.toggleNotifications()" title="Notifications">
                <i data-lucide="bell" style="width:20px; height:20px;"></i>
                <span class="badge" id="notifications-count">3</span>
              </button>
              <div class="admin-notifications-dropdown" id="admin-notifications">
                <div class="notification-item"><strong>New B2B Lead</strong> - Malhotra Builders (Mumbai).</div>
                <div class="notification-item"><strong>Low Stock warning</strong> - Cera Rimless WC (4 left).</div>
                <div class="notification-item"><strong>Order ORD-88201</strong> - Pending approval.</div>
              </div>
              
              <!-- User Profile Details -->
              <div class="admin-profile" onclick="location.hash='#settings'">
                <div class="admin-avatar" id="avatar-badge">SA</div>
                <div class="admin-profile-info">
                  <div class="admin-profile-name" id="profile-name">Super Admin</div>
                  <div class="admin-profile-role" id="profile-role">All Access</div>
                </div>
              </div>
            </div>
          </header>
          
          <main class="admin-content" id="admin-content-view">
            <!-- DYNAMIC TAB RENDER CONTENT -->
          </main>
        </div>
      </div>
    `;

    initTheme();
    // Expose role UI updates
    changeRole(state.role);
  }

  // ROUTER CONTROLLER
  function router() {
    if (!state.isLoggedIn) {
      location.hash = "#login";
      renderLoginView();
      return;
    }

    const rawHash = location.hash || "#dashboard";
    const path = rawHash.split('?')[0];
    const cleanPath = path.startsWith('#') ? path.substring(1) : path;
    
    state.activeTab = cleanPath;

    // Check layout integrity, rebuild if needed
    const layoutExists = document.querySelector('.admin-layout');
    if (!layoutExists && cleanPath !== "login") {
      initLayoutShell();
    }

    // Update Sidebar Navigation state active links
    document.querySelectorAll('.sidebar-menu-item').forEach(el => el.classList.remove('active'));
    const activeMenuItem = document.getElementById(`menu-${cleanPath}`);
    if (activeMenuItem) activeMenuItem.classList.add('active');

    // Route rendering switch
    switch(cleanPath) {
      case "dashboard":
        renderDashboard();
        break;
      case "products":
        renderProducts();
        break;
      case "orders":
        renderOrders();
        break;
      case "enquiries":
        renderEnquiries();
        break;
      case "marketing":
        renderMarketing();
        break;
      case "homepage":
        renderHomepage();
        break;
      case "settings":
        renderSettings();
        break;
      case "login":
        renderLoginView();
        break;
      default:
        location.hash = "#dashboard";
        renderDashboard();
    }

    lucide.createIcons();
  }

  // --- WINDOW EXPORTS ---
  window.AdminPanel = {
    toggleProductDrawer,
    saveProduct,
    duplicateProduct,
    deleteProduct,
    updateOrderStatus,
    updateInquiryStatus,
    createCoupon,
    toggleCoupon,
    saveHomepageSettings,
    exportCSV,
    printInvoice,
    printShippingLabel,
    handleGlobalSearch,
    toggleTheme,
    toggleNotifications,
    changeRole,
    handleLogin,
    logout,
    resetDatabase,
    clearAuditLogs
  };

  // --- WINDOW LISTENER BINDINGS ---
  window.addEventListener('hashchange', router);
  window.addEventListener('DOMContentLoaded', () => {
    initTheme();
    router();
  });

})();
