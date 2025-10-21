// ==================== DOM ELEMENTS ====================
const hanaElement = document.getElementById('hana');
const nezzyElement = document.getElementById('nezzy');
const yearsCountElement = document.getElementById('years-count');
const searchInput = document.getElementById('search-input');
const menuItems = document.querySelectorAll('.menu-item');
const actionButtons = document.querySelectorAll('.action-btn');
const photoItems = document.querySelectorAll('.photo-item');
const followButtons = document.querySelectorAll('.follow-btn');
const composerInput = document.querySelector('.composer-input');

// ==================== CALCULATE YEARS TOGETHER ====================
function calculateYearsTogether() {
    const adoptionYear = 2020;
    const currentYear = new Date().getFullYear();
    const yearsTogether = currentYear - adoptionYear;
    
    if (yearsCountElement) {
        yearsCountElement.textContent = yearsTogether;
    }
}

// ==================== NAME HIGHLIGHT INTERACTIONS ====================
function setupNameInteractions() {
    if (hanaElement) {
        hanaElement.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Hana 🤍', 'Gentle and loving older sister cat. Loves sunbathing by the window!');
        });
    }

    if (nezzyElement) {
        nezzyElement.addEventListener('click', function(e) {
            e.preventDefault();
            showNotification('Nezzi 🧡', 'Curious and playful younger brother cat. His hobby is carrying highlighters!');
        });
    }
}

// ==================== NOTIFICATION SYSTEM ====================
function showNotification(title, message) {
    // Remove existing notification if any
    const existingNotif = document.querySelector('.notification');
    if (existingNotif) {
        existingNotif.remove();
    }

    // Create notification
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <div class="notification-title">${title}</div>
            <div class="notification-message">${message}</div>
        </div>
        <button class="notification-close">✕</button>
    `;

    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 80px;
        right: 20px;
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        padding: 16px;
        display: flex;
        align-items: flex-start;
        gap: 12px;
        z-index: 10000;
        max-width: 360px;
        animation: slideIn 0.3s ease-out;
    `;

    document.body.appendChild(notification);

    // Close button functionality
    const closeBtn = notification.querySelector('.notification-close');
    closeBtn.style.cssText = `
        background: transparent;
        border: none;
        color: #65676b;
        cursor: pointer;
        font-size: 1.2rem;
        padding: 0;
        width: 24px;
        height: 24px;
        border-radius: 50%;
        transition: background 0.2s;
    `;

    closeBtn.addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    });

    // Style notification content
    const notifContent = notification.querySelector('.notification-content');
    notifContent.style.cssText = 'flex: 1;';

    const notifTitle = notification.querySelector('.notification-title');
    notifTitle.style.cssText = `
        font-weight: 600;
        color: #1c1e21;
        margin-bottom: 4px;
        font-size: 0.95rem;
    `;

    const notifMessage = notification.querySelector('.notification-message');
    notifMessage.style.cssText = `
        color: #65676b;
        font-size: 0.9rem;
        line-height: 1.4;
    `;

    // Auto dismiss after 4 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOut 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }
    }, 4000);
}

// Add notification animations to head
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    .notification-close:hover {
        background: #f0f2f5 !important;
    }
`;
document.head.appendChild(notificationStyles);

// ==================== SEARCH FUNCTIONALITY ====================
function setupSearchFunctionality() {
    if (searchInput) {
        searchInput.addEventListener('focus', function() {
            this.style.background = '#e4e6e9';
        });

        searchInput.addEventListener('blur', function() {
            this.style.background = '#f0f2f5';
        });

        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && this.value.trim()) {
                showNotification('Search 🔍', `Searching for: "${this.value}"`);
                console.log(`[Search] Query: ${this.value}`);
            }
        });
    }
}

// ==================== MENU ITEM INTERACTIONS ====================
function setupMenuItems() {
    menuItems.forEach(item => {
        item.addEventListener('click', function() {
            // Remove active class from all items
            menuItems.forEach(i => i.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            const menuText = this.querySelector('.menu-text').textContent;
            showNotification('Navigation', `Switched to ${menuText}`);
            console.log(`[Menu] Navigated to: ${menuText}`);
        });
    });
}

// ==================== POST ACTION BUTTONS ====================
function setupPostActions() {
    actionButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent.trim().split(' ')[1]; // Get action name
            
            // Add active animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 100);

            // Show feedback
            const emoji = this.textContent.trim().split(' ')[0];
            showNotification('Action', `${emoji} ${action} action performed!`);
            console.log(`[Post Action] ${action}`);
        });
    });
}

// ==================== PHOTO GALLERY INTERACTIONS ====================
function setupPhotoGallery() {
    photoItems.forEach((item, index) => {
        item.addEventListener('click', function() {
            const likes = this.querySelector('.photo-overlay span').textContent;
            showNotification('Photo Gallery', `Opening photo ${index + 1} • ${likes}`);
            console.log(`[Gallery] Photo ${index + 1} clicked`);
            
            // Simulate opening Instagram
            setTimeout(() => {
                window.open('https://www.instagram.com/', '_blank');
            }, 500);
        });
    });
}

// ==================== FOLLOW BUTTON FUNCTIONALITY ====================
function setupFollowButtons() {
    followButtons.forEach(button => {
        button.addEventListener('click', function() {
            const isFollowing = this.textContent === 'Following';
            
            if (isFollowing) {
                this.textContent = 'Follow';
                this.style.background = '#FF69B4';
                showNotification('Unfollowed', 'You unfollowed this account');
            } else {
                this.textContent = 'Following';
                this.style.background = '#e4e6e9';
                this.style.color = '#1c1e21';
                showNotification('Following', 'You are now following this account!');
            }
            
            console.log(`[Follow] Button toggled: ${this.textContent}`);
        });
    });
}

// ==================== POST COMPOSER ====================
function setupPostComposer() {
    if (composerInput) {
        composerInput.addEventListener('click', function() {
            showNotification('Create Post', 'Opening post composer...');
            console.log('[Composer] Clicked');
        });
    }

    const composerButtons = document.querySelectorAll('.composer-btn');
    composerButtons.forEach(button => {
        button.addEventListener('click', function() {
            const action = this.textContent.trim();
            showNotification('Composer', `Adding ${action} to post`);
            console.log(`[Composer] ${action} clicked`);
        });
    });
}

// ==================== SOCIAL LINK ANALYTICS ====================
function setupSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-link');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const platform = this.querySelector('strong').textContent;
            console.log(`[Social] Clicked: ${platform}`);
            showNotification('Opening...', `Redirecting to ${platform}`);
        });
    });
}

// ==================== TRENDING ITEMS ====================
function setupTrendingItems() {
    const trendingItems = document.querySelectorAll('.trending-item');
    
    trendingItems.forEach(item => {
        item.addEventListener('click', function() {
            const topic = this.querySelector('.trending-topic').textContent;
            const posts = this.querySelector('.trending-posts').textContent;
            showNotification('Trending Topic', `${topic} • ${posts}`);
            console.log(`[Trending] Clicked: ${topic}`);
        });
    });
}

// ==================== PROFILE AVATAR CLICK ====================
function setupProfileAvatarClick() {
    const navProfile = document.querySelector('.nav-profile img');
    if (navProfile) {
        navProfile.addEventListener('click', function() {
            showNotification('Profile Menu', 'Opening profile options...');
            console.log('[Profile] Avatar clicked');
        });
    }
}

// ==================== NAV ICON BUTTONS ====================
function setupNavIconButtons() {
    const navIconButtons = document.querySelectorAll('.nav-icon-btn');
    
    navIconButtons.forEach(button => {
        button.addEventListener('click', function() {
            const title = this.getAttribute('title');
            showNotification(title, `Opening ${title.toLowerCase()}...`);
            console.log(`[Nav] ${title} clicked`);
        });
    });
}

// ==================== SCROLL POSITION TRACKER ====================
function setupScrollTracker() {
    let lastScrollTop = 0;
    const nav = document.querySelector('.top-nav');
    
    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            nav.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            nav.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    }, { passive: true });
    
    // Add transition
    nav.style.transition = 'transform 0.3s ease';
}

// ==================== LAZY LOAD IMAGES ====================
function setupLazyLoading() {
    const images = document.querySelectorAll('img');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.style.opacity = '0';
                img.style.transition = 'opacity 0.3s';
                
                setTimeout(() => {
                    img.style.opacity = '1';
                }, 100);
                
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ==================== REAL-TIME UPDATES SIMULATION ====================
function simulateRealTimeUpdates() {
    // Simulate notification badge updates
    setInterval(() => {
        const notificationBtn = document.querySelector('.nav-icon-btn[title="Notifications"]');
        if (notificationBtn && Math.random() > 0.95) {
            console.log('[Realtime] New notification received');
        }
    }, 10000); // Check every 10 seconds
}

// ==================== KEYBOARD SHORTCUTS ====================
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Alt + S: Focus search
        if (e.altKey && e.key === 's') {
            e.preventDefault();
            searchInput?.focus();
            showNotification('Shortcut', 'Search bar focused (Alt+S)');
        }
        
        // Alt + H: Go to home
        if (e.altKey && e.key === 'h') {
            e.preventDefault();
            const homeBtn = document.querySelector('.menu-item');
            homeBtn?.click();
        }
        
        // Escape: Close any open overlays
        if (e.key === 'Escape') {
            const notification = document.querySelector('.notification');
            if (notification) {
                notification.remove();
            }
        }
    });
}

// ==================== THEME PREFERENCE ====================
function setupThemePreference() {
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme') || 'light';
    console.log(`[Theme] Current theme: ${savedTheme}`);
    
    // Could implement dark mode toggle here
}

// ==================== WELCOME MESSAGE ====================
function showWelcomeMessage() {
    setTimeout(() => {
        console.log('🐱 Welcome to Hana & Nezzi Dashboard! 🐱');
        console.log('📱 Facebook-style social media interface');
        console.log('💕 Made with love for Korean Shorthair cats');
        
        showNotification('Welcome! 🎉', 'Welcome to Hana & Nezzi Dashboard');
    }, 1000);
}

// ==================== ANALYTICS ====================
function trackPageView() {
    console.log('[Analytics] Page loaded');
    console.log('[Analytics] User agent:', navigator.userAgent);
    console.log('[Analytics] Screen size:', window.innerWidth, 'x', window.innerHeight);
    console.log('[Analytics] Timestamp:', new Date().toISOString());
}

// ==================== EASTER EGG - CAT EMOJI RAIN ====================
function setupEasterEgg() {
    let clickCount = 0;
    const logo = document.querySelector('.logo');
    
    if (logo) {
        logo.addEventListener('click', function() {
            clickCount++;
            
            if (clickCount >= 5) {
                triggerCatEmojiRain();
                clickCount = 0;
            }
        });
    }
}

function triggerCatEmojiRain() {
    const emojis = ['🐱', '😺', '😸', '😻', '🐈', '🐾'];
    const duration = 3000;
    const interval = 100;
    
    showNotification('Easter Egg! 🎉', 'Cat emoji rain activated!');
    
    const rainInterval = setInterval(() => {
        const emoji = document.createElement('div');
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        emoji.style.cssText = `
            position: fixed;
            top: -50px;
            left: ${Math.random() * 100}%;
            font-size: ${20 + Math.random() * 30}px;
            z-index: 9999;
            pointer-events: none;
            animation: fall ${2 + Math.random() * 2}s linear;
        `;
        
        document.body.appendChild(emoji);
        
        setTimeout(() => emoji.remove(), 4000);
    }, interval);
    
    setTimeout(() => clearInterval(rainInterval), duration);
    
    // Add fall animation
    if (!document.getElementById('fall-animation')) {
        const style = document.createElement('style');
        style.id = 'fall-animation';
        style.textContent = `
            @keyframes fall {
                to {
                    top: 100vh;
                    transform: rotate(360deg);
                }
            }
        `;
        document.head.appendChild(style);
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', function() {
    console.log('🎉 Dashboard initializing...');
    
    // Initialize all features
    calculateYearsTogether();
    setupNameInteractions();
    setupSearchFunctionality();
    setupMenuItems();
    setupPostActions();
    setupPhotoGallery();
    setupFollowButtons();
    setupPostComposer();
    setupSocialLinks();
    setupTrendingItems();
    setupProfileAvatarClick();
    setupNavIconButtons();
    setupScrollTracker();
    setupLazyLoading();
    simulateRealTimeUpdates();
    setupKeyboardShortcuts();
    setupThemePreference();
    setupEasterEgg();
    trackPageView();
    showWelcomeMessage();
    
    console.log('✅ Dashboard initialized successfully!');
});

// ==================== SERVICE WORKER REGISTRATION (Optional) ====================
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Could register a service worker for offline functionality
        console.log('[PWA] Service worker support detected');
    });
}

// ==================== PERFORMANCE MONITORING ====================
window.addEventListener('load', () => {
    if (performance.timing) {
        const loadTime = performance.timing.loadEventEnd - performance.timing.navigationStart;
        console.log(`[Performance] Page loaded in ${loadTime}ms`);
    }
});
