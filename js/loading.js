// ========================================
// BEAUTIFUL PAGE LOADING SYSTEM
// ========================================

class PageLoader {
    constructor() {
        this.loadingEnabled = true;
        this.transitionTime = 800;
        this.init();
    }

    init() {
        // Add loading elements to page
        this.injectLoadingElements();
        
        // Handle initial page load
        this.handleInitialLoad();
        
        // Handle page transitions
        this.setupPageTransitions();
        
        // Handle AJAX/fetch requests
        this.setupAjaxInterceptors();
        
        // Handle image loading
        this.setupLazyLoading();
    }

    injectLoadingElements() {
        // Page transition overlay
        const transitionOverlay = document.createElement('div');
        transitionOverlay.className = 'page-transition';
        transitionOverlay.id = 'pageTransition';
        document.body.appendChild(transitionOverlay);

        // Water ripple loader
        const rippleLoader = document.createElement('div');
        rippleLoader.className = 'water-ripple-loader';
        rippleLoader.id = 'rippleLoader';
        rippleLoader.innerHTML = `
            <div class="ripple"></div>
            <div class="ripple"></div>
            <div class="ripple"></div>
        `;
        document.body.appendChild(rippleLoader);

        // Wave progress loader (top bar)
        const waveLoader = document.createElement('div');
        waveLoader.className = 'wave-loader';
        waveLoader.id = 'waveLoader';
        document.body.appendChild(waveLoader);

        // Floating bubbles background
        const bubbles = document.createElement('div');
        bubbles.className = 'floating-bubbles';
        bubbles.innerHTML = `
            <div class="bubble-bg"></div>
            <div class="bubble-bg"></div>
            <div class="bubble-bg"></div>
            <div class="bubble-bg"></div>
            <div class="bubble-bg"></div>
        `;
        document.body.appendChild(bubbles);
    }

    handleInitialLoad() {
        // Show splash screen
        this.showSplashScreen();
        
        // Animate page elements
        this.animatePageElements();
        
        // Update loading progress
        this.simulateLoadingProgress();
    }

    showSplashScreen() {
        const splash = document.getElementById('splashScreen');
        if (splash) {
            // Splash already exists from index.html
            return;
        }

        // Create beautiful splash screen
        const splashScreen = document.createElement('div');
        splashScreen.className = 'splash-screen';
        splashScreen.id = 'dynamicSplash';
        splashScreen.innerHTML = `
            <div class="waves"></div>
            <div class="bubbles">
                <div class="bubble" style="left: 10%;"></div>
                <div class="bubble" style="left: 30%; animation-delay: 1s;"></div>
                <div class="bubble" style="left: 50%; animation-delay: 2s;"></div>
                <div class="bubble" style="left: 70%; animation-delay: 0.5s;"></div>
                <div class="bubble" style="left: 90%; animation-delay: 1.5s;"></div>
            </div>
            <div class="splash-content">
                <img src="images/Aqua-logo1.png" alt="AquaPoa" class="splash-logo">
                <h1 class="typing-text" data-text="Stay Safe, Stay Poa">Stay Safe, Stay Poa</h1>
                <div class="water-loader">
                    <div class="water-fill"></div>
                </div>
                <div class="loading-stats">
                    <span id="loadingPercentage">0%</span>
                    <span id="loadingStatus">Initializing...</span>
                </div>
            </div>
        `;
        document.body.appendChild(splashScreen);

        // Remove splash after animation
        setTimeout(() => {
            splashScreen.style.animation = 'fadeOut 1s ease forwards';
            setTimeout(() => {
                splashScreen.remove();
                this.startPageAnimations();
            }, 1000);
        }, 3000);
    }

    simulateLoadingProgress() {
        let progress = 0;
        const percentageEl = document.getElementById('loadingPercentage');
        const statusEl = document.getElementById('loadingStatus');
        const statuses = [
            'Initializing Aqua AI...',
            'Loading water quality data...',
            'Calibrating sensors...',
            'Connecting to cameras...',
            'Almost ready...',
            'Welcome to AquaPoa!'
        ];

        const interval = setInterval(() => {
            progress += Math.random() * 10;
            if (progress >= 100) {
                progress = 100;
                clearInterval(interval);
            }

            if (percentageEl) {
                percentageEl.textContent = Math.floor(progress) + '%';
            }

            if (statusEl) {
                const index = Math.floor(progress / 20);
                if (index < statuses.length) {
                    statusEl.textContent = statuses[index];
                }
            }

            // Update wave loader
            const waveLoader = document.getElementById('waveLoader');
            if (waveLoader) {
                waveLoader.style.transform = `scaleX(${progress / 100})`;
            }
        }, 200);
    }

    animatePageElements() {
        // Add fade-in to main content
        const mainContent = document.querySelector('main');
        if (mainContent) {
            mainContent.classList.add('page-fade-in');
        }

        // Stagger animate cards
        const cards = document.querySelectorAll('.stat-card, .feature-card, .alert-card');
        cards.forEach((card, index) => {
            card.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.1}s`;
            card.style.opacity = '0';
        });

        // Animate sections on scroll
        this.setupScrollAnimations();
    }

    setupScrollAnimations() {
        const sections = document.querySelectorAll('section');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('slide-in-up');
                    
                    // Animate children
                    const children = entry.target.children;
                    Array.from(children).forEach((child, index) => {
                        child.style.animation = `fadeInUp 0.5s ease forwards ${index * 0.1}s`;
                    });
                }
            });
        }, { threshold: 0.1 });

        sections.forEach(section => {
            observer.observe(section);
        });
    }

    setupPageTransitions() {
        // Intercept all link clicks
        document.addEventListener('click', (e) => {
            const link = e.target.closest('a');
            if (link && link.href && !link.href.includes('#') && link.hostname === window.location.hostname) {
                e.preventDefault();
                this.navigateToPage(link.href);
            }
        });

        // Handle back/forward buttons
        window.addEventListener('popstate', () => {
            this.transitionPage();
        });
    }

    navigateToPage(url) {
        const transition = document.getElementById('pageTransition');
        const ripple = document.getElementById('rippleLoader');
        
        // Start transition
        transition.classList.add('active');
        ripple.classList.add('active');
        
        // Show loading bar
        const waveLoader = document.getElementById('waveLoader');
        waveLoader.classList.add('loading');
        
        // Simulate loading
        let progress = 0;
        const interval = setInterval(() => {
            progress += 20;
            waveLoader.style.transform = `scaleX(${progress / 100})`;
            
            if (progress >= 100) {
                clearInterval(interval);
                
                // Navigate to new page
                setTimeout(() => {
                    window.location.href = url;
                }, 300);
            }
        }, 100);
    }

    transitionPage() {
        // Animate page transition
        const content = document.querySelector('.main-content');
        if (content) {
            content.style.animation = 'fadeOut 0.3s ease forwards';
            setTimeout(() => {
                content.style.animation = 'fadeIn 0.3s ease forwards';
            }, 300);
        }
    }

    setupAjaxInterceptors() {
        // Show loader on AJAX requests
        const originalFetch = window.fetch;
        window.fetch = async (...args) => {
            this.showLoader();
            try {
                const response = await originalFetch(...args);
                this.hideLoader();
                return response;
            } catch (error) {
                this.hideLoader();
                throw error;
            }
        };

        // XMLHttpRequest interceptor
        const XHR = XMLHttpRequest.prototype;
        const originalOpen = XHR.open;
        const originalSend = XHR.send;
        const self = this;

        XHR.open = function() {
            this._url = arguments[1];
            return originalOpen.apply(this, arguments);
        };

        XHR.send = function() {
            self.showLoader();
            this.addEventListener('loadend', () => self.hideLoader());
            return originalSend.apply(this, arguments);
        };
    }

    setupLazyLoading() {
        // Lazy load images with fade effect
        const images = document.querySelectorAll('img[data-src]');
        
        const imageObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('blur-to-clear');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    }

    showLoader() {
        const waveLoader = document.getElementById('waveLoader');
        if (waveLoader) {
            waveLoader.classList.add('loading');
        }
    }

    hideLoader() {
        const waveLoader = document.getElementById('waveLoader');
        if (waveLoader) {
            setTimeout(() => {
                waveLoader.classList.remove('loading');
                waveLoader.style.transform = 'scaleX(0)';
            }, 500);
        }
    }

    startPageAnimations() {
        // Counter animations
        this.animateCounters();
        
        // Typing effects
        this.animateTyping();
        
        // Progress bars
        this.animateProgressBars();
    }

    animateCounters() {
        const counters = document.querySelectorAll('.counter');
        
        counters.forEach(counter => {
            const target = parseInt(counter.dataset.target);
            const duration = parseInt(counter.dataset.duration) || 2000;
            const step = target / (duration / 10);
            let current = 0;

            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    counter.textContent = target;
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current);
                }
            }, 10);
        });
    }

    animateTyping() {
        const typingElements = document.querySelectorAll('.typing-effect');
        
        typingElements.forEach(el => {
            const text = el.dataset.text || el.textContent;
            el.textContent = '';
            
            let i = 0;
            const timer = setInterval(() => {
                if (i < text.length) {
                    el.textContent += text.charAt(i);
                    i++;
                } else {
                    clearInterval(timer);
                }
            }, 100);
        });
    }

    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        
        progressBars.forEach(bar => {
            const target = parseInt(bar.dataset.target) || parseInt(bar.style.width) || 0;
            bar.style.width = '0%';
            
            setTimeout(() => {
                bar.style.transition = 'width 1s ease';
                bar.style.width = target + '%';
            }, 500);
        });
    }
}

// ========================================
// PAGE ENTRANCE EFFECTS
// ========================================

class PageEntranceEffects {
    constructor() {
        this.init();
    }

    init() {
        this.applyEntranceEffect();
        this.setupHoverEffects();
        this.setupParallax();
    }

    applyEntranceEffect() {
        // Get entrance type from URL or data attribute
        const entranceType = document.body.dataset.entrance || 'fade';
        
        const effects = {
            fade: 'page-fade-in',
            slideRight: 'slide-in-right',
            slideLeft: 'slide-in-left',
            zoom: 'zoom-in',
            blur: 'blur-to-clear',
            water: 'water-rise',
            ripple: 'ripple-center',
            wave: 'wave-sweep',
            digital: 'digital-scan',
            glitch: 'glitch-effect'
        };

        const effectClass = effects[entranceType] || 'page-fade-in';
        document.body.classList.add(effectClass);
    }

    setupHoverEffects() {
        // 3D tilt effect on cards
        const cards = document.querySelectorAll('.stat-card, .feature-card');
        
        cards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
            });
        });
    }

    setupParallax() {
        // Parallax scrolling effect
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            
            // Parallax elements
            document.querySelectorAll('.parallax').forEach(el => {
                const speed = el.dataset.speed || 0.5;
                el.style.transform = `translateY(${scrolled * speed}px)`;
            });
            
            // Wave effect
            const waves = document.querySelectorAll('.waves');
            waves.forEach(wave => {
                wave.style.transform = `translateX(${scrolled * 0.5}px)`;
            });
        });
    }
}

// ========================================
// INITIALIZE EVERYTHING
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize page loader
    window.pageLoader = new PageLoader();
    
    // Initialize entrance effects
    window.entranceEffects = new PageEntranceEffects();
    
    // Add loading class to body
    document.body.classList.add('loading');
    
    // Remove loading class after page is fully loaded
    window.addEventListener('load', () => {
        document.body.classList.remove('loading');
        
        // Trigger entrance animations
        setTimeout(() => {
            document.body.classList.add('loaded');
        }, 500);
    });
});

// ========================================
// HELPER FUNCTIONS
// ========================================

// Preload next page
function preloadPage(url) {
    const link = document.createElement('link');
    link.rel = 'prefetch';
    link.href = url;
    document.head.appendChild(link);
}

// Add ripple effect to buttons
function addRippleEffect() {
    const buttons = document.querySelectorAll('.btn');
    
    buttons.forEach(button => {
        button.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            ripple.classList.add('ripple-effect');
            
            const rect = button.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = e.clientX - rect.left - size/2 + 'px';
            ripple.style.top = e.clientY - rect.top - size/2 + 'px';
            
            button.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    });
}

// Smooth scroll with progress
function smoothScroll(target, duration = 1000) {
    const targetElement = document.querySelector(target);
    const targetPosition = targetElement.getBoundingClientRect().top;
    const startPosition = window.pageYOffset;
    const distance = targetPosition;
    let startTime = null;

    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const progress = Math.min(timeElapsed / duration, 1);
        
        // Easing function
        const ease = progress < 0.5 
            ? 2 * progress * progress 
            : 1 - Math.pow(-2 * progress + 2, 2) / 2;
        
        window.scrollTo(0, startPosition + distance * ease);
        
        // Update progress bar
        const progressBar = document.getElementById('progressBar');
        if (progressBar) {
            progressBar.style.width = (progress * 100) + '%';
        }
        
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }

    requestAnimationFrame(animation);
}