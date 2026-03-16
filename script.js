// Header Scroll Effect
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Reveal Animations on Scroll
const revealElements = document.querySelectorAll('.category-card, .product-card, .section-title');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.9;
    
    revealElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;
        
        if (elTop < triggerBottom) {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }
    });
};

// Initial setup for reveal elements
revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(40px)';
    el.style.transition = 'all 0.8s cubic-bezier(0.165, 0.84, 0.44, 1)';
});

window.addEventListener('scroll', revealOnScroll);
window.onload = revealOnScroll;

// Smooth Scroll for Navigation Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Search Modal Logic
const searchBtn = document.getElementById('search-btn');
const searchOverlay = document.getElementById('search-overlay');
const closeSearch = document.getElementById('close-search');

searchBtn.addEventListener('click', () => {
    searchOverlay.classList.add('active');
});

closeSearch.addEventListener('click', () => {
    searchOverlay.classList.remove('active');
});

// Auth Modal Logic
const loginBtn = document.getElementById('login-btn');
const modalOverlay = document.getElementById('modal-overlay');
const closeModal = document.getElementById('close-modal');
const tabLogin = document.getElementById('tab-login');
const tabSignup = document.getElementById('tab-signup');
const authForm = document.getElementById('auth-form');

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('mobile-active');
        mobileMenuBtn.classList.toggle('fa-bars');
        mobileMenuBtn.classList.toggle('fa-xmark');
    });
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('mobile-active');
        mobileMenuBtn.classList.add('fa-bars');
        mobileMenuBtn.classList.remove('fa-xmark');
    });
});

loginBtn.addEventListener('click', () => {
    modalOverlay.style.display = 'flex';
    setTimeout(() => {
        modalOverlay.classList.add('active');
    }, 10);
});

closeModal.addEventListener('click', () => {
    modalOverlay.classList.remove('active');
    setTimeout(() => {
        modalOverlay.style.display = 'none';
    }, 400);
});

const loginInputs = document.querySelectorAll('#login-fields input');
const signupInputs = document.querySelectorAll('#signup-fields input');

tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active');
    tabSignup.classList.remove('active');
    document.getElementById('login-fields').style.display = 'block';
    document.getElementById('signup-fields').style.display = 'none';
    
    // Toggle required
    loginInputs.forEach(i => i.required = true);
    signupInputs.forEach(i => i.required = false);
});

tabSignup.addEventListener('click', () => {
    tabSignup.classList.add('active');
    tabLogin.classList.remove('active');
    document.getElementById('login-fields').style.display = 'none';
    document.getElementById('signup-fields').style.display = 'block';
    
    // Toggle required
    loginInputs.forEach(i => i.required = false);
    signupInputs.forEach(i => i.required = true);
});

// Set initial state
loginInputs.forEach(i => i.required = true);
signupInputs.forEach(i => i.required = false);

if(authForm) {
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const isLogin = tabLogin.classList.contains('active');
        const type = isLogin ? 'Logged in' : 'Signed up';
        
        // Show success message
        alert(`${type} successfully! Welcome to Biotique Tribe. 🌿`);
        
        // Close modal
        modalOverlay.classList.remove('active');
        setTimeout(() => {
            modalOverlay.style.display = 'none';
        }, 400);
        
        // Clear form
        authForm.reset();
    });
}

// OTP Simulation
document.querySelectorAll('#signup-fields button').forEach(btn => {
    if (btn.textContent.includes('Send OTP')) {
        btn.addEventListener('click', () => {
            const input = btn.previousElementSibling;
            if (input.value) {
                btn.textContent = 'OTP Sent!';
                btn.style.background = '#4CAF50';
                setTimeout(() => {
                    btn.textContent = 'Send OTP';
                    btn.style.background = 'var(--primary)';
                }, 3000);
            } else {
                alert('Please enter your details first!');
            }
        });
    }
});

// Cart Sidebar Logic
const cartBtn = document.getElementById('cart-btn');
const cartSidebar = document.getElementById('cart-sidebar');
const closeCart = document.getElementById('close-cart');

cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
});

closeCart.addEventListener('click', () => {
    cartSidebar.classList.remove('active');
});

// Add to Cart Simulation
const cartButtons = document.querySelectorAll('.add-to-cart');
const cartCount = document.getElementById('cart-count');
let itemsInCart = 0;

cartButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const productName = btn.closest('.product-card').querySelector('h3').textContent;
        itemsInCart++;
        cartCount.textContent = itemsInCart;
        
        // Show Sidebar auto when item added
        cartSidebar.classList.add('active');
        
        // Update cart list (Simulated)
        const cartList = document.getElementById('cart-items-list');
        if(itemsInCart === 1) cartList.innerHTML = '';
        
        const itemHtml = `
            <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; border-bottom: 1px solid #eee; padding-bottom: 1rem;">
                <div style="flex: 1;">
                    <h4 style="font-size: 0.9rem;">${productName}</h4>
                    <p style="color: var(--primary); font-weight: 600;">₹${btn.closest('.product-price').querySelector('span').textContent.replace('₹', '')}</p>
                </div>
            </div>
        `;
        cartList.insertAdjacentHTML('beforeend', itemHtml);
        
        // Update total (simplified simulation)
        const currentTotal = parseInt(document.getElementById('cart-total').textContent.replace('₹', '')) || 0;
        const itemPrice = parseInt(btn.closest('.product-price').querySelector('span').textContent.replace('₹', ''));
        document.getElementById('cart-total').textContent = `₹${currentTotal + itemPrice}`;
    });
});

// Product Gallery Data (10 Products Per Category)
const categoryProducts = {
    'Skin Care': [
        { name: 'Bio Papaya Face Wash', price: 249, img: 'https://images.unsplash.com/photo-1612817288484-6f916006741a' },
        { name: 'Morning Nectar Lotion', price: 420, img: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881' },
        { name: 'Bio Wheat Germ Cream', price: 560, img: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571' },
        { name: 'Bio Cucumber Toner', price: 185, img: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19' },
        { name: 'Anti-Aging Serum', price: 750, img: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908' },
        { name: 'Dandelion Refreshing Serum', price: 690, img: 'https://images.unsplash.com/photo-1556229167-73133240361a' },
        { name: 'Saffron Dew Cream', price: 820, img: 'https://images.unsplash.com/photo-1596462502278-27bfdc4033c8' },
        { name: 'BXL Face Lift', price: 1250, img: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b' },
        { name: 'Bio Fruit Pack', price: 340, img: 'https://images.unsplash.com/photo-1563177441-5b552702c638' },
        { name: 'Bio Sandalwood Sunscreen', price: 475, img: 'https://images.unsplash.com/photo-1592136957897-b2b6ca21e10d' }
    ],
    'Hair Care': [
        { name: 'Bio Kelp Shampoo', price: 399, img: 'https://images.unsplash.com/photo-1527799822394-465249cf400f' },
        { name: 'Bio Bhringraj Oil', price: 299, img: 'https://images.unsplash.com/photo-1552046122-03184de85e08' },
        { name: 'Bio Musk Root Pack', price: 450, img: 'https://images.unsplash.com/photo-1492707892479-7bc2d5a7f770' },
        { name: 'Bio Green Apple Shampoo', price: 320, img: 'https://images.unsplash.com/photo-1505944270255-bd2b896e1e51' },
        { name: 'Hair Tint Colors', price: 599, img: 'https://images.unsplash.com/photo-1559599101-f09722fb4948' },
        { name: 'Bio Soya Protein', price: 420, img: 'https://images.unsplash.com/photo-1558237731-92598379c6d3' },
        { name: 'Advanced Hair Rescue', price: 890, img: 'https://images.unsplash.com/photo-1599351431247-f10b21817021' },
        { name: 'Ocean Kelp Scalp', price: 375, img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba7b5' },
        { name: 'Mountain Ebony Serum', price: 540, img: 'https://images.unsplash.com/photo-1626015508375-76b3236e7a5c' },
        { name: 'Walnut Bark Shampoo', price: 280, img: 'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc' }
    ],
    'Body Care': [
        { name: 'Bio Apricot Body Wash', price: 350, img: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a' },
        { name: 'Bio Creamy Soap', price: 120, img: 'https://images.unsplash.com/photo-1590439471364-192aa70c0b53' },
        { name: 'Morning Nectar Body', price: 590, img: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b' },
        { name: 'Bio Berry Scrub', price: 420, img: 'https://images.unsplash.com/photo-1615396172061-6d790f924f33' },
        { name: 'Winter Cherry Lotion', price: 330, img: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15' },
        { name: 'Honey Gel Body Wash', price: 280, img: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef' },
        { name: 'Citron Revitalizing Balm', price: 190, img: 'https://images.unsplash.com/photo-1563804447971-6e113ab007e3' },
        { name: 'Basil & Parsley Soap', price: 95, img: 'https://images.unsplash.com/photo-1564020339324-5daa72922901' },
        { name: 'Bio Carrot Sunscreen', price: 440, img: 'https://images.unsplash.com/photo-1616683693504-3ea769ad6fcd' },
        { name: 'Almond Oil Soap', price: 150, img: 'https://images.unsplash.com/photo-1550130009-40ea90333200' }
    ],
    'Natural Makeup': [
        { name: 'Starry Gloss Lipstick', price: 499, img: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9' },
        { name: 'Bio Matte Foundation', price: 650, img: 'https://images.unsplash.com/photo-1512496015851-a90fb38ba7b5' },
        { name: 'Natural Glow Blush', price: 380, img: 'https://images.unsplash.com/photo-1457433515894-54701ae99df0' },
        { name: 'Ayurvedic Kajal', price: 199, img: 'https://images.unsplash.com/photo-159136023663c-ad35026d33b0' },
        { name: 'Fruit Tint Lip Balm', price: 175, img: 'https://images.unsplash.com/photo-1526045612212-70caf35c11bc' },
        { name: 'Stardust Eyeshadow', price: 720, img: 'https://images.unsplash.com/photo-1590156221170-cc21f0ad9540' },
        { name: 'Natural BB Cream', price: 450, img: 'https://images.unsplash.com/photo-1522338242992-e1a54906a8da' },
        { name: 'Organic Face Powder', price: 540, img: 'https://images.unsplash.com/photo-159136023663c-ad35026d33b0' },
        { name: 'Bio Color Palette', price: 1100, img: 'https://images.unsplash.com/photo-1457433515894-54701ae99df0' },
        { name: 'Lush Lash Mascara', price: 590, img: 'https://images.unsplash.com/photo-1522337621169-d6cf0f4d1ad1' }
    ]
};

const galleryModal = document.getElementById('gallery-modal');
const galleryGridInner = document.getElementById('gallery-grid-inner');
const galleryTitle = document.getElementById('gallery-title');
const closeGallery = document.getElementById('close-gallery');

document.querySelectorAll('.category-card').forEach(card => {
    card.addEventListener('click', () => {
        const category = card.querySelector('h3').textContent;
        galleryTitle.textContent = category;
        galleryGridInner.innerHTML = '';
        
        const products = categoryProducts[category] || [];
        products.forEach(prod => {
            const cacheBuster = `t=${Date.now()}`;
            const prodHtml = `
                <div class="product-card" style="margin-bottom: 2rem;">
                    <div class="product-img" style="height: 180px; background: #f4f9f1; overflow: hidden; display: flex; align-items: center; justify-content: center;">
                        <img src="${prod.img}?auto=format&fit=crop&q=80&w=400&${cacheBuster}" 
                             alt="${prod.name}" 
                             style="width: 100%; height: 100%; object-fit: cover; display: block;"
                             onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=400';">
                    </div>
                    <div class="product-info" style="padding: 1.2rem; text-align: left;">
                        <h4 style="font-size: 0.95rem; margin-bottom: 0.8rem; font-family: 'Outfit'; color: #333; height: 2.4rem; overflow: hidden; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;">${prod.name}</h4>
                        <div class="product-price" style="display: flex; justify-content: space-between; align-items: center;">
                            <span style="font-weight: 700; color: var(--primary); font-size: 1.1rem;">₹${prod.price}</span>
                            <div class="add-to-cart-new" data-name="${prod.name}" data-price="${prod.price}" style="background: var(--primary); color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; cursor: pointer; transition: 0.3s;">
                                <i class="fa-solid fa-plus" style="font-size: 0.8rem;"></i>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            galleryGridInner.insertAdjacentHTML('beforeend', prodHtml);
        });
        
        // Re-attach cart functionality to NEW buttons
        galleryGridInner.querySelectorAll('.add-to-cart-new').forEach(btn => {
            btn.addEventListener('click', () => {
                const name = btn.getAttribute('data-name');
                const price = parseInt(btn.getAttribute('data-price'));
                addToCart(name, price);
            });
        });
        
        galleryModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    });
});

closeGallery.addEventListener('click', () => {
    galleryModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

// Helper Function for Cart
function addToCart(name, price) {
    const cartCount = document.getElementById('cart-count');
    const itemsInCartEl = document.getElementById('cart-items-list');
    const totalEl = document.getElementById('cart-total');
    
    // Increment Count
    let count = parseInt(cartCount.textContent) || 0;
    count++;
    cartCount.textContent = count;
    
    // Clear initial message
    if(count === 1) itemsInCartEl.innerHTML = '';
    
    // Add item UI
    const itemHtml = `
        <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; border-bottom: 1px solid #eee; padding-bottom: 1rem;">
            <div style="flex: 1;">
                <h4 style="font-size: 0.9rem;">${name}</h4>
                <p style="color: var(--primary); font-weight: 600;">₹${price}</p>
            </div>
        </div>
    `;
    itemsInCartEl.insertAdjacentHTML('beforeend', itemHtml);
    
    // Update Total
    let currentTotal = parseInt(totalEl.textContent.replace('₹', '')) || 0;
    totalEl.textContent = `₹${currentTotal + price}`;
    
    // Open Sidebar
    document.getElementById('cart-sidebar').classList.add('active');
}

// Close on outside click
window.addEventListener('click', (e) => {
    if (e.target === galleryModal) {
        closeGallery.click();
    }
});

// Newsletter Simulation
const newsletterBtn = document.querySelector('.newsletter button');
if (newsletterBtn) {
    newsletterBtn.addEventListener('click', () => {
        const email = document.querySelector('.newsletter input').value;
        if (email && email.includes('@')) {
            alert('Welcome to the Biotique Tribe! Stay tuned for natural goodness. ✨');
            document.querySelector('.newsletter input').value = '';
        } else {
            alert('Please enter a valid email address.');
        }
    });
}

// Checkout Simulation
const checkoutBtn = document.getElementById('checkout-btn');
const orderSuccessModal = document.getElementById('order-success-modal');
const closeSuccess = document.getElementById('close-success');

if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        const cartCount = document.getElementById('cart-count');
        const count = parseInt(cartCount.textContent) || 0;

        if (count > 0) {
            // Show Success Modal
            orderSuccessModal.style.display = 'flex';
            
            // Close Cart Sidebar
            document.getElementById('cart-sidebar').classList.remove('active');
            
            // Reset Cart Data
            cartCount.textContent = '0';
            document.getElementById('cart-items-list').innerHTML = '<p class="empty-msg">Your bag is currently empty.</p>';
            document.getElementById('cart-total').textContent = '₹0';
        } else {
            alert('Your bag is empty! Add some products first. 🌿');
        }
    });
}

if (closeSuccess) {
    closeSuccess.addEventListener('click', () => {
        orderSuccessModal.style.display = 'none';
    });
}

// Image Error Handling & Fallbacks
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('error', function() {
        console.log('Image failed to load, applying fallback');
        this.src = 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?q=80&w=800&auto=format&fit=crop';
        this.onerror = null; // Prevent infinite loops
    });
});

// FAQ Accordion Logic
document.querySelectorAll('.faq-question').forEach(q => {
    q.addEventListener('click', () => {
        const item = q.parentElement;
        item.classList.toggle('active');
    });
});

// Concern Cards Interaction
document.querySelectorAll('.concern-item').forEach(item => {
    item.addEventListener('click', () => {
        const title = item.querySelector('h4').textContent;
        // Simulate finding products for this concern
        // For now, let's open the Skin Care gallery as it relates to most concerns
        const skinCareCard = Array.from(document.querySelectorAll('.category-card h3')).find(h => h.textContent === 'Skin Care');
        if (skinCareCard) skinCareCard.parentElement.click();
    });
});
