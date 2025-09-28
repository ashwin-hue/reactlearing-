// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the application
    initApp();
});

// Initialize the application
function initApp() {
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        document.getElementById('loading-screen').style.opacity = '0';
        document.getElementById('loading-screen').style.visibility = 'hidden';
    }, 2000);

    // Initialize theme
    initTheme();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize products
    initProducts();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize contact form
    initContactForm();
    
    // Initialize product modal
    initProductModal();
}

// Theme functionality
function initTheme() {
    const themeBtn = document.getElementById('theme-btn');
    const themeOptions = document.querySelectorAll('.theme-option');
    const body = document.body;
    
    // Check for saved theme in localStorage
    const savedTheme = localStorage.getItem('pastelTheme');
    if (savedTheme) {
        body.classList.add(savedTheme + '-theme');
    }
    
    // Theme toggle button click
    themeBtn.addEventListener('click', function() {
        const themeOptions = document.querySelector('.theme-options');
        themeOptions.classList.toggle('active');
    });
    
    // Theme option selection
    themeOptions.forEach(option => {
        option.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            
            // Remove existing theme classes
            body.classList.remove('packaging-theme', 'food-theme');
            
            // Add selected theme class
            body.classList.add(theme + '-theme');
            
            // Save theme to localStorage
            localStorage.setItem('pastelTheme', theme);
            
            // Update products based on theme
            updateProductsByTheme(theme);
        });
    });
}

// Navigation functionality
function initNavigation() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Hamburger menu toggle
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        navMenu.classList.toggle('active');
    });
    
    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            
            // Update active link
            navLinks.forEach(navLink => navLink.classList.remove('active'));
            this.classList.add('active');
        });
    });
    
    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
        } else {
            navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });
}

// Products functionality
function initProducts() {
    const categoryTabs = document.querySelectorAll('.category-tab');
    const productsGrid = document.getElementById('products-grid');
    
    // Load initial products
    loadProducts('all');
    
    // Category tab click event
    categoryTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Update active tab
            categoryTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // Load products for selected category
            const category = this.getAttribute('data-category');
            loadProducts(category);
        });
    });
}

// Load products based on category
function loadProducts(category) {
    const productsGrid = document.getElementById('products-grid');
    productsGrid.innerHTML = '';
    
    // Filter products based on category
    let filteredProducts = products;
    if (category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    }
    
    // Create product cards
    filteredProducts.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.setAttribute('data-id', product.id);
        
        // Add delay for staggered animation
        productCard.style.transitionDelay = `${index * 0.1}s`;
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-title">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">$${product.price}</div>
                <div class="product-actions">
                    <button class="btn btn-primary view-product" data-id="${product.id}">View Details</button>
                    <button class="btn btn-secondary add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                </div>
            </div>
        `;
        
        productsGrid.appendChild(productCard);
        
        // Add to cart functionality
        const addToCartBtn = productCard.querySelector('.add-to-cart');
        addToCartBtn.addEventListener('click', function() {
            addToCart(product.id);
        });
        
        // View product functionality
        const viewProductBtn = productCard.querySelector('.view-product');
        viewProductBtn.addEventListener('click', function() {
            openProductModal(product.id);
        });
    });
    
    // Trigger animation after a short delay
    setTimeout(() => {
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            card.classList.add('visible');
        });
    }, 100);
}

// Update products based on theme
function updateProductsByTheme(theme) {
    // This function would typically fetch different products based on theme
    // For this demo, we'll just reload the current category
    const activeTab = document.querySelector('.category-tab.active');
    const category = activeTab ? activeTab.getAttribute('data-category') : 'all';
    loadProducts(category);
}

// Add to cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    // Update cart count
    const cartCount = document.querySelector('.cart-count');
    let count = parseInt(cartCount.textContent) || 0;
    count++;
    cartCount.textContent = count;
    
    // Show notification
    showNotification(`${product.name} added to cart!`);
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: var(--pastel-green);
        color: var(--text-dark);
        padding: 15px 25px;
        border-radius: 10px;
        box-shadow: var(--shadow);
        z-index: 1000;
        transform: translateX(100%);
        transition: transform 0.3s ease;
    `;
    
    // Add to body
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Scroll animations
function initScrollAnimations() {
    // Create Intersection Observer for fade-in animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements with animation class
    const animateElements = document.querySelectorAll('.about-content, .stats, .contact-content, .product-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
}

// Contact form functionality
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (!name || !email || !message) {
            alert('Please fill in all fields');
            return;
        }
        
        // In a real application, you would send this data to a server
        console.log('Form submitted:', { name, email, message });
        
        // Show success message
        showNotification('Message sent successfully! We\'ll get back to you soon.');
        
        // Reset form
        contactForm.reset();
    });
}

// Product modal functionality
function initProductModal() {
    const modal = document.getElementById('product-modal');
    const closeModal = document.querySelector('.close-modal');
    
    // Close modal when clicking X
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
    });
    
    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });
}

// Open product modal
function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;
    
    const modal = document.getElementById('product-modal');
    const modalBody = document.getElementById('modal-body');
    
    // Populate modal with product details
    modalBody.innerHTML = `
        <div class="modal-product">
            <div class="modal-product-image">
                <img src="${product.image}" alt="${product.name}">
            </div>
            <div class="modal-product-info">
                <span class="product-category">${product.category}</span>
                <h2>${product.name}</h2>
                <p class="modal-product-description">${product.longDescription || product.description}</p>
                <div class="modal-product-price">$${product.price}</div>
                <div class="modal-product-features">
                    <h3>Features</h3>
                    <ul>
                        ${product.features ? product.features.map(feature => `<li>${feature}</li>`).join('') : ''}
                    </ul>
                </div>
                <div class="modal-product-actions">
                    <button class="btn btn-primary add-to-cart-modal" data-id="${product.id}">Add to Cart</button>
                    <button class="btn btn-secondary">Save for Later</button>
                </div>
            </div>
        </div>
    `;
    
    // Add event listener for add to cart button in modal
    const addToCartBtn = modalBody.querySelector('.add-to-cart-modal');
    addToCartBtn.addEventListener('click', function() {
        addToCart(product.id);
        modal.style.display = 'none';
    });
    
    // Show modal
    modal.style.display = 'block';
}

// Sample product data
const products = [
    {
        id: 1,
        name: "Eco-Friendly Box Set",
        category: "packaging",
        price: 24.99,
        description: "Sustainable packaging solution for your products.",
        longDescription: "Our eco-friendly box set is made from 100% recycled materials and is fully biodegradable. Perfect for businesses looking to reduce their environmental footprint while maintaining a premium look.",
        image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        features: [
            "100% recycled materials",
            "Fully biodegradable",
            "Customizable sizes",
            "Eco-friendly ink printing"
        ]
    },
    {
        id: 2,
        name: "Artisanal Chocolate Box",
        category: "food",
        price: 32.50,
        description: "Handcrafted chocolates in a beautiful gift box.",
        longDescription: "Indulge in our premium artisanal chocolates, made with the finest cocoa beans and natural ingredients. Each piece is handcrafted and presented in an elegant, reusable box.",
        image: "https://images.unsplash.com/photo-1575377427642-087cf684f29d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        features: [
            "Handcrafted with premium ingredients",
            "Beautiful reusable packaging",
            "Perfect for gifting",
            "Variety of flavors available"
        ]
    },
    {
        id: 3,
        name: "Custom Mailer Boxes",
        category: "packaging",
        price: 18.75,
        description: "Branded mailer boxes for shipping and presentation.",
        longDescription: "Make your unboxing experience memorable with our custom mailer boxes. Available in various sizes with full-color printing options to showcase your brand.",
        image: "https://images.unsplash.com/photo-1589939705384-5185137a7f0f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        features: [
            "Custom branding options",
            "Durable construction",
            "Easy to assemble",
            "Multiple size options"
        ]
    },
    {
        id: 4,
        name: "Gourmet Pasta Bundle",
        category: "food",
        price: 28.00,
        description: "Premium pasta varieties with artisanal sauces.",
        longDescription: "Experience the taste of Italy with our gourmet pasta bundle. Includes three varieties of handcrafted pasta paired with our signature sauces made from locally sourced ingredients.",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        features: [
            "Handcrafted pasta varieties",
            "Signature sauce collection",
            "Locally sourced ingredients",
            "Perfect for special occasions"
        ]
    },
    {
        id: 5,
        name: "Kraft Paper Bags",
        category: "packaging",
        price: 12.99,
        description: "Eco-friendly kraft paper bags with handles.",
        longDescription: "Our kraft paper bags are both stylish and sustainable. Made from recycled materials and featuring sturdy handles, they're perfect for retail stores, markets, and gift giving.",
        image: "https://images.unsplash.com/photo-1600857062244-5c0071b6a48e?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        features: [
            "Made from recycled materials",
            "Sturdy handles",
            "Custom printing available",
            "Multiple size options"
        ]
    },
    {
        id: 6,
        name: "Organic Tea Collection",
        category: "food",
        price: 22.50,
        description: "Curated selection of organic teas from around the world.",
        longDescription: "Discover the world of tea with our carefully curated organic collection. Each variety is sourced from ethical growers and packaged in eco-friendly materials to preserve freshness and flavor.",
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80",
        features: [
            "100% organic ingredients",
            "Ethically sourced",
            "Eco-friendly packaging",
            "Curated flavor profiles"
        ]
    }
];