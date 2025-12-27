// Mobile Menu Toggle - Inline Navigation
const hamburgerMenu = document.getElementById('hamburgerMenu');
const secondaryNav = document.getElementById('secondaryNav');
const mainHeader = document.querySelector('.main-header');

// Function to update secondary nav top position based on header height
function updateSecondaryNavPosition() {
    if (mainHeader && secondaryNav) {
        const headerHeight = mainHeader.offsetHeight;
        // Set top position to header height + small buffer
        const topPosition = headerHeight + 2;
        
        // Update CSS custom property for all states
        if (mainHeader.classList.contains('scrolled')) {
            secondaryNav.style.top = `${topPosition}px`;
            if (secondaryNav.classList.contains('mobile-open')) {
                secondaryNav.style.top = `${topPosition}px`;
            }
        }
    }
}

// Show/hide hamburger menu on scroll
let lastScroll = 0;

function handleScroll() {
    const currentScroll = window.pageYOffset || window.scrollY || document.documentElement.scrollTop;
    const body = document.body;
    
    if (mainHeader) {
        if (currentScroll > 100) {
            if (!mainHeader.classList.contains('scrolled')) {
                mainHeader.classList.add('scrolled');
                body.classList.add('scrolled');
                // Trigger animation
                requestAnimationFrame(() => {
                    mainHeader.style.transform = 'translateY(0)';
                    mainHeader.style.opacity = '1';
                    // Update secondary nav position after header changes
                    updateSecondaryNavPosition();
                });
            }
            mainHeader.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
            // Update position on scroll
            updateSecondaryNavPosition();
        } else {
            if (mainHeader.classList.contains('scrolled')) {
                mainHeader.classList.remove('scrolled');
                body.classList.remove('scrolled');
            }
            mainHeader.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
            // Close nav menu when scrolling back to top
            if (secondaryNav) {
                secondaryNav.classList.remove('mobile-open');
                // Reset transform for smooth animation
                requestAnimationFrame(() => {
                    secondaryNav.style.transform = 'translateY(0)';
                    secondaryNav.style.opacity = '1';
                    updateSecondaryNavPosition();
                });
            }
            if (hamburgerMenu) {
                hamburgerMenu.classList.remove('active');
            }
        }
    }
    
    lastScroll = currentScroll;
}

window.addEventListener('scroll', handleScroll, { passive: true });
window.addEventListener('resize', handleScroll);

// Check initial scroll position
if (mainHeader) {
    handleScroll();
}

// Toggle mobile navigation menu (inline)
if (hamburgerMenu && secondaryNav) {
    hamburgerMenu.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        
        // Ensure we're scrolled (hamburger should only work when scrolled)
        if (!mainHeader || !mainHeader.classList.contains('scrolled')) {
            console.log('Not scrolled yet');
            return;
        }
        
        const isOpen = secondaryNav.classList.contains('mobile-open');
        
        console.log('Hamburger clicked, current state:', isOpen);
        
        if (isOpen) {
            secondaryNav.classList.remove('mobile-open');
            hamburgerMenu.classList.remove('active');
            console.log('Navigation closed');
        } else {
            secondaryNav.classList.add('mobile-open');
            hamburgerMenu.classList.add('active');
            console.log('Navigation opened');
            console.log('Nav element:', secondaryNav);
            console.log('Nav classes:', secondaryNav.className);
            console.log('Nav computed display:', window.getComputedStyle(secondaryNav).display);
            console.log('Nav computed visibility:', window.getComputedStyle(secondaryNav).visibility);
            console.log('Nav computed opacity:', window.getComputedStyle(secondaryNav).opacity);
            console.log('Nav computed max-height:', window.getComputedStyle(secondaryNav).maxHeight);
        }
        
        // Force a reflow to ensure CSS transitions work
        void secondaryNav.offsetHeight;
    });
}

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (secondaryNav && hamburgerMenu) {
        const isClickInsideNav = secondaryNav.contains(e.target);
        const isClickOnHamburger = hamburgerMenu.contains(e.target);
        
        if (!isClickInsideNav && !isClickOnHamburger && secondaryNav.classList.contains('mobile-open')) {
            secondaryNav.classList.remove('mobile-open');
            hamburgerMenu.classList.remove('active');
        }
    }
});

// Mega Menu Hover Functionality
const navItems = document.querySelectorAll('.has-dropdown');
let hoverTimeout;
let currentOpenMenu = null;

// Function to update mega menu position for Pages and Theme Features menus
function updateMegaMenuPosition(megaMenu) {
    if (!megaMenu) return;
    
    // For Pages and Theme Features menus - position below their nav items
    const isSpecialMenu = megaMenu.classList.contains('pages-menu') || 
                         megaMenu.classList.contains('theme-features-menu');
    
    if (isSpecialMenu) {
        const item = megaMenu.closest('.has-dropdown');
        if (item && secondaryNav) {
            // Get the link element inside the nav item (where the text is)
            const navLink = item.querySelector('a');
            if (navLink) {
                const linkRect = navLink.getBoundingClientRect();
                const navRect = secondaryNav.getBoundingClientRect();
                
                // Calculate left position relative to secondary nav, using the link's position
                const leftPosition = linkRect.left - navRect.left;
                
                megaMenu.style.left = `${leftPosition}px`;
                megaMenu.style.right = 'auto';
                megaMenu.style.marginLeft = '0';
                megaMenu.style.width = '250px';
            }
        }
    }
}

// Make mega menus work on mobile when nav is open
navItems.forEach(item => {
    const megaMenu = item.querySelector('.mega-menu');
    const navLink = item.querySelector('a');
    
    if (megaMenu && navLink) {
        navLink.addEventListener('click', (e) => {
            // On mobile, toggle mega menu on click
            if (window.innerWidth <= 1024) {
                e.preventDefault();
                const isOpen = megaMenu.classList.contains('mobile-visible');
                
                // Close all other mega menus
                navItems.forEach(otherItem => {
                    const otherMenu = otherItem.querySelector('.mega-menu');
                    if (otherMenu && otherMenu !== megaMenu) {
                        otherMenu.classList.remove('mobile-visible');
                    }
                });
                
                // Toggle current menu
                if (isOpen) {
                    megaMenu.classList.remove('mobile-visible');
                } else {
                    megaMenu.classList.add('mobile-visible');
                }
            }
        });
    }
});

// Function to close all menus
function closeAllMenus() {
    navItems.forEach(navItem => {
        const menu = navItem.querySelector('.mega-menu');
        if (menu) {
            menu.classList.remove('active');
        }
    });
    currentOpenMenu = null;
}

// Desktop hover functionality
function initMegaMenuHover() {
    if (window.innerWidth <= 1024) return;
    
    navItems.forEach(item => {
        const megaMenu = item.querySelector('.mega-menu');
        const navLink = item.querySelector('a');
        
        if (megaMenu && navLink) {
            let isHovering = false;
            
            // Show menu on hover
            const showMenu = () => {
                clearTimeout(hoverTimeout);
                isHovering = true;
                
                // Close all other menus first
                if (currentOpenMenu && currentOpenMenu !== megaMenu) {
                    currentOpenMenu.classList.remove('active');
                }
                
                // Update position and show menu - use requestAnimationFrame to ensure layout is ready
                requestAnimationFrame(() => {
                    updateMegaMenuPosition(megaMenu);
                    megaMenu.classList.add('active');
                    currentOpenMenu = megaMenu;
                });
            };
            
            // Hide menu with delay
            const hideMenu = () => {
                isHovering = false;
                hoverTimeout = setTimeout(() => {
                    if (!isHovering) {
                        megaMenu.classList.remove('active');
                        if (currentOpenMenu === megaMenu) {
                            currentOpenMenu = null;
                        }
                    }
                }, 400); // Increased delay to prevent accidental closes
            };
            
            // Mouse enter on nav item
            item.addEventListener('mouseenter', showMenu);
            navLink.addEventListener('mouseenter', showMenu);
            
            // Mouse enter on mega menu - keep it open
            megaMenu.addEventListener('mouseenter', () => {
                clearTimeout(hoverTimeout);
                isHovering = true;
                requestAnimationFrame(() => {
                    updateMegaMenuPosition(megaMenu);
                });
                if (!megaMenu.classList.contains('active')) {
                    megaMenu.classList.add('active');
                    currentOpenMenu = megaMenu;
                }
            });
            
            // Mouse leave from nav item
            item.addEventListener('mouseleave', (e) => {
                // Only hide if we're not moving to the mega menu
                const relatedTarget = e.relatedTarget;
                if (relatedTarget && !megaMenu.contains(relatedTarget)) {
                    hideMenu();
                }
            });
            
            // Mouse leave from mega menu
            megaMenu.addEventListener('mouseleave', (e) => {
                // Only hide if we're not moving back to the nav item
                const relatedTarget = e.relatedTarget;
                if (relatedTarget && !item.contains(relatedTarget)) {
                    hideMenu();
                }
            });
            
            // Click support for better control
            navLink.addEventListener('click', (e) => {
                if (window.innerWidth > 1024) {
                    e.preventDefault();
                    const isActive = megaMenu.classList.contains('active');
                    
                    // Close all menus
                    closeAllMenus();
                    
                    // Toggle current menu
                    if (!isActive) {
                        updateMegaMenuPosition(megaMenu);
                        megaMenu.classList.add('active');
                        currentOpenMenu = megaMenu;
                    }
                }
            });
        }
    });
    
    // Close all menus when mouse leaves the entire nav area
    if (secondaryNav) {
        secondaryNav.addEventListener('mouseleave', (e) => {
            const relatedTarget = e.relatedTarget;
            // Only close if we're not moving to a mega menu
            if (relatedTarget) {
                const isMovingToMenu = Array.from(navItems).some(item => {
                    const menu = item.querySelector('.mega-menu');
                    return menu && menu.contains(relatedTarget);
                });
                if (!isMovingToMenu) {
                    clearTimeout(hoverTimeout);
                    hoverTimeout = setTimeout(() => {
                        closeAllMenus();
                    }, 300);
                }
            } else {
                clearTimeout(hoverTimeout);
                hoverTimeout = setTimeout(() => {
                    closeAllMenus();
                }, 300);
            }
        });
    }
    
    // Update position on scroll and resize for right-aligned menus
    window.addEventListener('scroll', () => {
        if (currentOpenMenu) {
            updateMegaMenuPosition(currentOpenMenu);
        }
    });
    
    window.addEventListener('resize', () => {
        if (currentOpenMenu) {
            updateMegaMenuPosition(currentOpenMenu);
        }
    });
    
    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth > 1024) {
            const isClickInsideNav = secondaryNav && secondaryNav.contains(e.target);
            const isClickOnMenu = Array.from(navItems).some(item => {
                const menu = item.querySelector('.mega-menu');
                return menu && menu.contains(e.target);
            });
            
            if (!isClickInsideNav && !isClickOnMenu && currentOpenMenu) {
                closeAllMenus();
            }
        }
    });
}

// Initialize on load
initMegaMenuHover();

// Category Sidebar Active State and Grid Switching
const categoryMenuItems = document.querySelectorAll('.category-menu-item');
const categoryGrids = document.querySelectorAll('.category-grid[data-category]');

// Map category names to data attributes
const categoryMap = {
    'Skincare': 'skincare',
    'Hair Care': 'hair-care',
    'Body Care': 'body-care',
    'Make Up': 'make-up'
};

categoryMenuItems.forEach(item => {
    // Hover functionality
    item.addEventListener('mouseenter', () => {
        // Remove active class from all items
        categoryMenuItems.forEach(i => i.classList.remove('active'));
        // Add active class to hovered item
        item.classList.add('active');
        
        // Get the category name from the first span
        const categoryName = item.querySelector('span:first-child').textContent.trim();
        const categoryKey = categoryMap[categoryName];
        
        // Hide all grids
        categoryGrids.forEach(grid => {
            grid.classList.remove('active');
        });
        
        // Show the corresponding grid
        if (categoryKey) {
            const targetGrid = document.querySelector(`.category-grid[data-category="${categoryKey}"]`);
            if (targetGrid) {
                targetGrid.classList.add('active');
            }
        }
    });
    
    // Click functionality (keep for accessibility)
    item.addEventListener('click', () => {
        // Remove active class from all items
        categoryMenuItems.forEach(i => i.classList.remove('active'));
        // Add active class to clicked item
        item.classList.add('active');
        
        // Get the category name from the first span
        const categoryName = item.querySelector('span:first-child').textContent.trim();
        const categoryKey = categoryMap[categoryName];
        
        // Hide all grids
        categoryGrids.forEach(grid => {
            grid.classList.remove('active');
        });
        
        // Show the corresponding grid
        if (categoryKey) {
            const targetGrid = document.querySelector(`.category-grid[data-category="${categoryKey}"]`);
            if (targetGrid) {
                targetGrid.classList.add('active');
            }
        }
    });
});

// Hero Carousel with Auto-Slide
let currentSlide = 0;
let autoSlideInterval;
let heroDots, heroPrev, heroNext, heroImages, heroTitleSlider, heroDescriptionSlider, heroLabelSlider, heroButtonSlider, totalSlides;

function initHeroCarousel() {
    heroDots = document.querySelectorAll('.dot');
    heroPrev = document.getElementById('heroPrev');
    heroNext = document.getElementById('heroNext');
    heroImages = document.querySelectorAll('.hero-image');
    heroTitleSlider = document.querySelector('.hero-title-slider');
    heroDescriptionSlider = document.querySelector('.hero-description-slider');
    heroLabelSlider = document.querySelector('.hero-label-slider');
    heroButtonSlider = document.querySelector('.hero-button-slider');
    totalSlides = heroDots.length;
    
    if (totalSlides === 0 || heroImages.length === 0) return;
    
    function showSlide(index) {
        if (totalSlides === 0) return;
        
        // Update images with cross-fade
        heroImages.forEach((img, i) => {
            if (i === index) {
                img.classList.add('active');
                img.style.opacity = '1';
            } else {
                img.classList.remove('active');
                img.style.opacity = '0';
            }
        });
        
        // Update dots with animation restart
        heroDots.forEach((dot, i) => {
            const wasActive = dot.classList.contains('active');
            if (i === index && !wasActive) {
                // Remove active class briefly to restart animation
                dot.classList.remove('active');
                void dot.offsetWidth; // Trigger reflow
                dot.classList.add('active');
            } else {
                dot.classList.toggle('active', i === index);
            }
        });
        
        // Slide text vertically - ensure proper positioning
        // All sliders sync to the same index
        if (heroLabelSlider) {
            const labelHeight = 30; // Match CSS height
            heroLabelSlider.style.transform = `translateY(-${index * labelHeight}px)`;
        }
        
        if (heroTitleSlider) {
            const titleHeight = 120; // Match CSS height
            heroTitleSlider.style.transform = `translateY(-${index * titleHeight}px)`;
        }
        
        if (heroDescriptionSlider) {
            const descHeight = 100; // Match CSS height
            heroDescriptionSlider.style.transform = `translateY(-${index * descHeight}px)`;
        }
        
        if (heroButtonSlider) {
            const buttonHeight = 48; // Match CSS height
            heroButtonSlider.style.transform = `translateY(-${index * buttonHeight}px)`;
        }
        
        currentSlide = index;
    }
    
    function nextSlide() {
        const next = (currentSlide + 1) % totalSlides;
        showSlide(next);
    }
    
    function prevSlide() {
        const prev = (currentSlide - 1 + totalSlides) % totalSlides;
        showSlide(prev);
    }
    
    function startAutoSlide() {
        stopAutoSlide(); // Clear any existing interval
        // Change slide after dot animation completes (4 seconds)
        autoSlideInterval = setTimeout(() => {
            nextSlide();
            startAutoSlide(); // Restart for next slide
        }, 4000); // Match dot animation duration
    }
    
    function stopAutoSlide() {
        if (autoSlideInterval) {
            clearInterval(autoSlideInterval);
            autoSlideInterval = null;
        }
    }
    
    // Initialize first slide - ensure proper initial positioning
    if (heroLabelSlider) {
        heroLabelSlider.style.transform = 'translateY(0)';
    }
    if (heroTitleSlider) {
        heroTitleSlider.style.transform = 'translateY(0)';
    }
    if (heroDescriptionSlider) {
        heroDescriptionSlider.style.transform = 'translateY(0)';
    }
    if (heroButtonSlider) {
        heroButtonSlider.style.transform = 'translateY(0)';
    }
    showSlide(0);
    
    // Start auto-slide after a short delay
    setTimeout(() => {
        startAutoSlide();
    }, 1000);
    
    // Navigation controls
    if (heroPrev) {
        heroPrev.addEventListener('click', () => {
            stopAutoSlide();
            prevSlide();
            startAutoSlide();
        });
    }
    
    if (heroNext) {
        heroNext.addEventListener('click', () => {
            stopAutoSlide();
            nextSlide();
            startAutoSlide();
        });
    }
    
    // Dot navigation
    heroDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoSlide();
            showSlide(index);
            startAutoSlide();
        });
    });
    
    // Pause on hover
    const heroSection = document.querySelector('.hero-section');
    if (heroSection) {
        heroSection.addEventListener('mouseenter', stopAutoSlide);
        heroSection.addEventListener('mouseleave', startAutoSlide);
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initHeroCarousel);
} else {
    // DOM is already loaded
    initHeroCarousel();
}

// Categories Carousel
const categoriesWrapper = document.getElementById('categoriesWrapper');
const prevCategory = document.getElementById('prevCategory');
const nextCategory = document.getElementById('nextCategory');
const categoryDots = document.querySelectorAll('.cat-dot');
let currentCategoryPage = 0;
const itemsPerPage = 10;

function scrollCategories(direction) {
    if (!categoriesWrapper) return;
    
    // Scroll by 2 items (approx width 100px + gap 20px = 120px * 2 = 240px)
    const scrollAmount = 240;
    const currentScroll = categoriesWrapper.scrollLeft;
    
    if (direction === 'next') {
        categoriesWrapper.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    } else {
        categoriesWrapper.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    }
    
    updateCategoryDots();
}

function updateCategoryDots() {
    if (!categoriesWrapper || categoryDots.length === 0) return;
    
    const scrollPosition = categoriesWrapper.scrollLeft;
    const maxScroll = categoriesWrapper.scrollWidth - categoriesWrapper.clientWidth;
    const progress = scrollPosition / maxScroll;
    const activeDot = Math.floor(progress * (categoryDots.length - 1));
    
    categoryDots.forEach((dot, index) => {
        dot.classList.toggle('active', index === activeDot);
    });
}

if (prevCategory) {
    prevCategory.addEventListener('click', () => scrollCategories('prev'));
}

if (nextCategory) {
    nextCategory.addEventListener('click', () => scrollCategories('next'));
}

// Category dot navigation
categoryDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        if (!categoriesWrapper) return;
        const scrollPosition = (index / (categoryDots.length - 1)) * 
            (categoriesWrapper.scrollWidth - categoriesWrapper.clientWidth);
        categoriesWrapper.scrollTo({ left: scrollPosition, behavior: 'smooth' });
    });
});

// Update dots on scroll
if (categoriesWrapper) {
    categoriesWrapper.addEventListener('scroll', updateCategoryDots);
}

// Cart Functionality
const cartIcon = document.getElementById('cartIcon');
const cartDrawer = document.getElementById('cartDrawer');
const cartOverlay = document.getElementById('cartOverlay');
const cartClose = document.getElementById('cartClose');
const cartCount = document.getElementById('cartCount');
const cartItems = document.getElementById('cartItems');
const totalPrice = document.getElementById('totalPrice');

let cart = [];

function openCart() {
    cartDrawer.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeCart() {
    cartDrawer.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

function updateCartCount() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

function updateCartDisplay() {
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart-content">
                <p class="empty-cart-message">Your cart is currently empty.</p>
                <p class="empty-cart-suggestion">Not sure where to start? Try these collections:</p>
                <div class="cart-collections-grid">
                    <div class="cart-collection-card">
                        <div class="cart-collection-image">
                            <img src="images/c-skincare-new-arrivals.webp" alt="Skincare" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                            <div class="cart-collection-placeholder" style="display: none;">
                                <p>Skincare</p>
                            </div>
                        </div>
                        <div class="cart-collection-info">
                            <h4>Skincare</h4>
                            <button class="cart-collection-arrow">&gt;</button>
                        </div>
                    </div>
                    <div class="cart-collection-card">
                        <div class="cart-collection-image">
                            <img src="images/c-haircare-new-arrivals.webp" alt="Hair Care" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                            <div class="cart-collection-placeholder" style="display: none;">
                                <p>Hair Care</p>
                            </div>
                        </div>
                        <div class="cart-collection-info">
                            <h4>Hair Care</h4>
                            <button class="cart-collection-arrow">&gt;</button>
                        </div>
                    </div>
                    <div class="cart-collection-card">
                        <div class="cart-collection-image">
                            <img src="images/c-skincare-cleansers.webp" alt="Cleansers" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                            <div class="cart-collection-placeholder" style="display: none;">
                                <p>Cleansers</p>
                            </div>
                        </div>
                        <div class="cart-collection-info">
                            <h4>Cleansers</h4>
                            <button class="cart-collection-arrow">&gt;</button>
                        </div>
                    </div>
                    <div class="cart-collection-card">
                        <div class="cart-collection-image">
                            <img src="images/c-bodycare-new-arrivals.webp" alt="Body Care" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                            <div class="cart-collection-placeholder" style="display: none;">
                                <p>Body Care</p>
                            </div>
                        </div>
                        <div class="cart-collection-info">
                            <h4>Body Care</h4>
                            <button class="cart-collection-arrow">&gt;</button>
                        </div>
                    </div>
                </div>
                <div class="cart-footer">
                    <button class="continue-shopping-btn" onclick="closeCart()">Continue Shopping</button>
                </div>
            </div>
        `;
        if (totalPrice) {
            totalPrice.textContent = '$0.00';
        }
        return;
    }
    
    let html = '';
    let total = 0;
    
    cart.forEach((item, index) => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        
        html += `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <p class="cart-item-price">$${item.price.toFixed(2)}</p>
                    <div class="cart-item-actions">
                        <div class="quantity-control">
                            <button class="quantity-btn" onclick="updateQuantity(${index}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${index}, 1)">+</button>
                        </div>
                        <button class="remove-item" onclick="removeFromCart(${index})">Remove</button>
                    </div>
                </div>
            </div>
        `;
    });
    
    cartItems.innerHTML = html;
    
    // Update footer for cart with items
    const cartFooter = document.querySelector('.cart-footer');
    if (cartFooter) {
        cartFooter.innerHTML = `
            <div class="cart-total">
                <span>Total:</span>
                <span class="total-price" id="totalPrice">$${total.toFixed(2)}</span>
            </div>
            <button class="checkout-btn">Checkout</button>
        `;
    }
}

function addToCart(product) {
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCartCount();
    updateCartDisplay();
    openCart();
}

function updateQuantity(index, change) {
    cart[index].quantity += change;
    
    if (cart[index].quantity <= 0) {
        cart.splice(index, 1);
    }
    
    updateCartCount();
    updateCartDisplay();
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartCount();
    updateCartDisplay();
}

if (cartIcon) {
    cartIcon.addEventListener('click', openCart);
}

if (cartClose) {
    cartClose.addEventListener('click', closeCart);
}

if (cartOverlay) {
    cartOverlay.addEventListener('click', closeCart);
}

// Make functions globally available
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;
window.addToCart = addToCart;
window.closeCart = closeCart;


// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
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

// Search Overlay Functionality - Full Page Expansion
const searchInput = document.getElementById('searchInput');
const searchOverlay = document.getElementById('searchOverlay');
const searchCloseBtn = document.getElementById('searchCloseBtn');
const body = document.body;

if (searchInput && searchOverlay) {
    // Show search overlay
    const showSearchOverlay = () => {
        searchOverlay.classList.add('active');
        body.classList.add('search-active');
        // Show close button in navbar
        if (searchCloseBtn) {
            searchCloseBtn.style.display = 'flex';
        }
        // Keep focus on search input
        searchInput.focus();
        // Reset to default view if search is empty
        if (!searchInput.value.trim()) {
            performSearch('');
        }
    };

    // Hide search overlay
    const hideSearchOverlay = () => {
        // Remove active class to trigger slide-up animation
        searchOverlay.classList.remove('active');
        // Hide close button in navbar first
        if (searchCloseBtn) {
            searchCloseBtn.style.display = 'none';
        }
        // Clear search input and reset to default view
        if (searchInput) {
            searchInput.value = '';
            searchInput.blur();
        }
        // Reset search results to default
        performSearch('');
        // Remove search-active class after a small delay to prevent navbar flicker
        setTimeout(() => {
            body.classList.remove('search-active');
        }, 100);
    };

    // Show overlay when clicking on search input
    searchInput.addEventListener('click', (e) => {
        e.stopPropagation();
        showSearchOverlay();
    });

    searchInput.addEventListener('focus', (e) => {
        e.stopPropagation();
        showSearchOverlay();
    });

    // Close overlay when clicking X button in navbar
    if (searchCloseBtn) {
        searchCloseBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            hideSearchOverlay();
        });
    }

    // Close overlay on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
            hideSearchOverlay();
        }
    });

    // Product database for search
    const products = [
        { name: 'Body Scrub', category: 'MASK', price: '$35.00', image: 'images/bodyscrub-61.webp', hoverImage: 'images/bodyscrub-61a.webp', badge: 'new' },
        { name: 'Candle Holder', category: 'LIPSTICK', price: '$25.00', image: 'images/CandleHolder-76.webp', hoverImage: 'images/CandleHolder-76a.webp', badge: null },
        { name: 'Cleansing Oil', category: 'BODY WASH', price: '$35.00', image: 'images/CleansingOil-9.webp', hoverImage: 'images/CleansingOil-9a.webp', badge: null },
        { name: 'Density Conditioner', category: 'CONDITIONERS', price: '$35.00', image: 'images/DensityConditioner-38.webp', hoverImage: 'images/DensityConditioner-38a.webp', badge: 'coming-soon' },
        { name: 'Body Serum', category: 'SERUM', price: '$35.00', image: 'images/bodyserum-69.webp', hoverImage: 'images/bodyserum-69a.webp', badge: 'sale' },
        { name: 'Bottle Grinder', category: 'TOOLS', price: '$35.00', image: 'images/bottlegrinder-68.webp', hoverImage: 'images/bottlegrinder-68a.webp', badge: 'sale' },
        { name: 'Body Cleanser', category: 'CLEANSER', price: '$44.00', image: 'images/body_cleanser-67.webp', hoverImage: 'images/body_cleanser-67a.webp', badge: 'sale' },
        { name: 'Barrier Restore Serum', category: 'SERUM', price: '$36.00', image: 'images/BarrierRestoreSerum-10.webp', hoverImage: 'images/BarrierRestoreSerum-10a.webp', badge: null },
        { name: 'Balancing Hypotonic', category: 'TONER', price: '$37.00', image: 'images/balancinghypotonic-18.webp', hoverImage: 'images/balancinghypotonic-18a.webp', badge: 'new' },
        { name: 'Blanca Scented Candle', category: 'CANDLE', price: '$35.00', image: 'images/BLANCAScentedCandle-63.webp', hoverImage: 'images/BLANCAScentedCandle-63a.webp', badge: 'sale' },
        { name: 'Hair Serum', category: 'HAIR CARE', price: '$33.00', image: 'images/HairSerum-40.webp', hoverImage: 'images/HairSerum-40a.webp', badge: null },
        { name: 'Cleansing Water', category: 'CLEANSER', price: '$34.00', image: 'images/CleansingWater-16.webp', hoverImage: 'images/CleansingWater-16a.webp', badge: 'new' },
        { name: 'Face Sunscreen', category: 'SUNSCREEN', price: '$38.00', image: 'images/FaceSunscreen-15.webp', hoverImage: 'images/FaceSunscreen-15a.webp', badge: null }
    ];

    // Search functionality
    const performSearch = (query) => {
        const searchQuery = query.toLowerCase().trim();
        const searchResultsSection = document.getElementById('searchResultsSection');
        const searchSectionTitle = document.getElementById('searchSectionTitle');
        const searchNoResults = document.getElementById('searchNoResults');
        const searchProductsGrid = document.getElementById('searchProductsGrid');
        const searchQueryText = document.getElementById('searchQueryText');

        if (!searchQuery) {
            // Show default "Most searched products"
            searchSectionTitle.textContent = 'Most searched products';
            searchSectionTitle.style.display = 'block';
            searchNoResults.style.display = 'none';
            searchProductsGrid.style.display = 'grid';
            // Restore default products if they were removed
            if (searchProductsGrid.children.length === 0) {
                // Reload the page's default products by cloning from original
                const originalGrid = document.querySelector('.search-products-grid');
                if (originalGrid && originalGrid !== searchProductsGrid) {
                    // This will be handled by keeping original content
                }
            }
            return;
        }

        // Filter products based on search query
        const filteredProducts = products.filter(product => 
            product.name.toLowerCase().includes(searchQuery) ||
            product.category.toLowerCase().includes(searchQuery)
        );

        if (filteredProducts.length === 0) {
            // Show no results message
            searchSectionTitle.style.display = 'none';
            searchNoResults.style.display = 'block';
            searchProductsGrid.style.display = 'none';
            searchQueryText.textContent = query;
        } else {
            // Show search results
            searchSectionTitle.textContent = `Search results for "${query}"`;
            searchSectionTitle.style.display = 'block';
            searchNoResults.style.display = 'none';
            searchProductsGrid.style.display = 'grid';
            
            // Clear existing products
            searchProductsGrid.innerHTML = '';
            
            // Add filtered products
            filteredProducts.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'search-product-card';
                
                let badgeHTML = '';
                if (product.badge === 'new') {
                    badgeHTML = '<span class="product-badge new">New</span>';
                } else if (product.badge === 'sale') {
                    badgeHTML = '<span class="product-badge sale">Sale</span>';
                } else if (product.badge === 'coming-soon') {
                    badgeHTML = '<span class="product-badge coming-soon">Coming soon</span>';
                }
                
                productCard.innerHTML = `
                    ${badgeHTML}
                    <div class="product-image">
                        <img src="${product.image}" alt="${product.name}" class="product-image-main" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';">
                        <img src="${product.hoverImage}" alt="${product.name} Hover" class="product-image-hover" onerror="this.style.display='none';">
                        <div class="product-image-placeholder" style="display: none;">
                            <p>Product Image</p>
                        </div>
                        <div class="product-hover-buttons">
                            <button class="product-view-btn"><span>View</span></button>
                        </div>
                    </div>
                    <div class="product-info">
                        <span class="product-category">${product.category}</span>
                        <h4 class="product-name">${product.name}</h4>
                        <p class="product-price">${product.price}</p>
                    </div>
                `;
                searchProductsGrid.appendChild(productCard);
            });
        }
    };

    // Search on input change
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value;
        performSearch(query);
    });

    // Search on Enter key
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            const query = searchInput.value;
            performSearch(query);
        }
    });
}

// Category Item Hover Effects - Removed to keep items stable

// Initialize
updateCartCount();
updateCartDisplay();

// Trending Products Carousel - Skin Care
const skinCareTrendingGrid = document.querySelector('.skin-care-menu .trending-products-grid');
const skinCareCarouselPrev = document.querySelector('.skin-care-menu .trending-carousel-prev');
const skinCareCarouselNext = document.querySelector('.skin-care-menu .trending-carousel-next');

function initCarousel(grid, prevBtn, nextBtn) {
    if (!grid || !prevBtn || !nextBtn) return;
    
    const isSkinCare = grid.closest('.skin-care-menu');
    
    const getScrollAmount = () => {
        const firstCard = grid.querySelector('.trending-product-card');
        if (!firstCard) return 0;
        const cardWidth = firstCard.offsetWidth;
        const gap = 10;
        return cardWidth + gap;
    };
    
    nextBtn.addEventListener('click', () => {
        if (isSkinCare) {
            // Enable scrolling when clicking next
            grid.style.overflowX = 'auto';
        }
        const scrollAmount = getScrollAmount();
        grid.scrollBy({
            left: scrollAmount,
            behavior: 'smooth'
        });
    });
    
    prevBtn.addEventListener('click', () => {
        const scrollAmount = getScrollAmount();
        grid.scrollBy({
            left: -scrollAmount,
            behavior: 'smooth'
        });
    });
    
    // Update arrow visibility based on scroll position
    const updateArrowVisibility = () => {
        const maxScroll = grid.scrollWidth - grid.clientWidth;
        const isAtStart = grid.scrollLeft <= 1;
        const isAtEnd = grid.scrollLeft >= maxScroll - 1;
        
        if (isSkinCare) {
            // For skin care, hide prev button and show/hide next based on scroll
            prevBtn.style.display = 'none';
            nextBtn.style.opacity = isAtEnd ? '0' : '1';
            nextBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
        } else {
            prevBtn.style.opacity = isAtStart ? '0.5' : '1';
            prevBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';
            nextBtn.style.opacity = isAtEnd ? '0.5' : '1';
            nextBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
        }
    };
    
    grid.addEventListener('scroll', updateArrowVisibility);
    
    // Update on resize
    window.addEventListener('resize', () => {
        updateArrowVisibility();
    });
    
    // Initial update
    setTimeout(updateArrowVisibility, 100);
}

// Initialize Skin Care carousel
initCarousel(skinCareTrendingGrid, skinCareCarouselPrev, skinCareCarouselNext);

// Trending Products Carousel - Makeup
const makeupTrendingGrid = document.querySelector('.makeup-menu .trending-products-grid');
const makeupCarouselPrev = document.querySelector('.makeup-menu .trending-carousel-prev');
const makeupCarouselNext = document.querySelector('.makeup-menu .trending-carousel-next');

// Initialize Makeup carousel
initCarousel(makeupTrendingGrid, makeupCarouselPrev, makeupCarouselNext);

// Trending Products Carousel - Hair Care
const hairCareTrendingGrid = document.querySelector('.hair-care-menu .trending-products-grid');
const hairCareCarouselPrev = document.querySelector('.hair-care-menu .trending-carousel-prev');
const hairCareCarouselNext = document.querySelector('.hair-care-menu .trending-carousel-next');

// Initialize Hair Care carousel
initCarousel(hairCareTrendingGrid, hairCareCarouselPrev, hairCareCarouselNext);

