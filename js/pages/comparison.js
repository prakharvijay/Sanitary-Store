/* ==========================================
   BathLux Sanitary Store Comparison Module
   ========================================== */

window.ComparisonModule = {
  toggleCompare: function(productId) {
    productId = parseInt(productId);
    const index = state.compareList.indexOf(productId);
    const product = getProductById(productId);
    if (!product) return;

    if (index > -1) {
      // Remove
      state.compareList.splice(index, 1);
      alert(`${product.name} removed from comparison list.`);
    } else {
      // Add
      if (state.compareList.length >= 3) {
        alert("Maximum limit reached. You can compare up to 3 products at a time. Remove an item first.");
        return;
      }
      state.compareList.push(productId);
      alert(`${product.name} added to comparison list.`);
    }

    saveCompare();
    
    // Highlight toggles across catalog
    document.querySelectorAll(`.compare-toggle-icon[data-id="${productId}"]`).forEach(btn => {
      btn.classList.toggle('active');
    });
  },

  updateCompareBar: function() {
    const bar = document.getElementById('compare-bar');
    const container = document.getElementById('compare-bar-items');
    const count = document.getElementById('compare-bar-count');

    if (!bar || !container || !count) return;

    if (state.compareList.length === 0) {
      bar.style.display = 'none';
      return;
    }

    count.innerText = state.compareList.length;
    bar.style.display = 'block';

    let html = '';
    state.compareList.forEach(id => {
      const p = getProductById(id);
      if (!p) return;
      html += `
        <div class="compare-bar-item">
          <img src="${p.images[0]}" alt="${p.name}">
          <span style="display:inline-block; max-width:140px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${p.name}</span>
          <button onclick="window.ComparisonModule.toggleCompare(${p.id})" style="color:#EF4444; font-weight:700; margin-left:5px;">&times;</button>
        </div>
      `;
    });

    container.innerHTML = html;
  },

  openCompareModal: function() {
    if (state.compareList.length === 0) return;

    const overlay = document.getElementById('compare-modal-overlay');
    const modal = document.getElementById('compare-modal');
    const tableContainer = document.getElementById('compare-modal-table-container');

    if (!overlay || !modal || !tableContainer) return;

    const products = state.compareList.map(id => getProductById(id)).filter(p => !!p);

    // Build side-by-side comparison matrix table
    let tableHtml = `
      <table class="specs-table" style="width:100%; text-align:left;">
        <thead>
          <tr style="border-bottom:2px solid var(--border-color);">
            <th style="padding:15px 10px; width:20%;">Specs Details</th>
            ${products.map(p => `
              <th style="padding:15px 10px; width:26%;">
                <div style="text-align:center;">
                  <img src="${p.images[0]}" alt="${p.name}" style="width:100%; height:120px; object-fit:cover; border-radius:6px; margin-bottom:10px;">
                  <h4 style="font-size:0.9rem; font-weight:600; line-height:1.3; height:2.6em; overflow:hidden; display:-webkit-box; -webkit-line-clamp:2; -webkit-box-orient:vertical;">${p.name}</h4>
                  <span style="font-size:0.75rem; text-transform:uppercase; color:var(--text-light); font-weight:700; display:block; margin:5px 0;">${p.brand}</span>
                </div>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          <!-- Price -->
          <tr>
            <td style="font-weight:700; padding:15px 10px;">Price Tag</td>
            ${products.map(p => {
              const fPrice = p.price * (1 - p.discount/100);
              return `<td style="padding:15px 10px; font-weight:700; color:var(--primary-blue); text-align:center;">₹${Math.round(fPrice).toLocaleString('en-IN')}</td>`;
            }).join('')}
          </tr>

          <!-- Rating -->
          <tr>
            <td style="font-weight:700; padding:15px 10px;">Customer Rating</td>
            ${products.map(p => `
              <td style="padding:15px 10px; text-align:center;">
                <span style="color:var(--accent-gold);">★</span> <strong>${p.rating}</strong> (${p.reviewsCount} reviews)
              </td>
            `).join('')}
          </tr>

          <!-- Stock -->
          <tr>
            <td style="font-weight:700; padding:15px 10px;">Stock Availability</td>
            ${products.map(p => `
              <td style="padding:15px 10px; text-align:center; color:${p.inStock ? '#10B981':'#EF4444'}; font-weight:700;">
                ${p.inStock ? 'Available':'Out of Stock'}
              </td>
            `).join('')}
          </tr>

          <!-- Dimensions -->
          <tr>
            <td style="font-weight:700; padding:15px 10px;">Dimensions</td>
            ${products.map(p => `
              <td style="padding:15px 10px; text-align:center; font-size:0.85rem;">
                ${p.specs['Dimensions'] || p.specs['Tile Size'] || p.specs['Size'] || p.specs['Width'] || 'N/A'}
              </td>
            `).join('')}
          </tr>

          <!-- Finish/Material -->
          <tr>
            <td style="font-weight:700; padding:15px 10px;">Finish & Material</td>
            ${products.map(p => `
              <td style="padding:15px 10px; text-align:center; font-size:0.85rem;">
                ${p.specs['Finish'] || p.specs['Material'] || 'N/A'}
              </td>
            `).join('')}
          </tr>

          <!-- Type/Installation -->
          <tr>
            <td style="font-weight:700; padding:15px 10px;">Installation Type</td>
            ${products.map(p => `
              <td style="padding:15px 10px; text-align:center; font-size:0.85rem;">
                ${p.specs['Type'] || p.specs['Installation'] || 'Standard'}
              </td>
            `).join('')}
          </tr>

          <!-- Action Buttons Row -->
          <tr style="border-bottom:none;">
            <td></td>
            ${products.map(p => `
              <td style="padding:20px 10px; text-align:center;">
                <div style="display:flex; flex-direction:column; gap:8px;">
                  <button class="btn-primary" style="font-size:0.75rem; padding:8px 12px;" onclick="window.ComparisonModule.closeCompareModal(); addToCart(${p.id}, 1, true);">Add to Cart</button>
                  <button class="btn-secondary" style="font-size:0.75rem; border-color:#EF4444; color:#EF4444; padding:6px 10px;" onclick="window.ComparisonModule.toggleCompare(${p.id}); window.ComparisonModule.openCompareModal();">Remove</button>
                </div>
              </td>
            `).join('')}
          </tr>
        </tbody>
      </table>
    `;

    tableContainer.innerHTML = tableHtml;
    
    // Show modal overlays
    overlay.classList.add('active');
    modal.classList.add('active');

    // Attach dismissal events
    document.getElementById('close-compare-modal').onclick = this.closeCompareModal;
    overlay.onclick = this.closeCompareModal;
  },

  closeCompareModal: function() {
    document.getElementById('compare-modal').classList.remove('active');
    document.getElementById('compare-modal-overlay').classList.remove('active');
  }
};

// Hook comparisons drawer triggers inside App DOM
document.addEventListener('DOMContentLoaded', () => {
  const trigger = document.getElementById('compare-trigger-btn');
  const clear = document.getElementById('compare-clear-btn');
  if (trigger) trigger.addEventListener('click', () => window.ComparisonModule.openCompareModal());
  if (clear) {
    clear.addEventListener('click', () => {
      state.compareList = [];
      saveCompare();
    });
  }
});
