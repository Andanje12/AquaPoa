// ========================================
// AQUAPOA - AUTHENTICATION SYSTEM
// Mock authentication with role-based access
// ========================================

class AuthSystem {
    constructor() {
        this.users = [
            {
                id: 1,
                name: 'Brian Kipngeno',
                email: 'brian@aquapoa.com',
                password: 'admin123',
                role: 'admin',
                phone: '+254 703 475452',
                avatar: 'images/profile/brian.jpg',
                joined: '2024-01-01',
                preferences: {
                    theme: 'ocean',
                    notifications: true,
                    emailAlerts: true,
                    smsAlerts: true
                }
            },
            {
                id: 2,
                name: 'Douglas Andanje',
                email: 'douglas@aquapoa.com',
                password: 'admin123',
                role: 'admin',
                phone: '+254 746 462294',
                avatar: 'images/profile/douglas.jpg',
                joined: '2024-01-01',
                preferences: {
                    theme: 'ocean',
                    notifications: true,
                    emailAlerts: true,
                    smsAlerts: true
                }
            },
            {
                id: 3,
                name: 'Test User',
                email: 'user@test.com',
                password: 'user123',
                role: 'user',
                phone: '+254 712 345678',
                avatar: 'images/profile/default-avatar.png',
                joined: '2024-02-15',
                preferences: {
                    theme: 'ocean',
                    notifications: true,
                    emailAlerts: false,
                    smsAlerts: false
                }
            }
        ];
        
        this.currentUser = null;
        this.sessionKey = 'aquapoa-session';
        this.rememberKey = 'aquapoa-remember';
        this.init();
    }
    
    init() {
        this.checkSession();
        this.initAuthForms();
        this.updateUI();
        
        // Listen for auth changes
        window.addEventListener('authChanged', () => {
            this.updateUI();
        });
    }
    
    checkSession() {
        // Check session storage
        const sessionUser = sessionStorage.getItem(this.sessionKey);
        if (sessionUser) {
            try {
                this.currentUser = JSON.parse(sessionUser);
                return;
            } catch (e) {
                sessionStorage.removeItem(this.sessionKey);
            }
        }
        
        // Check local storage (remember me)
        const rememberedUser = localStorage.getItem(this.rememberKey);
        if (rememberedUser) {
            try {
                this.currentUser = JSON.parse(rememberedUser);
            } catch (e) {
                localStorage.removeItem(this.rememberKey);
            }
        }
    }
    
    initAuthForms() {
        // Login form
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleLogin(loginForm);
            });
        }
        
        // Register form
        const registerForm = document.getElementById('registerForm');
        if (registerForm) {
            registerForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleRegister(registerForm);
            });
        }
        
        // Logout button
        const logoutBtn = document.getElementById('logoutBtn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', () => {
                this.logout();
            });
        }
        
        // Profile form
        const profileForm = document.getElementById('profileForm');
        if (profileForm) {
            profileForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.updateProfile(profileForm);
            });
        }
    }
    
    handleLogin(form) {
        const email = form.querySelector('#email')?.value;
        const password = form.querySelector('#password')?.value;
        const remember = form.querySelector('#remember')?.checked || false;
        
        if (!email || !password) {
            showNotification('Please enter email and password', 'warning');
            return;
        }
        
        // Find user
        const user = this.users.find(u => u.email === email && u.password === password);
        
        if (user) {
            // Remove password before storing
            const { password, ...safeUser } = user;
            this.currentUser = safeUser;
            
            // Save session
            if (remember) {
                localStorage.setItem(this.rememberKey, JSON.stringify(safeUser));
            } else {
                sessionStorage.setItem(this.sessionKey, JSON.stringify(safeUser));
            }
            
            // Show success
            showNotification(`Welcome back, ${user.name}!`, 'success');
            
            // Dispatch event
            window.dispatchEvent(new CustomEvent('authChanged'));
            
            // Redirect based on role
            setTimeout(() => {
                if (user.role === 'admin') {
                    window.location.href = 'admin/dashboard.html';
                } else {
                    window.location.href = 'profile.html';
                }
            }, 1500);
        } else {
            showNotification('Invalid email or password', 'error');
        }
    }
    
    handleRegister(form) {
        const name = form.querySelector('#name')?.value;
        const email = form.querySelector('#email')?.value;
        const phone = form.querySelector('#phone')?.value;
        const password = form.querySelector('#password')?.value;
        const confirm = form.querySelector('#confirmPassword')?.value;
        
        if (!name || !email || !phone || !password) {
            showNotification('Please fill all fields', 'warning');
            return;
        }
        
        if (password !== confirm) {
            showNotification('Passwords do not match', 'error');
            return;
        }
        
        if (password.length < 8) {
            showNotification('Password must be at least 8 characters', 'warning');
            return;
        }
        
        // Check if email exists
        if (this.users.some(u => u.email === email)) {
            showNotification('Email already registered', 'error');
            return;
        }
        
        // Create new user
        const newUser = {
            id: this.users.length + 1,
            name,
            email,
            phone,
            role: 'user',
            avatar: 'images/profile/default-avatar.png',
            joined: new Date().toISOString().split('T')[0],
            preferences: {
                theme: 'ocean',
                notifications: true,
                emailAlerts: true,
                smsAlerts: false
            }
        };
        
        // In a real app, you'd hash the password
        // For demo, we'll store with password (not recommended for production)
        this.users.push({ ...newUser, password });
        
        showNotification('Registration successful! Please login.', 'success');
        
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    }
    
    logout() {
        this.currentUser = null;
        sessionStorage.removeItem(this.sessionKey);
        localStorage.removeItem(this.rememberKey);
        
        showNotification('Logged out successfully', 'info');
        
        window.dispatchEvent(new CustomEvent('authChanged'));
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
    
    updateProfile(form) {
        if (!this.currentUser) {
            showNotification('Please login first', 'warning');
            return;
        }
        
        const name = form.querySelector('#name')?.value;
        const phone = form.querySelector('#phone')?.value;
        const theme = form.querySelector('#theme')?.value;
        const notifications = form.querySelector('#notifications')?.checked;
        const emailAlerts = form.querySelector('#emailAlerts')?.checked;
        const smsAlerts = form.querySelector('#smsAlerts')?.checked;
        
        // Update user
        this.currentUser = {
            ...this.currentUser,
            name: name || this.currentUser.name,
            phone: phone || this.currentUser.phone,
            preferences: {
                theme: theme || this.currentUser.preferences?.theme || 'ocean',
                notifications: notifications !== undefined ? notifications : this.currentUser.preferences?.notifications,
                emailAlerts: emailAlerts !== undefined ? emailAlerts : this.currentUser.preferences?.emailAlerts,
                smsAlerts: smsAlerts !== undefined ? smsAlerts : this.currentUser.preferences?.smsAlerts
            }
        };
        
        // Update stored session
        const storage = localStorage.getItem(this.rememberKey) ? localStorage : sessionStorage;
        storage.setItem(this.rememberKey, JSON.stringify(this.currentUser));
        
        showNotification('Profile updated successfully', 'success');
        
        // Update theme if changed
        if (theme && window.themeManager) {
            window.themeManager.applyTheme(theme);
        }
    }
    
    updateUI() {
        // Update user name in navbar
        const userNameEl = document.getElementById('userName');
        if (userNameEl) {
            userNameEl.textContent = this.currentUser?.name || 'Guest';
        }
        
        // Update avatar
        const avatarEl = document.getElementById('userAvatar');
        if (avatarEl) {
            avatarEl.src = this.currentUser?.avatar || 'images/profile/default-avatar.png';
        }
        
        // Update login/logout buttons
        document.querySelectorAll('.login-btn').forEach(btn => {
            if (this.currentUser) {
                btn.innerHTML = '<i class="fas fa-user"></i> Profile';
                btn.href = 'profile.html';
            } else {
                btn.innerHTML = '<i class="fas fa-user"></i> Login';
                btn.href = 'login.html';
            }
        });
        
        // Show/hide admin links
        document.querySelectorAll('.admin-only').forEach(el => {
            el.style.display = this.currentUser?.role === 'admin' ? 'block' : 'none';
        });
        
        // Update profile page if on profile
        if (window.location.pathname.includes('profile.html') && this.currentUser) {
            this.populateProfileForm();
        }
    }
    
    populateProfileForm() {
        if (!this.currentUser) return;
        
        const form = document.getElementById('profileForm');
        if (!form) return;
        
        form.querySelector('#name').value = this.currentUser.name || '';
        form.querySelector('#email').value = this.currentUser.email || '';
        form.querySelector('#phone').value = this.currentUser.phone || '';
        form.querySelector('#joined').value = this.formatDate(this.currentUser.joined);
        
        const themeSelect = form.querySelector('#theme');
        if (themeSelect && this.currentUser.preferences?.theme) {
            themeSelect.value = this.currentUser.preferences.theme;
        }
        
        const notifications = form.querySelector('#notifications');
        if (notifications) {
            notifications.checked = this.currentUser.preferences?.notifications || false;
        }
        
        const emailAlerts = form.querySelector('#emailAlerts');
        if (emailAlerts) {
            emailAlerts.checked = this.currentUser.preferences?.emailAlerts || false;
        }
        
        const smsAlerts = form.querySelector('#smsAlerts');
        if (smsAlerts) {
            smsAlerts.checked = this.currentUser.preferences?.smsAlerts || false;
        }
    }
    
    formatDate(dateString) {
        if (!dateString) return 'N/A';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }
    
    isAuthenticated() {
        return this.currentUser !== null;
    }
    
    isAdmin() {
        return this.currentUser?.role === 'admin';
    }
    
    getCurrentUser() {
        return this.currentUser;
    }
    
    requireAuth(redirectTo = 'login.html') {
        if (!this.isAuthenticated()) {
            window.location.href = redirectTo;
            return false;
        }
        return true;
    }
    
    requireAdmin(redirectTo = 'index.html') {
        if (!this.isAdmin()) {
            window.location.href = redirectTo;
            return false;
        }
        return true;
    }
}

// Initialize auth system
document.addEventListener('DOMContentLoaded', () => {
    window.auth = new AuthSystem();
});