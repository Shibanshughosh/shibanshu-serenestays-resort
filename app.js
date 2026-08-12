// SereneStays — SPA Client Router & Interactive Booking Engine

class SereneApp {
  constructor() {
    this.currentRoute = 'home';
    this.selectedSuite = SERENE_DATA.suites[0]; // Default Oceanfront
    this.selectedAddOns = [];
    this.bookingState = {
      checkIn: this.getTomorrowDate(1),
      checkOut: this.getTomorrowDate(4),
      guests: 2,
      step: 1,
      guestInfo: {}
    };
    
    this.init();
  }

  init() {
    this.bindEvents();
    this.handleRouting();
    this.renderHomeSuites();
    this.renderRoomsCatalog('all');
    this.renderExperiences();
    window.addEventListener('hashchange', () => this.handleRouting());
  }

  getTomorrowDate(offsetDays = 1) {
    const date = new Date();
    date.setDate(date.getDate() + offsetDays);
    return date.toISOString().split('T')[0];
  }

  calculateNights() {
    const start = new Date(this.bookingState.checkIn);
    const end = new Date(this.bookingState.checkOut);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays > 0 ? diffDays : 1;
  }

  // Router
  handleRouting() {
    const hash = window.location.hash.replace('#/', '') || 'home';
    const validRoutes = ['home', 'rooms', 'book', 'experiences'];
    this.currentRoute = validRoutes.includes(hash) ? hash : 'home';

    // Hide all view containers
    document.querySelectorAll('.view-container').forEach(view => view.style.display = 'none');
    
    // Show active view
    const activeView = document.getElementById(`view-${this.currentRoute}`);
    if (activeView) activeView.style.display = 'block';

    // Update active navbar links
    document.querySelectorAll('.nav-link').forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === `#/${this.currentRoute}`);
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (this.currentRoute === 'book') {
      this.renderBookingStep();
    }
  }

  bindEvents() {
    // Mobile menu toggle
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const navLinks = document.getElementById('navLinks');
    if (toggleBtn && navLinks) {
      toggleBtn.addEventListener('click', () => navLinks.classList.toggle('mobile-open'));
    }

    // Modal Close
    const modalClose = document.getElementById('modalClose');
    const modalOverlay = document.getElementById('modalOverlay');
    if (modalClose && modalOverlay) {
      modalClose.addEventListener('click', () => this.closeModal());
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) this.closeModal();
      });
    }

    // Global availability search form
    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const checkIn = document.getElementById('searchCheckIn').value;
        const checkOut = document.getElementById('searchCheckOut').value;
        const guests = document.getElementById('searchGuests').value;

        if (checkIn) this.bookingState.checkIn = checkIn;
        if (checkOut) this.bookingState.checkOut = checkOut;
        if (guests) this.bookingState.guests = parseInt(guests, 10);

        this.showToast(`Found availability for ${this.bookingState.guests} guests!`);
        window.location.hash = '#/rooms';
      });
    }
  }

  // Render Home Featured Suites
  renderHomeSuites() {
    const container = document.getElementById('homeSuitesGrid');
    if (!container) return;

    const featured = SERENE_DATA.suites.slice(0, 3);
    container.innerHTML = featured.map(suite => this.createSuiteCardHTML(suite)).join('');
  }

  // Render Rooms Catalog Page
  renderRoomsCatalog(category = 'all') {
    const container = document.getElementById('roomsCatalogGrid');
    if (!container) return;

    let filtered = SERENE_DATA.suites;
    if (category !== 'all') {
      filtered = SERENE_DATA.suites.filter(s => s.category === category);
    }

    container.innerHTML = filtered.map(suite => this.createSuiteCardHTML(suite)).join('');
    
    // Category tabs highlight
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.category === category);
      btn.onclick = () => this.renderRoomsCatalog(btn.dataset.category);
    });
  }

  createSuiteCardHTML(suite) {
    return `
      <div class="suite-card">
        <div class="suite-image-wrapper">
          <img src="${suite.image}" alt="${suite.name}" class="suite-image" loading="lazy">
          <span class="badge badge-gold suite-badge-float">${suite.tag}</span>
          <div class="suite-price-float"><span>$${suite.pricePerNight}</span> / night</div>
        </div>
        <div class="suite-content">
          <h3 class="suite-title font-serif">${suite.name}</h3>
          <div class="suite-specs">
            <span>👥 Up to ${suite.maxGuests} Guests</span>
            <span>📐 ${suite.sizeSqFt} sq ft</span>
            <span>⭐ ${suite.rating}</span>
          </div>
          <p class="suite-description">${suite.description}</p>
          <div class="suite-actions">
            <button class="btn btn-outline" onclick="app.openSuiteModal('${suite.id}')" style="flex:1;">Details</button>
            <button class="btn btn-primary" onclick="app.startBooking('${suite.id}')" style="flex:1;">Reserve</button>
          </div>
        </div>
      </div>
    `;
  }

  // Open Suite Specs Modal
  openSuiteModal(suiteId) {
    const suite = SERENE_DATA.suites.find(s => s.id === suiteId);
    if (!suite) return;

    const modalBody = document.getElementById('modalBody');
    if (!modalBody) return;

    modalBody.innerHTML = `
      <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap:2rem;">
        <div>
          <img src="${suite.image}" alt="${suite.name}" style="width:100%; height:280px; object-fit:cover; border-radius:var(--radius-md); margin-bottom:1rem;">
          <div style="display:flex; gap:0.5rem; overflow-x:auto;">
            ${suite.gallery.map(img => `<img src="${img}" style="width:80px; height:60px; object-fit:cover; border-radius:var(--radius-sm); cursor:pointer;">`).join('')}
          </div>
        </div>
        <div>
          <span class="badge badge-gold" style="margin-bottom:0.5rem;">${suite.tag}</span>
          <h2 class="font-serif" style="margin-bottom:0.5rem;">${suite.name}</h2>
          <p style="color:var(--accent-gold); font-size:1.5rem; font-weight:700; margin-bottom:1rem;">$${suite.pricePerNight} <span style="font-size:0.9rem; color:var(--text-muted); font-weight:400;">/ night</span></p>
          <p style="margin-bottom:1.5rem;">${suite.description}</p>
          
          <h4 style="margin-bottom:0.8rem; font-family:var(--font-body);">Suite Luxury Amenities</h4>
          <ul style="list-style:none; display:grid; grid-template-columns: 1fr 1fr; gap:0.5rem; margin-bottom:2rem; font-size:0.9rem;">
            ${suite.amenities.map(item => `<li>✨ ${item}</li>`).join('')}
          </ul>
          
          <button class="btn btn-gold" style="width:100%;" onclick="app.closeModal(); app.startBooking('${suite.id}');">Book This Suite Now</button>
        </div>
      </div>
    `;

    document.getElementById('modalOverlay').classList.add('active');
  }

  closeModal() {
    document.getElementById('modalOverlay').classList.remove('active');
  }

  // Start Booking Flow
  startBooking(suiteId) {
    const suite = SERENE_DATA.suites.find(s => s.id === suiteId);
    if (suite) this.selectedSuite = suite;
    this.bookingState.step = 1;
    window.location.hash = '#/book';
  }

  // 3-Step Booking Wizard Renderer
  renderBookingStep() {
    const body = document.getElementById('bookingBody');
    if (!body) return;

    // Update step indicator icons
    for (let i = 1; i <= 3; i++) {
      const node = document.getElementById(`stepNode${i}`);
      if (node) {
        node.classList.toggle('active', i === this.bookingState.step);
        node.classList.toggle('completed', i < this.bookingState.step);
      }
    }

    if (this.bookingState.step === 1) {
      this.renderStep1(body);
    } else if (this.bookingState.step === 2) {
      this.renderStep2(body);
    } else if (this.bookingState.step === 3) {
      this.renderStep3(body);
    }
  }

  // Step 1: Dates & Suite Confirmation
  renderStep1(container) {
    const nights = this.calculateNights();
    const suiteTotal = this.selectedSuite.pricePerNight * nights;

    container.innerHTML = `
      <h3 class="font-serif" style="margin-bottom:1rem;">Step 1: Confirm Stay & Dates</h3>
      
      <div style="display:flex; align-items:center; gap:1.5rem; background:var(--bg-cream); padding:1.2rem; border-radius:var(--radius-md); margin-bottom:1.5rem;">
        <img src="${this.selectedSuite.image}" style="width:100px; height:80px; object-fit:cover; border-radius:var(--radius-sm);">
        <div>
          <h4 class="font-serif">${this.selectedSuite.name}</h4>
          <p style="font-size:0.9rem;">$${this.selectedSuite.pricePerNight} per night · ${this.selectedSuite.view}</p>
        </div>
      </div>

      <div style="display:grid; grid-template-columns: 1fr 1fr 1fr; gap:1rem; margin-bottom:1.5rem;">
        <div>
          <label class="search-label">Check-In Date</label>
          <input type="date" id="bookCheckIn" class="search-input" value="${this.bookingState.checkIn}" style="width:100%; border:1px solid var(--border-light); padding:0.6rem; border-radius:var(--radius-sm);">
        </div>
        <div>
          <label class="search-label">Check-Out Date</label>
          <input type="date" id="bookCheckOut" class="search-input" value="${this.bookingState.checkOut}" style="width:100%; border:1px solid var(--border-light); padding:0.6rem; border-radius:var(--radius-sm);">
        </div>
        <div>
          <label class="search-label">Guests</label>
          <select id="bookGuests" class="search-input" style="width:100%; border:1px solid var(--border-light); padding:0.6rem; border-radius:var(--radius-sm);">
            ${[1,2,3,4,5,6].map(g => `<option value="${g}" ${g === this.bookingState.guests ? 'selected' : ''}>${g} Guests</option>`).join('')}
          </select>
        </div>
      </div>

      <div class="cost-summary-box">
        <div class="cost-line"><span>${this.selectedSuite.name} (${nights} nights)</span> <span>$${suiteTotal}</span></div>
        <div class="cost-line total"><span>Estimated Accommodation Total</span> <span>$${suiteTotal}</span></div>
      </div>

      <div style="display:flex; justify-content:flex-end; margin-top:2rem;">
        <button class="btn btn-primary" onclick="app.nextStep1()">Continue to Add-On Experiences →</button>
      </div>
    `;

    document.getElementById('bookCheckIn').onchange = (e) => {
      this.bookingState.checkIn = e.target.value;
      this.renderBookingStep();
    };
    document.getElementById('bookCheckOut').onchange = (e) => {
      this.bookingState.checkOut = e.target.value;
      this.renderBookingStep();
    };
  }

  nextStep1() {
    this.bookingState.step = 2;
    this.renderBookingStep();
  }

  // Step 2: Add-on Experiences Selector
  renderStep2(container) {
    const nights = this.calculateNights();
    const suiteTotal = this.selectedSuite.pricePerNight * nights;
    const addOnTotal = this.selectedAddOns.reduce((sum, item) => sum + item.price, 0);
    const grandTotal = suiteTotal + addOnTotal;

    container.innerHTML = `
      <h3 class="font-serif" style="margin-bottom:0.5rem;">Step 2: Enhance Your Stay</h3>
      <p style="margin-bottom:1.5rem;">Select curated luxury experiences to tailor your visit.</p>

      <div>
        ${SERENE_DATA.addOns.map(addon => {
          const isSelected = this.selectedAddOns.some(a => a.id === addon.id);
          return `
            <div class="addon-card ${isSelected ? 'selected' : ''}" onclick="app.toggleAddOn('${addon.id}')">
              <div>
                <span class="badge" style="margin-bottom:0.3rem;">${addon.category}</span>
                <h4 style="margin:0.2rem 0; font-size:1.1rem;">${addon.name}</h4>
                <p style="font-size:0.85rem; margin:0;">${addon.description}</p>
              </div>
              <div style="text-align:right;">
                <span style="font-weight:700; color:var(--primary-olive); font-size:1.1rem;">+$${addon.price}</span>
                <p style="font-size:0.75rem; color:var(--text-muted); margin:0;">${addon.unit}</p>
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div class="cost-summary-box">
        <div class="cost-line"><span>Suite (${nights} nights)</span> <span>$${suiteTotal}</span></div>
        <div class="cost-line"><span>Add-On Experiences (${this.selectedAddOns.length})</span> <span>+$${addOnTotal}</span></div>
        <div class="cost-line total"><span>Total Stay Investment</span> <span>$${grandTotal}</span></div>
      </div>

      <div style="display:flex; justify-content:space-between; margin-top:2rem;">
        <button class="btn btn-outline" onclick="app.prevStep(1)">← Back</button>
        <button class="btn btn-primary" onclick="app.nextStep2()">Proceed to Guest Intake →</button>
      </div>
    `;
  }

  toggleAddOn(addonId) {
    const addon = SERENE_DATA.addOns.find(a => a.id === addonId);
    if (!addon) return;

    const index = this.selectedAddOns.findIndex(a => a.id === addonId);
    if (index > -1) {
      this.selectedAddOns.splice(index, 1);
    } else {
      this.selectedAddOns.push(addon);
    }
    this.renderBookingStep();
  }

  nextStep2() {
    this.bookingState.step = 3;
    this.renderBookingStep();
  }

  prevStep(targetStep) {
    this.bookingState.step = targetStep;
    this.renderBookingStep();
  }

  // Step 3: Guest Details & Instant Confirmation
  renderStep3(container) {
    const nights = this.calculateNights();
    const suiteTotal = this.selectedSuite.pricePerNight * nights;
    const addOnTotal = this.selectedAddOns.reduce((sum, item) => sum + item.price, 0);
    const tax = Math.round((suiteTotal + addOnTotal) * 0.12);
    const grandTotal = suiteTotal + addOnTotal + tax;

    container.innerHTML = `
      <h3 class="font-serif" style="margin-bottom:0.5rem;">Step 3: Guest Details & Instant Booking</h3>
      <p style="margin-bottom:1.5rem;">Provide guest details to secure your reservation at SereneStays.</p>

      <form id="checkoutForm" onsubmit="app.confirmBooking(event)">
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-bottom:1rem;">
          <div>
            <label class="search-label">Full Name *</label>
            <input type="text" id="guestName" required placeholder="e.g. Lady Victoria Vance" class="search-input" style="width:100%; border:1px solid var(--border-light); padding:0.7rem; border-radius:var(--radius-sm);">
          </div>
          <div>
            <label class="search-label">Email Address *</label>
            <input type="email" id="guestEmail" required placeholder="victoria@vance.com" class="search-input" style="width:100%; border:1px solid var(--border-light); padding:0.7rem; border-radius:var(--radius-sm);">
          </div>
        </div>

        <div style="margin-bottom:1.5rem;">
          <label class="search-label">Special Dietary or Arrival Requests</label>
          <textarea id="guestNotes" placeholder="e.g. Vegan breakfast, late check-in request..." class="search-input" style="width:100%; border:1px solid var(--border-light); padding:0.7rem; border-radius:var(--radius-sm); height:80px;"></textarea>
        </div>

        <div class="cost-summary-box">
          <div class="cost-line"><span>${this.selectedSuite.name} (${nights} nights)</span> <span>$${suiteTotal}</span></div>
          <div class="cost-line"><span>Selected Add-Ons</span> <span>+$${addOnTotal}</span></div>
          <div class="cost-line"><span>Resort Tax & Eco-Conservation Fee (12%)</span> <span>+$${tax}</span></div>
          <div class="cost-line total"><span>Total Payable</span> <span>$${grandTotal}</span></div>
        </div>

        <div style="display:flex; justify-content:space-between; margin-top:2rem;">
          <button type="button" class="btn btn-outline" onclick="app.prevStep(2)">← Back</button>
          <button type="submit" class="btn btn-gold">Complete Direct Reservation 🔒</button>
        </div>
      </form>
    `;
  }

  confirmBooking(e) {
    e.preventDefault();
    const name = document.getElementById('guestName').value;
    const email = document.getElementById('guestEmail').value;

    const reservationRef = 'SRN-' + Math.floor(100000 + Math.random() * 900000);
    const nights = this.calculateNights();
    const suiteTotal = this.selectedSuite.pricePerNight * nights;
    const addOnTotal = this.selectedAddOns.reduce((sum, item) => sum + item.price, 0);
    const tax = Math.round((suiteTotal + addOnTotal) * 0.12);
    const grandTotal = suiteTotal + addOnTotal + tax;

    const confirmationHtml = `
      <div style="text-align:center; padding:2rem 1rem;">
        <div style="font-size:3.5rem; color:var(--accent-gold); margin-bottom:0.5rem;">✨</div>
        <h2 class="font-serif" style="margin-bottom:0.5rem;">Reservation Confirmed!</h2>
        <p style="color:var(--text-muted); margin-bottom:1.5rem;">Thank you ${name}. Your luxury stay at SereneStays has been secured.</p>
        
        <div style="background:var(--bg-cream); padding:1.5rem; border-radius:var(--radius-md); text-align:left; max-width:500px; margin:0 auto 1.5rem auto; border:1px solid var(--border-light);">
          <p><strong>Booking Reference:</strong> <span style="color:var(--primary-olive);">${reservationRef}</span></p>
          <p><strong>Suite:</strong> ${this.selectedSuite.name}</p>
          <p><strong>Dates:</strong> ${this.bookingState.checkIn} to ${this.bookingState.checkOut} (${nights} nights)</p>
          <p><strong>Guests:</strong> ${this.bookingState.guests}</p>
          <p><strong>Total Paid:</strong> $${grandTotal}</p>
        </div>

        <button class="btn btn-primary" onclick="window.print()">Download Receipt (PDF)</button>
        <button class="btn btn-outline" onclick="window.location.hash='#/home'" style="margin-left:0.5rem;">Return Home</button>
      </div>
    `;

    document.getElementById('bookingBody').innerHTML = confirmationHtml;
    this.showToast(`Reservation ${reservationRef} confirmed!`);
  }

  // Render Experiences Page
  renderExperiences() {
    const container = document.getElementById('experiencesGrid');
    if (!container) return;

    container.innerHTML = SERENE_DATA.experiences.map(exp => `
      <div class="suite-card">
        <div class="suite-image-wrapper">
          <img src="${exp.image}" alt="${exp.title}" class="suite-image">
          <span class="badge badge-gold suite-badge-float">${exp.badge}</span>
        </div>
        <div class="suite-content">
          <span class="badge" style="align-self:flex-start; margin-bottom:0.5rem;">${exp.category}</span>
          <h3 class="suite-title font-serif">${exp.title}</h3>
          <p class="suite-description">${exp.description}</p>
          <button class="btn btn-outline" onclick="app.startBooking('${this.selectedSuite.id}')">Reserve Experience</button>
        </div>
      </div>
    `).join('');
  }

  showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed; bottom: 2rem; right: 2rem; background: var(--bg-dark-olive);
      color: var(--text-light); padding: 1rem 1.5rem; border-radius: var(--radius-pill);
      z-index: 3000; box-shadow: var(--shadow-lg); font-size: 0.9rem; border: 1px solid var(--border-gold);
      animation: fadeIn 0.3s ease;
    `;
    toast.innerHTML = `🌿 ${message}`;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3500);
  }
}

// Global App Instance
const app = new SereneApp();
