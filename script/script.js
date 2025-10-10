// Initialize AOS
AOS.init({
  duration: 800,
  easing: 'ease-in-out',
  once: true,
  mirror: false
});

// Navbar scroll effect
window.addEventListener('scroll', function() {
  const navbar = document.querySelector('.glass-nav');
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Product card click - redirect to individual product pages
document.querySelectorAll('.product-card .stretched-link').forEach(a => {
  a.addEventListener('click', (e) => {
    e.preventDefault();
    const product = e.currentTarget.dataset.product || '';
    
    // Determine which page to redirect to based on the product
    let targetPage = 'product.html'; // default page
    
    // Map products to specific pages
    const productPages = {
      'Packaging': 'product.html',
      'Sauce': 'sauce-products.html',
      'Masala': 'masala-products.html',
      'Cake Boxes': 'cake-boxes.html',
      'Essence': 'essence-products.html',
      'Crush & Syrup': 'crush-syrup.html',
      'Powder Mix': 'powder-mix.html',
      'Frozen Foods': 'frozen-foods.html'
    };
    
    if (productPages[product]) {
      targetPage = productPages[product];
    }
    
    // Redirect to the product page with product info as URL parameter
    window.location.href = `${targetPage}?product=${encodeURIComponent(product)}`;
  });
});

// WhatsApp button
const waBtn = document.getElementById('whatsappBtn');
if(waBtn) waBtn.addEventListener('click', ()=>{
  const text = encodeURIComponent('Hello Veera Agencies, I would like a quote.');
  window.open(`https://wa.me/9840317043?text=${text}`, '_blank');
});

// Mock form submit (replace with AJAX endpoint if available)
document.getElementById('quoteForm')?.addEventListener('submit', function(e){
  e.preventDefault();
  // show message
  const msg = document.getElementById('formMsg');
  msg.style.display = 'inline-block';
  setTimeout(()=>{ msg.style.display = 'none'; this.reset(); }, 2500);
});

// Smooth scroll for navbar links
document.querySelectorAll('.nav-link').forEach(a=>{
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href && href.startsWith('#')){
      e.preventDefault();
      document.querySelector(href)?.scrollIntoView({behavior:'smooth', block:'start'});
    }
  });
});

// Floating animation for hero image
(function(){
  const floatEl = document.querySelector('.hero-visual .floating-card');
  if(!floatEl) return;
  let t = 0;
  function tick(){
    t += 0.02;
    floatEl.style.transform = `translateY(${Math.sin(t) * 6}px) rotate(${Math.sin(t/2)*0.6}deg)`;
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', function() {
    const navbarCollapse = document.querySelector('.navbar-collapse');
    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
      const navbarToggler = document.querySelector('.navbar-toggler');
      navbarToggler.click();
    }
  });
});

// Mobile menu improvements
document.addEventListener('DOMContentLoaded', function() {
  const navbarToggler = document.querySelector('.navbar-toggler');
  const navbarCollapse = document.querySelector('.navbar-collapse');
  
  if (navbarToggler && navbarCollapse) {
    // Close menu when clicking outside
    document.addEventListener('click', function(event) {
      const isClickInsideNav = navbarCollapse.contains(event.target) || navbarToggler.contains(event.target);
      
      if (!isClickInsideNav && navbarCollapse.classList.contains('show')) {
        navbarToggler.click();
      }
    });
    
    // Close menu on escape key
    document.addEventListener('keydown', function(event) {
      if (event.key === 'Escape' && navbarCollapse.classList.contains('show')) {
        navbarToggler.click();
      }
    });
  }
});

// Enhanced product card interactions
document.addEventListener('DOMContentLoaded', function() {
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach(card => {
    card.addEventListener('click', function(e) {
      // Add click effects
      this.style.transform = 'scale(0.98)';
      setTimeout(() => {
        this.style.transform = '';
      }, 150);
    });
    
    card.addEventListener('mouseenter', function() {
      this.style.cursor = 'pointer';
    });
  });
});

// WhatsApp functionality
function sendWhatsAppMessage(message = '') {
    const phoneNumber = '919840317043'; // Replace with actual number (without +)
    
    // If no custom message provided, use a default one
    const defaultMessage = 'Hello! I would like to get a quote for your products.';
    const finalMessage = message || defaultMessage;
    
    // Encode the message for URL
    const encodedMessage = encodeURIComponent(finalMessage);
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Open in new tab
    window.open(whatsappURL, '_blank');
}

// Form to WhatsApp message function
function sendFormAsWhatsApp() {
    const name = document.querySelector('input[name="name"]')?.value || '';
    const business = document.querySelector('input[name="business"]')?.value || '';
    const message = document.querySelector('textarea[name="message"]')?.value || '';
    
    let whatsappMessage = '';
    
    if (name || business || message) {
        whatsappMessage = `Hello Veera Agencies!\n\n`;
        if (name) whatsappMessage += `Name: ${name}\n`;
        if (business) whatsappMessage += `Business: ${business}\n`;
        if (message) whatsappMessage += `Requirements: ${message}\n\n`;
        whatsappMessage += `Please provide me with a quote. Thank you!`;
    } else {
        whatsappMessage = 'Hello! I would like to get a quote for your products.';
    }
    
    sendWhatsAppMessage(whatsappMessage);
}

// Initialize WhatsApp buttons
document.addEventListener('DOMContentLoaded', function() {
    // WhatsApp button in contact form
    const whatsappBtn = document.getElementById('whatsappBtn');
    if (whatsappBtn) {
        whatsappBtn.addEventListener('click', sendFormAsWhatsApp);
    }
    
    // "Request Quote" buttons in navbar and hero section
    const requestQuoteBtns = document.querySelectorAll('a[href="#contact"], .btn-cta, .btn-main');
    requestQuoteBtns.forEach(btn => {
        if (btn.textContent.includes('Quote') || btn.classList.contains('btn-cta') || btn.classList.contains('btn-main')) {
            btn.addEventListener('click', function(e) {
                if (this.getAttribute('href') === '#contact') {
                    e.preventDefault();
                    // Scroll to contact form first
                    document.getElementById('contact')?.scrollIntoView({ 
                        behavior: 'smooth' 
                    });
                } else {
                    e.preventDefault();
                    sendWhatsAppMessage();
                }
            });
        }
    });
    
    // Form submission handler
    const quoteForm = document.getElementById('quoteForm');
    if (quoteForm) {
        quoteForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name') || '';
            const business = formData.get('business') || '';
            const message = formData.get('message') || '';
            
            // Create WhatsApp message
            let whatsappMessage = `Hello Veera Agencies!\n\n`;
            if (name) whatsappMessage += `Name: ${name}\n`;
            if (business) whatsappMessage += `Business: ${business}\n`;
            if (message) whatsappMessage += `Requirements: ${message}\n\n`;
            whatsappMessage += `Please provide me with a quote. Thank you!`;
            
            // Show success message
            const formMsg = document.getElementById('formMsg');
            if (formMsg) {
                formMsg.style.display = 'block';
                formMsg.textContent = 'Redirecting to WhatsApp...';
                
                // Redirect to WhatsApp after a short delay
                setTimeout(() => {
                    sendWhatsAppMessage(whatsappMessage);
                    formMsg.textContent = 'Request sent — we\'ll contact you soon.';
                }, 1000);
            } else {
                sendWhatsAppMessage(whatsappMessage);
            }
            
            // Optional: Reset form
            this.reset();
        });
    }
});