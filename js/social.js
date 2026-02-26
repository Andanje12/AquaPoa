// ========================================
// AQUAPOA - SOCIAL MEDIA INTEGRATION
// Share buttons and social links
// ========================================

class SocialManager {
    constructor() {
        this.socialLinks = {
            whatsapp: {
                primary: {
                    url: 'https://wa.me/254703475452',
                    number: '+254 703 475452',
                    label: 'WhatsApp (Primary)'
                },
                secondary: {
                    url: 'https://wa.me/254746462294',
                    number: '+254 746 462294',
                    label: 'WhatsApp (Secondary)'
                }
            },
            facebook: {
                url: 'https://facebook.com/AquaPoaOfficial',
                label: 'Facebook',
                icon: 'fab fa-facebook-f'
            },
            twitter: {
                url: 'https://twitter.com/AquaPoa',
                label: 'X (Twitter)',
                icon: 'fab fa-twitter'
            },
            instagram: {
                url: 'https://instagram.com/aquapoa_ke',
                label: 'Instagram',
                icon: 'fab fa-instagram'
            },
            linkedin: {
                url: 'https://linkedin.com/company/aquapoa',
                label: 'LinkedIn',
                icon: 'fab fa-linkedin-in'
            },
            youtube: {
                url: 'https://youtube.com/@AquaPoaTV',
                label: 'YouTube',
                icon: 'fab fa-youtube'
            },
            tiktok: {
                url: 'https://tiktok.com/@aquapoa_ke',
                label: 'TikTok',
                icon: 'fab fa-tiktok'
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupSocialLinks();
        this.setupShareButtons();
        this.setupContactButtons();
    }
    
    setupSocialLinks() {
        // Update all social media links
        document.querySelectorAll('[data-social]').forEach(el => {
            const platform = el.dataset.social;
            if (platform && this.socialLinks[platform]) {
                if (platform === 'whatsapp') {
                    // Handle WhatsApp separately (primary/secondary)
                    el.href = this.socialLinks.whatsapp.primary.url;
                    el.setAttribute('data-number', this.socialLinks.whatsapp.primary.number);
                } else {
                    el.href = this.socialLinks[platform].url;
                }
                el.setAttribute('target', '_blank');
                el.setAttribute('rel', 'noopener noreferrer');
            }
        });
        
        // Setup social dropdown if exists
        this.setupSocialDropdown();
    }
    
    setupSocialDropdown() {
        const dropdown = document.querySelector('.social-dropdown .social-menu');
        if (!dropdown) return;
        
        // Clear existing
        dropdown.innerHTML = '';
        
        // Add admins section
        dropdown.innerHTML += `
            <div class="social-header"><i class="fas fa-crown"></i> ADMINS</div>
            <a href="tel:+254703475452" class="social-item" data-call="+254703475452">
                <i class="fas fa-phone"></i> Brian: +254 703 475452
            </a>
            <a href="tel:+254746462294" class="social-item" data-call="+254746462294">
                <i class="fas fa-phone"></i> Douglas: +254 746 462294
            </a>
        `;
        
        // Add messaging section
        dropdown.innerHTML += `
            <div class="social-header"><i class="fas fa-comments"></i> MESSAGING</div>
            <a href="${this.socialLinks.whatsapp.primary.url}" class="social-item" target="_blank" rel="noopener noreferrer">
                <i class="fab fa-whatsapp"></i> WhatsApp (Primary)
            </a>
            <a href="${this.socialLinks.whatsapp.secondary.url}" class="social-item" target="_blank" rel="noopener noreferrer">
                <i class="fab fa-whatsapp"></i> WhatsApp (Secondary)
            </a>
        `;
        
        // Add social media section
        dropdown.innerHTML += `
            <div class="social-header"><i class="fas fa-globe"></i> SOCIAL MEDIA</div>
        `;
        
        Object.entries(this.socialLinks).forEach(([key, value]) => {
            if (key !== 'whatsapp') {
                dropdown.innerHTML += `
                    <a href="${value.url}" class="social-item" target="_blank" rel="noopener noreferrer">
                        <i class="${value.icon}"></i> ${value.label}
                    </a>
                `;
            }
        });
        
        // Add click handlers for phone numbers
        dropdown.querySelectorAll('[data-call]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const number = btn.dataset.call;
                if (confirm(`Call ${btn.textContent.trim()}?`)) {
                    window.location.href = `tel:${number}`;
                }
            });
        });
    }
    
    setupShareButtons() {
        document.querySelectorAll('[data-share]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const platform = btn.dataset.share;
                this.share(platform);
            });
        });
        
        // Add floating share button
        this.addFloatingShareButton();
    }
    
    addFloatingShareButton() {
        // Only add on content pages
        if (document.querySelector('.no-share')) return;
        
        const shareBtn = document.createElement('div');
        shareBtn.className = 'floating-share';
        shareBtn.innerHTML = `
            <div class="share-main">
                <i class="fas fa-share-alt"></i>
            </div>
            <div class="share-options">
                <a href="#" data-share="facebook" class="share-option" style="background: #1877f2;">
                    <i class="fab fa-facebook-f"></i>
                </a>
                <a href="#" data-share="twitter" class="share-option" style="background: #1da1f2;">
                    <i class="fab fa-twitter"></i>
                </a>
                <a href="#" data-share="whatsapp" class="share-option" style="background: #25d366;">
                    <i class="fab fa-whatsapp"></i>
                </a>
                <a href="#" data-share="linkedin" class="share-option" style="background: #0a66c2;">
                    <i class="fab fa-linkedin-in"></i>
                </a>
                <a href="#" data-share="copy" class="share-option" style="background: #6c757d;">
                    <i class="fas fa-link"></i>
                </a>
            </div>
        `;
        
        document.body.appendChild(shareBtn);
        
        // Toggle options
        shareBtn.querySelector('.share-main').addEventListener('click', () => {
            shareBtn.classList.toggle('active');
        });
        
        // Share handlers
        shareBtn.querySelectorAll('[data-share]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const platform = btn.dataset.share;
                this.share(platform);
                shareBtn.classList.remove('active');
            });
        });
        
        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if (!shareBtn.contains(e.target)) {
                shareBtn.classList.remove('active');
            }
        });
    }
    
    share(platform) {
        const url = encodeURIComponent(window.location.href);
        const title = encodeURIComponent(document.title);
        const text = encodeURIComponent('Check out AquaPoa - AI-Powered Pool Safety System! 🌊');
        
        let shareUrl;
        
        switch(platform) {
            case 'facebook':
                shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
                break;
            case 'twitter':
                shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${text}`;
                break;
            case 'whatsapp':
                shareUrl = `https://wa.me/?text=${text}%20${url}`;
                break;
            case 'linkedin':
                shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
                break;
            case 'copy':
                navigator.clipboard.writeText(window.location.href);
                showNotification('🔗 Link copied to clipboard!', 'success');
                return;
            default:
                return;
        }
        
        if (shareUrl) {
            window.open(shareUrl, '_blank', 'width=600,height=400');
        }
    }
    
    setupContactButtons() {
        // Setup click-to-call
        document.querySelectorAll('[data-call]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const number = btn.dataset.call;
                if (confirm(`Call ${btn.textContent.trim()}?`)) {
                    window.location.href = `tel:${number}`;
                }
            });
        });
        
        // Setup WhatsApp
        document.querySelectorAll('[data-whatsapp]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const number = btn.dataset.whatsapp;
                const message = encodeURIComponent('Hi AquaPoa, I have a question about your pool safety system.');
                window.open(`https://wa.me/${number.replace(/\D/g, '')}?text=${message}`, '_blank');
            });
        });
        
        // Setup email
        document.querySelectorAll('[data-email]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                const email = btn.dataset.email;
                const subject = encodeURIComponent('AquaPoa Inquiry');
                window.location.href = `mailto:${email}?subject=${subject}`;
            });
        });
    }
    
    getSocialStats() {
        // In production, fetch from APIs
        return {
            facebook: { likes: 1250, shares: 340 },
            twitter: { followers: 890, tweets: 156 },
            instagram: { followers: 2100, posts: 89 },
            linkedin: { connections: 450 },
            youtube: { subscribers: 320, views: 15000 },
            tiktok: { followers: 1800, likes: 25000 }
        };
    }
    
    trackShare(platform) {
        // In production, send to analytics
        console.log('Shared on:', platform);
        
        // Could send to Google Analytics
        if (typeof gtag !== 'undefined') {
            gtag('event', 'share', {
                method: platform,
                content_type: 'website',
                content_id: window.location.pathname
            });
        }
    }
}

// Initialize social manager
document.addEventListener('DOMContentLoaded', () => {
    window.socialManager = new SocialManager();
});