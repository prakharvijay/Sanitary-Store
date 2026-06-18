/* ==========================================
   BathLux Sanitary Store Info & Help Page Renderer
   ========================================== */

window.InfoPage = {
  activeFaqIndex: -1,

  render: function(container, params = {}) {
    container.innerHTML = `
      <div class="container" style="margin-top:20px; padding-bottom:64px;">
        <!-- BREADCRUMB -->
        <div style="font-size:0.8rem; color:var(--text-light); margin-bottom:20px;">
          <a href="#landing">Home</a> / <span style="color:var(--text-primary);">Info & Help Center</span>
        </div>

        <!-- HERO HEADER -->
        <div class="info-hero">
          <h1>Showroom Info & Help Center</h1>
          <p>Find showroom directions, contact our luxury consultants, browse FAQs, and explore store policies.</p>
        </div>

        <!-- SHOWROOM & CONTACT GRID -->
        <div class="info-grid">
          <!-- Left Column: Showroom Address & Map -->
          <div class="showroom-card-panel">
            <h3 class="info-section-title"><i data-lucide="map-pin"></i> Luxury Showroom</h3>
            <div style="margin-bottom:20px;">
              <strong style="display:block; font-size:1.05rem; margin-bottom:4px; color:var(--accent-gold);">Ganpati sale's Dausa</strong>
              <p style="color:var(--text-secondary); font-size:0.9rem; line-height:1.6;">
                In Front of new petrol pump,<br>
                Sikandra road, Bandikui,<br>
                Dausa, Rajasthan - 303313
              </p>
            </div>

            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:15px; margin-bottom:20px; font-size:0.85rem; border-top:1px solid var(--border-color); border-bottom:1px solid var(--border-color); padding:15px 0;">
              <div>
                <strong><i data-lucide="clock" class="icon-sm" style="color:var(--primary-blue);"></i> Opening Hours</strong>
                <p style="color:var(--text-secondary); margin-top:4px;">Mon - Sat: 10 AM - 8 PM<br>Sun: 11 AM - 5 PM</p>
              </div>
              <div>
                <strong><i data-lucide="phone" class="icon-sm" style="color:var(--primary-blue);"></i> Direct Line</strong>
                <p style="color:var(--text-secondary); margin-top:4px;">
                  <a href="tel:+919461230050">+91 9461230050</a><br>
                  <a href="mailto:skgupta0050@gmail.com">skgupta0050@gmail.com</a>
                </p>
              </div>
            </div>

            <!-- Mock Interactive Map -->
            <div class="mock-map">
              <div class="map-visual">
                <div class="map-grid-pattern"></div>
                <div class="map-pin-indicator">
                  <div class="pin-ring"></div>
                  <div class="pin-point"></div>
                </div>
                <span class="map-label">Bandikui, Dausa, Rajasthan</span>
              </div>
              <div class="map-controls">
                <span>Showroom Location Map</span>
                <div style="display:flex; gap:5px;">
                  <button class="map-zoom-btn" onclick="alert('Zooming in showroom map...')">+</button>
                  <button class="map-zoom-btn" onclick="alert('Zooming out showroom map...')">-</button>
                </div>
              </div>
            </div>
          </div>

          <!-- Right Column: Contact/Inquiry Form -->
          <div class="contact-form-panel">
            <h3 class="info-section-title"><i data-lucide="mail"></i> Consult a Design Expert</h3>
            <p style="color:var(--text-secondary); font-size:0.85rem; margin-bottom:20px;">
              Plan your architectural bath space. Drop us an inquiry, and our specialized sanitary consultants will call you back within 24 hours.
            </p>

            <form id="info-contact-form" onsubmit="window.InfoPage.handleContactSubmit(event)">
              <div class="form-grid" style="grid-template-columns:1fr 1fr; gap:15px; margin-bottom:15px;">
                <div class="form-group">
                  <label for="contact-name">Your Name *</label>
                  <input type="text" id="contact-name" placeholder="John Doe" required style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-secondary);">
                </div>
                <div class="form-group">
                  <label for="contact-email">Email Address *</label>
                  <input type="email" id="contact-email" placeholder="john@example.com" required style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-secondary);">
                </div>
              </div>

              <div class="form-group" style="margin-bottom:15px;">
                <label for="contact-subject">Inquiry Subject *</label>
                <select id="contact-subject" required style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-secondary);">
                  <option value="">-- Choose Subject --</option>
                  <option value="Showroom Visit Booking">Book Showroom Consultant Visit</option>
                  <option value="Wholesale & Bulk Project Quotes">Wholesale & Project Procurement</option>
                  <option value="Product Sizing & Spec Guidance">Product Technical Specification Query</option>
                  <option value="Logistics & Custom Delivery">Shipping & Delivery Logistics Query</option>
                  <option value="Customer Support Ticket">Feedback / Customer Service Query</option>
                </select>
              </div>

              <div class="form-group" style="margin-bottom:20px;">
                <label for="contact-message">Design details or Query Message *</label>
                <textarea id="contact-message" rows="5" placeholder="Share bathroom layouts, products of interest or specifications needed..." required style="width:100%; border:1px solid var(--border-color); padding:10px; border-radius:6px; background-color:var(--bg-secondary); font-family:inherit;"></textarea>
              </div>

              <button type="submit" class="btn-primary" style="width:100%; font-size:0.9rem; padding:12px;">SUBMIT INQUIRY TICKET</button>
            </form>

            <div id="contact-success-msg" style="display:none; text-align:center; padding:30px 10px;">
              <div style="width:50px; height:50px; border-radius:50%; background-color:rgba(16, 185, 129, 0.1); color:#10B981; display:flex; justify-content:center; align-items:center; margin:0 auto 15px;">
                <i data-lucide="check" style="width:24px; height:24px;"></i>
              </div>
              <h4 style="font-weight:700;">Inquiry Logged Successfully!</h4>
              <p style="font-size:0.8rem; color:var(--text-light); margin-top:5px;">Our Dausa showroom manager will call you shortly.</p>
              <button class="btn-secondary" style="font-size:0.75rem; padding:6px 14px; margin-top:15px;" onclick="window.InfoPage.resetContactForm()">Submit Another Ticket</button>
            </div>
          </div>
        </div>

        <!-- HELP DIRECTORY (FAQs & Policies) -->
        <div style="margin-top:50px;">
          <h2 style="font-size:1.75rem; text-align:center; margin-bottom:30px;">Help Center & FAQ</h2>

          <div style="display:grid; grid-template-columns: 1fr 1fr; gap:40px;">
            <!-- Left: FAQs -->
            <div>
              <h3 style="font-size:1.2rem; margin-bottom:15px; border-bottom:2px solid var(--border-color); padding-bottom:8px;">Frequently Asked Questions</h3>
              
              <div class="faq-accordion">
                <!-- FAQ 1 -->
                <div class="faq-item" id="faq-0">
                  <div class="faq-header" onclick="window.InfoPage.toggleFaq(0)">
                    <span>Do you offer professional installation services?</span>
                    <i data-lucide="chevron-down" class="faq-chevron"></i>
                  </div>
                  <div class="faq-body">
                    Yes. Ganpati sale's provides professional installation support through our certified showroom plumbers in metro cities (NCR, Mumbai, Bengaluru, Hyderabad). Standard installation service fees apply. You can book an appointment using the expert consult form above or contacting showroom support.
                  </div>
                </div>

                <!-- FAQ 2 -->
                <div class="faq-item" id="faq-1">
                  <div class="faq-header" onclick="window.InfoPage.toggleFaq(1)">
                    <span>What warranty coverage is included with products?</span>
                    <i data-lucide="chevron-down" class="faq-chevron"></i>
                  </div>
                  <div class="faq-body">
                    All our luxury faucets and ceramic sanitaryware products include standard OEM manufacturer warranties. Toilets and WC basins feature a 10-year ceramic glaze warranty. Faucets and smart electronic sensors carry 5-year warranties. Warranty certificates are shipped alongside product catalog receipts.
                  </div>
                </div>

                <!-- FAQ 3 -->
                <div class="faq-item" id="faq-2">
                  <div class="faq-header" onclick="window.InfoPage.toggleFaq(2)">
                    <span>How long does shipping take and what are the charges?</span>
                    <i data-lucide="chevron-down" class="faq-chevron"></i>
                  </div>
                  <div class="faq-body">
                    Orders above ₹9,999 qualify for FREE standard logistics delivery across India. For smaller orders, a standard safe-transit flat logistics fee of ₹750 applies. Deliveries typically arrive in 3-5 business days for major cities, and 5-7 business days for regional pin codes.
                  </div>
                </div>

                <!-- FAQ 4 -->
                <div class="faq-item" id="faq-3">
                  <div class="faq-header" onclick="window.InfoPage.toggleFaq(3)">
                    <span>Can I return a washbasin or toilet if it doesn't fit?</span>
                    <i data-lucide="chevron-down" class="faq-chevron"></i>
                  </div>
                  <div class="faq-body">
                    Yes, Ganpati sale's offers a 15-day return policy for uninstalled items in original packaging. Because ceramic fittings require safe handling, items must be inspected by our logistics team upon pickup. Please check product technical dimensions listed on catalog sheets to avoid sizing issues.
                  </div>
                </div>
              </div>
            </div>

            <!-- Right: Policies -->
            <div style="display:flex; flex-direction:column; gap:20px;">
              <h3 style="font-size:1.2rem; margin-bottom:15px; border-bottom:2px solid var(--border-color); padding-bottom:8px;">Store Logistics Policies</h3>

              <div class="policy-card">
                <i data-lucide="truck" class="policy-icon"></i>
                <div class="policy-info">
                  <h4>Shipping & Secure Transit Policy</h4>
                  <p>Ceramics and glass mirrors are fragile. Every dispatch is packed in double-wall plywood crates with transit insurance cover. We guarantee replacement of any parts damaged in courier transit.</p>
                </div>
              </div>

              <div class="policy-card">
                <i data-lucide="refresh-cw" class="policy-icon"></i>
                <div class="policy-info">
                  <h4>Easy Return & Refund Tiers</h4>
                  <p>Unhappy with choice? Contact order dispatch support. Refunds are processed back into your original banking channel (UPI or Card) within 3 working days after warehouse inspection approval.</p>
                </div>
              </div>

              <div class="policy-card" style="background-color:rgba(37,99,235,0.04); border-color:var(--primary-blue);">
                <i data-lucide="package" class="policy-icon" style="color:var(--primary-blue);"></i>
                <div class="policy-info">
                  <h4>Instant Order Tracker</h4>
                  <p>Check consignment dispatch and carrier logs. Keep your receipt order code ready.</p>
                  <a href="#dashboard?tab=orders" class="btn-primary" style="display:inline-block; font-size:0.75rem; padding:6px 12px; margin-top:10px;">Track Order Logs</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- SHOP DIRECTORY (Sitemap Category Cards) -->
        <div style="margin-top:60px;">
          <h2 style="font-size:1.75rem; text-align:center; margin-bottom:30px;">Shop Category Directory</h2>
          
          <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:15px;">
            ${['Toilets & WC', 'Wash Basins', 'Faucets & Taps', 'Showers', 'Bathroom Vanities', 'Kitchen Sinks', 'Mirrors', 'Tiles'].map(cat => {
              let icon = 'layers';
              if (cat === 'Toilets & WC') icon = 'circle';
              else if (cat === 'Wash Basins') icon = 'database';
              else if (cat === 'Faucets & Taps') icon = 'droplets';
              else if (cat === 'Showers') icon = 'wind';
              else if (cat === 'Bathroom Vanities') icon = 'layout';
              else if (cat === 'Kitchen Sinks') icon = 'pocket';
              else if (cat === 'Mirrors') icon = 'tablet-smartphone';
              else if (cat === 'Tiles') icon = 'grid';

              return `
                <div class="sitemap-card" onclick="location.hash='#products?category=${encodeURIComponent(cat)}'">
                  <i data-lucide="${icon}"></i>
                  <span>${cat}</span>
                </div>
              `;
            }).join('')}
          </div>
        </div>

      </div>
    `;

    // Process specific URL parameters (like scrolling to FAQ or Contact)
    if (params.section) {
      setTimeout(() => {
        const el = document.getElementById(params.section);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }

    lucide.createIcons();
  },

  toggleFaq: function(index) {
    const faqItem = document.getElementById(`faq-${index}`);
    if (!faqItem) return;

    const isOpen = faqItem.classList.contains('active');
    
    // Close other FAQs
    document.querySelectorAll('.faq-item').forEach(item => {
      item.classList.remove('active');
    });

    if (!isOpen) {
      faqItem.classList.add('active');
    }
  },

  handleContactSubmit: function(event) {
    event.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) return;

    // Transition form visibility to success box
    document.getElementById('info-contact-form').style.display = 'none';
    document.getElementById('contact-success-msg').style.display = 'block';
  },

  resetContactForm: function() {
    const form = document.getElementById('info-contact-form');
    if (form) {
      form.reset();
      form.style.display = 'block';
    }
    document.getElementById('contact-success-msg').style.display = 'none';
  }
};
