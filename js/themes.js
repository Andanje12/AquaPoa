// ========================================
// AQUAPOA - THEME SWITCHER
// 8 Beautiful Themes with Persistence
// ========================================

class ThemeManager {
    constructor() {
        this.themes = [
            { id: 'ocean', name: 'Ocean', color: '#4ecdc4' },
            { id: 'space', name: 'Space', color: '#9b87f5' },
            { id: 'desert', name: 'Desert', color: '#f4a261' },
            { id: 'forest', name: 'Forest', color: '#81c784' },
            { id: 'sunset', name: 'Sunset', color: '#ff9f4a' },
            { id: 'arctic', name: 'Arctic', color: '#76c7f0' },
            { id: 'lavender', name: 'Lavender', color: '#b19cd9' },
            { id: 'midnight', name: 'Midnight', color: '#7b2cbf' }
        ];
        
        this.currentTheme = localStorage.getItem('aquapoa-theme') || 'ocean';
        this.init();
    }
    
    init() {
        this.applyTheme(this.currentTheme);
        this.initThemeSwitcher();
        this.updateActiveOption();
        
        // Listen for theme changes from other tabs
        window.addEventListener('storage', (e) => {
            if (e.key === 'aquapoa-theme') {
                this.applyTheme(e.newValue);
            }
        });
    }
    
    applyTheme(themeId) {
        document.body.setAttribute('data-theme', themeId);
        localStorage.setItem('aquapoa-theme', themeId);
        this.currentTheme = themeId;
        
        // Dispatch custom event for other components
        window.dispatchEvent(new CustomEvent('themeChanged', { 
            detail: { theme: themeId } 
        }));
        
        // Update meta theme-color
        const themeColor = this.getThemeColor(themeId);
        document.querySelector('meta[name="theme-color"]')?.setAttribute('content', themeColor);
    }
    
    getThemeColor(themeId) {
        const colors = {
            ocean: '#4ecdc4',
            space: '#9b87f5',
            desert: '#f4a261',
            forest: '#81c784',
            sunset: '#ff9f4a',
            arctic: '#76c7f0',
            lavender: '#b19cd9',
            midnight: '#7b2cbf'
        };
        return colors[themeId] || '#4ecdc4';
    }
    
    initThemeSwitcher() {
        const themeBtn = document.getElementById('themeBtn');
        const themeDropdown = document.getElementById('themeDropdown');
        
        if (!themeBtn || !themeDropdown) return;
        
        // Populate theme options
        themeDropdown.innerHTML = this.themes.map(theme => `
            <div class="theme-option ${theme.id === this.currentTheme ? 'active' : ''}" data-theme="${theme.id}">
                <span class="color-dot" style="background: ${theme.color}; box-shadow: 0 0 10px ${theme.color};"></span>
                ${theme.name}
                ${theme.id === this.currentTheme ? '<i class="fas fa-check" style="margin-left: auto;"></i>' : ''}
            </div>
        `).join('');
        
        // Toggle dropdown on click
        themeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            themeDropdown.style.opacity = '1';
            themeDropdown.style.visibility = 'visible';
            themeDropdown.style.transform = 'translateY(0)';
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!themeBtn.contains(e.target) && !themeDropdown.contains(e.target)) {
                themeDropdown.style.opacity = '0';
                themeDropdown.style.visibility = 'hidden';
                themeDropdown.style.transform = 'translateY(-10px)';
            }
        });
        
        // Theme option click
        themeDropdown.querySelectorAll('.theme-option').forEach(option => {
            option.addEventListener('click', () => {
                const theme = option.dataset.theme;
                this.applyTheme(theme);
                this.updateActiveOption();
                
                // Close dropdown
                themeDropdown.style.opacity = '0';
                themeDropdown.style.visibility = 'hidden';
                themeDropdown.style.transform = 'translateY(-10px)';
                
                // Show notification
                const themeName = this.themes.find(t => t.id === theme)?.name || theme;
                showNotification(`🎨 ${themeName} theme activated`, 'success');
            });
        });
    }
    
    updateActiveOption() {
        document.querySelectorAll('.theme-option').forEach(opt => {
            const theme = opt.dataset.theme;
            if (theme === this.currentTheme) {
                opt.classList.add('active');
                if (!opt.querySelector('.fa-check')) {
                    opt.innerHTML += '<i class="fas fa-check" style="margin-left: auto;"></i>';
                }
            } else {
                opt.classList.remove('active');
                const check = opt.querySelector('.fa-check');
                if (check) check.remove();
            }
        });
    }
    
    getCurrentTheme() {
        return this.currentTheme;
    }
    
    getAllThemes() {
        return this.themes;
    }
}

// Initialize theme manager
document.addEventListener('DOMContentLoaded', () => {
    window.themeManager = new ThemeManager();
});