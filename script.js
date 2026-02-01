// Cart State
let cart = [];
let currentModalWatch = null;

// Watch Data
const watchData = {
    'classic': {
        name: 'Classic Elegance',
        price: 299,
        image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=400',
        description: 'A timeless piece that combines traditional craftsmanship with modern elegance. Perfect for both formal occasions and everyday wear.',
        features: ['Swiss Quartz Movement', 'Sapphire Crystal Glass', 'Genuine Leather Strap', 'Water Resistant 50m', '5-Year Warranty']
    },
    'royal': {
        name: 'Royal Heritage',
        price: 449,
        image: 'https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=400',
        description: 'Inspired by royal timepieces of the past, this watch features intricate detailing and premium materials for the discerning collector.',
        features: ['Automatic Movement', 'Sapphire Crystal with AR Coating', 'Alligator Leather Strap', 'Water Resistant 100m', '5-Year Warranty', 'Limited Edition']
    },
    'sport': {
        name: 'Sport Pro',
        price: 349,
        image: 'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=400',
        description: 'Built for the active lifestyle, this robust timepiece combines durability with style. Features chronograph functions and superior water resistance.',
        features: ['Chronograph Movement', 'Scratch-Resistant Sapphire', 'Stainless Steel Bracelet', 'Water Resistant 200m', '5-Year Warranty', 'Luminous Hands']
    },
    'midnight': {
        name: 'Midnight Black',
        price: 379,
        image: 'https://images.unsplash.com/photo-1612817159949-195b6eb9e31a?w=400',
        description: 'Bold and mysterious, the Midnight Black collection makes a powerful statement. The all-black design exudes sophistication and modern style.',
        features: ['Swiss Automatic Movement', 'Black PVD Coating', 'Rubber or Leather Strap Options', 'Water Resistant 100m', '5-Year Warranty', 'Date Function']
    }
};

// DOM Elements
const cartItemsContainer = document.getElementById('cartItems');
const subtotalElement = document.getElementById('subtotal');
const totalElement = document.getElementById('total');
const btnTotalElement = document.getElementById('btnTotal');
const paymentBtn = document.getElementById('paymentBtn');

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    window.addEventListener('scroll', handleNavbarScroll);
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Auto-rotate testimonials
    setInterval(rotateTestimonials, 5000);
});

// Scroll to Features Section (for scroll indicator)
function scrollToFeatures() {
    const featuresSection = document.getElementById('features');
    if (featuresSection) {
        featuresSection.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
        });
    }
}

// Navbar Scroll Effect
function handleNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.padding = '10px 0';
        navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.1)';
    } else {
        navbar.style.padding = '15px 0';
        navbar.style.boxShadow = 'none';
    }
}

// Add to Cart
function addToCart(name, price) {
    const existingItem = cart.find(item => item.name === name);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        // Find watch image
        let image = '';
        for (let key in watchData) {
            if (watchData[key].name === name) {
                image = watchData[key].image;
                break;
            }
        }
        
        cart.push({
            name: name,
            price: price,
            image: image,
            quantity: 1
        });
    }
    
    updateCartUI();
    showNotification(`${name} added to cart!`);
}

// Remove from Cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartUI();
}

// Update Cart UI
function updateCartUI() {
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
                <span>Select a watch from our collection above</span>
            </div>
        `;
        paymentBtn.disabled = true;
    } else {
        cartItemsContainer.innerHTML = cart.map((item, index) => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price} x ${item.quantity}</p>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${index})">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        `).join('');
        paymentBtn.disabled = false;
    }
    
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    subtotalElement.textContent = `$${subtotal}`;
    totalElement.textContent = `$${subtotal}`;
    btnTotalElement.textContent = `$${subtotal}`;
}

// Select Package
function selectPackage(name, price) {
    cart = []; // Clear existing cart
    addToCart(name, price);
    
    // Scroll to order section
    document.getElementById('order').scrollIntoView({
        behavior: 'smooth',
        block: 'start'
    });
}

// Modal Functions
function openModal(watchKey) {
    currentModalWatch = watchData[watchKey];
    if (!currentModalWatch) return;
    
    document.getElementById('modalImg').src = currentModalWatch.image;
    document.getElementById('modalTitle').textContent = currentModalWatch.name;
    document.getElementById('modalDesc').textContent = currentModalWatch.description;
    document.getElementById('modalPrice').textContent = `$${currentModalWatch.price}`;
    
    const featuresList = document.getElementById('modalFeatures');
    featuresList.innerHTML = currentModalWatch.features.map(feature => 
        `<li>${feature}</li>`
    ).join('');
    
    document.getElementById('quickViewModal').classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    document.getElementById('quickViewModal').classList.remove('active');
    document.body.style.overflow = '';
    currentModalWatch = null;
}

function addFromModal() {
    if (currentModalWatch) {
        addToCart(currentModalWatch.name, currentModalWatch.price);
        closeModal();
    }
}

// Close modal on outside click
window.onclick = function(event) {
    const modal = document.getElementById('quickViewModal');
    if (event.target === modal) {
        closeModal();
    }
}

// Testimonials Slider
let currentTestimonial = 0;
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');

function showTestimonial(index) {
    testimonials.forEach((t, i) => {
        t.classList.remove('active');
        dots[i].classList.remove('active');
    });
    
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
    currentTestimonial = index;
}

function rotateTestimonials() {
    const nextIndex = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(nextIndex);
}

// Handle Order Form
function handleOrder(event) {
    event.preventDefault();
    
    if (cart.length === 0) {
        showNotification('Please add items to your cart first!', 'error');
        return;
    }
    
    // Get form data
    const formData = new FormData(event.target);
    const orderData = {
        name: formData.get('fullName'),
        email: formData.get('email'),
        mobile: formData.get('mobile'),
        address: formData.get('address'),
        city: formData.get('city'),
        postalCode: formData.get('postalCode'),
        country: formData.get('country'),
        payment: formData.get('payment'),
        items: cart,
        total: cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
    };
    
    // Simulate order processing
    paymentBtn.disabled = true;
    paymentBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    
    setTimeout(() => {
        // Show success modal
        document.getElementById('successModal').classList.add('active');
        document.body.style.overflow = 'hidden';
        
        // Reset form and cart
        event.target.reset();
        cart = [];
        updateCartUI();
        
        // Reset button
        paymentBtn.disabled = true;
        paymentBtn.innerHTML = '<i class="fas fa-lock"></i> Complete Payment - <span id="btnTotal">$0</span>';
        btnTotalElement = document.getElementById('btnTotal');
    }, 2000);
}

function closeSuccessModal() {
    document.getElementById('successModal').classList.remove('active');
    document.body.style.overflow = '';
}

// Newsletter Handler
function handleNewsletter(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;
    showNotification('Thank you for subscribing!');
    event.target.reset();
}

// Notification System
function showNotification(message, type = 'success') {
    // Remove existing notifications
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#28a745' : '#dc3545'};
        color: white;
        padding: 16px 24px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 12px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 3000;
        animation: slideIn 0.3s ease;
    `;
    
    // Add animation keyframes
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.feature-card, .watch-card, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease';
    observer.observe(el);
});

// Add animation class styles
const animationStyle = document.createElement('style');
animationStyle.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(animationStyle);

// Form validation enhancement
document.querySelectorAll('input, textarea, select').forEach(field => {
    field.addEventListener('blur', function() {
        if (this.checkValidity()) {
            this.style.borderColor = '#28a745';
        } else if (this.value !== '') {
            this.style.borderColor = '#dc3545';
        }
    });
    
    field.addEventListener('focus', function() {
        this.style.borderColor = '#e94560';
    });
});

// Payment method selection visual feedback
document.querySelectorAll('input[name="payment"]').forEach(radio => {
    radio.addEventListener('change', function() {
        document.querySelectorAll('.payment-option').forEach(option => {
            option.style.borderColor = '#e9ecef';
            option.style.background = 'transparent';
        });
        
        if (this.checked) {
            this.closest('.payment-option').style.borderColor = '#e94560';
            this.closest('.payment-option').style.background = 'rgba(233, 69, 96, 0.05)';
        }
    });
});

// Initialize first payment option as selected
document.querySelector('input[name="payment"]:checked')?.dispatchEvent(new Event('change'));