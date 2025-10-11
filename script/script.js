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
// This handles the stretched-link clicks
document.addEventListener('DOMContentLoaded', function() {
  const productLinks = document.querySelectorAll('.product-card .stretched-link');
  
  productLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      e.stopPropagation();
      
      // Get the href from the link
      const targetPage = this.getAttribute('href');
      
      if (targetPage && targetPage !== '#') {
        // Navigate to the product page
        window.location.href = targetPage;
      }
    });
  });
  
  // Also make the entire card clickable
  const productCards = document.querySelectorAll('.product-card');
  
  productCards.forEach(card => {
    card.style.cursor = 'pointer';
    
    card.addEventListener('click', function(e) {
      // Find the stretched link inside this card
      const link = this.querySelector('.stretched-link');
      
      if (link && !e.target.closest('a')) {
        e.preventDefault();
        const targetPage = link.getAttribute('href');
        
        if (targetPage && targetPage !== '#') {
          window.location.href = targetPage;
        }
      }
    });
    
    // Add hover effect
    card.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-5px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
      this.style.transform = '';
    });
  });
});

// WhatsApp button
const waBtn = document.getElementById('whatsappBtn');
if(waBtn) waBtn.addEventListener('click', ()=>{
  const text = encodeURIComponent('Hello Veera Agencies, I would like a quote.');
  window.open(`https://wa.me/919840317043?text=${text}`, '_blank');
});

// Smooth scroll for navbar links
document.querySelectorAll('.nav-link').forEach(a=>{
  a.addEventListener('click', function(e){
    const href = this.getAttribute('href');
    if(href && href.startsWith('#')){
      e.preventDefault();
      const target = document.querySelector(href);
      if(target) {
        target.scrollIntoView({behavior:'smooth', block:'start'});
        
        // Close mobile menu after clicking
        const navbarCollapse = document.querySelector('.navbar-collapse');
        if (navbarCollapse && navbarCollapse.classList.contains('show')) {
          const navbarToggler = document.querySelector('.navbar-toggler');
          if(navbarToggler) navbarToggler.click();
        }
      }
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

// WhatsApp functionality
function sendWhatsAppMessage(message = '') {
    const phoneNumber = '919840317043';
    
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

// Initialize WhatsApp buttons and form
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
                    const contactSection = document.getElementById('contact');
                    if(contactSection) {
                        contactSection.scrollIntoView({ 
                            behavior: 'smooth' 
                        });
                    }
                } else if (this.classList.contains('btn-main')) {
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