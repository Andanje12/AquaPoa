// ========================================
// AQUAPOA - SAFETY DETECTION SYSTEM
// Real-time alert simulation
// ========================================

class SafetyDetectionSystem {
    constructor() {
        this.alerts = [];
        this.stats = {
            totalAlerts: 0,
            activeAlerts: 0,
            resolvedToday: 0,
            averageResponseTime: 0
        };
        this.sensors = {
            ph: 7.2,
            temperature: 28,
            waterLevel: 85,
            turbidity: 2.3,
            crowdLevel: 42,
            motion: false
        };
        this.thresholds = {
            ph: { min: 6.5, max: 8.5 },
            temperature: { min: 24, max: 30 },
            waterLevel: { min: 50, max: 95 },
            turbidity: { max: 5 },
            crowdLevel: { max: 80 }
        };
        
        this.init();
    }
    
    init() {
        this.loadAlerts();
        this.startMonitoring();
        this.setupEventListeners();
    }
    
    startMonitoring() {
        // Monitor sensors every 5 seconds
        setInterval(() => {
            this.updateSensors();
            this.checkThresholds();
        }, 5000);
        
        // Simulate random events
        setInterval(() => {
            if (Math.random() > 0.7) {
                this.generateRandomAlert();
            }
        }, 30000);
    }
    
    updateSensors() {
        // Simulate sensor fluctuations
        this.sensors.ph += (Math.random() - 0.5) * 0.1;
        this.sensors.ph = Math.max(6, Math.min(9, this.sensors.ph));
        
        this.sensors.temperature += (Math.random() - 0.5) * 0.5;
        this.sensors.temperature = Math.max(20, Math.min(35, this.sensors.temperature));
        
        this.sensors.waterLevel += (Math.random() - 0.5) * 2;
        this.sensors.waterLevel = Math.max(40, Math.min(100, this.sensors.waterLevel));
        
        this.sensors.turbidity += (Math.random() - 0.5) * 0.2;
        this.sensors.turbidity = Math.max(0, Math.min(10, this.sensors.turbidity));
        
        // Update crowd level based on time
        const hour = new Date().getHours();
        if (hour >= 17 && hour <= 20) {
            this.sensors.crowdLevel = 70 + Math.random() * 20;
        } else if (hour >= 12 && hour <= 14) {
            this.sensors.crowdLevel = 50 + Math.random() * 30;
        } else {
            this.sensors.crowdLevel = 20 + Math.random() * 30;
        }
        
        // Update UI
        this.updateDashboard();
    }
    
    checkThresholds() {
        // Check pH
        if (this.sensors.ph < this.thresholds.ph.min || this.sensors.ph > this.thresholds.ph.max) {
            this.triggerAlert({
                type: 'waterQuality',
                severity: 'warning',
                message: `pH level ${this.sensors.ph.toFixed(1)} outside safe range`,
                location: 'Main Pool'
            });
        }
        
        // Check temperature
        if (this.sensors.temperature < this.thresholds.temperature.min || 
            this.sensors.temperature > this.thresholds.temperature.max) {
            this.triggerAlert({
                type: 'waterQuality',
                severity: 'warning',
                message: `Water temperature ${this.sensors.temperature.toFixed(1)}°C outside ideal range`,
                location: 'Main Pool'
            });
        }
        
        // Check water level
        if (this.sensors.waterLevel < this.thresholds.waterLevel.min) {
            this.triggerAlert({
                type: 'waterQuality',
                severity: 'warning',
                message: `Water level low (${this.sensors.waterLevel.toFixed(0)}%)`,
                location: 'Main Pool'
            });
        }
        
        if (this.sensors.waterLevel > this.thresholds.waterLevel.max) {
            this.triggerAlert({
                type: 'waterQuality',
                severity: 'warning',
                message: `Water level high (${this.sensors.waterLevel.toFixed(0)}%)`,
                location: 'Main Pool'
            });
        }
        
        // Check turbidity
        if (this.sensors.turbidity > this.thresholds.turbidity.max) {
            this.triggerAlert({
                type: 'waterQuality',
                severity: 'warning',
                message: `High turbidity (${this.sensors.turbidity.toFixed(1)} NTU)`,
                location: 'Main Pool'
            });
        }
        
        // Check crowd level
        if (this.sensors.crowdLevel > this.thresholds.crowdLevel.max) {
            this.triggerAlert({
                type: 'overcrowding',
                severity: 'warning',
                message: `Pool overcrowded (${Math.round(this.sensors.crowdLevel)}%)`,
                location: 'Main Pool'
            });
        }
    }
    
    generateRandomAlert() {
        const types = [
            'drowning',
            'injury',
            'intrusion',
            'cramp',
            'minor'
        ];
        
        const locations = [
            'Deep End',
            'Shallow End',
            'Diving Area',
            'Pool Deck',
            'Changing Rooms'
        ];
        
        const type = types[Math.floor(Math.random() * types.length)];
        const location = locations[Math.floor(Math.random() * locations.length)];
        
        let severity = 'low';
        let message = '';
        
        switch(type) {
            case 'drowning':
                severity = Math.random() > 0.7 ? 'high' : 'medium';
                message = 'Potential drowning detected';
                break;
            case 'injury':
                severity = Math.random() > 0.8 ? 'high' : 'medium';
                message = 'Injury detected in pool area';
                break;
            case 'intrusion':
                severity = 'high';
                message = 'Unauthorized access detected';
                break;
            case 'cramp':
                severity = 'medium';
                message = 'Swimmer showing signs of muscle cramp';
                break;
            case 'minor':
                severity = 'low';
                message = 'Minor incident reported';
                break;
        }
        
        this.triggerAlert({ type, severity, message, location });
    }
    
    triggerAlert(alertData) {
        const alert = {
            id: Date.now(),
            timestamp: new Date().toISOString(),
            type: alertData.type,
            severity: alertData.severity,
            message: alertData.message,
            location: alertData.location,
            acknowledged: false,
            resolved: false,
            responseTime: null
        };
        
        this.alerts.unshift(alert);
        this.stats.totalAlerts++;
        this.stats.activeAlerts++;
        
        // Play sound for high severity
        if (alert.severity === 'high') {
            this.playAlertSound();
        }
        
        // Show notification
        this.showAlertNotification(alert);
        
        // Save to storage
        this.saveAlerts();
        
        // Update UI
        this.updateAlertsPanel();
        
        return alert;
    }
    
    acknowledgeAlert(alertId) {
        const alert = this.alerts.find(a => a.id === alertId);
        if (alert && !alert.acknowledged) {
            alert.acknowledged = true;
            alert.acknowledgedAt = new Date().toISOString();
            this.stats.activeAlerts--;
            this.saveAlerts();
            this.updateAlertsPanel();
        }
    }
    
    resolveAlert(alertId) {
        const alert = this.alerts.find(a => a.id === alertId);
        if (alert && !alert.resolved) {
            alert.resolved = true;
            alert.resolvedAt = new Date().toISOString();
            alert.responseTime = (new Date(alert.resolvedAt) - new Date(alert.timestamp)) / 1000;
            
            if (alert.acknowledged) {
                this.stats.activeAlerts--;
            }
            
            this.stats.resolvedToday++;
            this.updateAverageResponseTime();
            this.saveAlerts();
            this.updateAlertsPanel();
        }
    }
    
    playAlertSound() {
        try {
            const audio = new Audio('audio/alert-sound.mp3');
            audio.volume = 0.5;
            audio.play().catch(e => console.log('Audio play failed:', e));
        } catch (e) {
            console.log('Audio not supported');
        }
    }
    
    showAlertNotification(alert) {
        const severityColors = {
            low: 'var(--info-color)',
            medium: 'var(--warning-color)',
            high: 'var(--danger-color)'
        };
        
        const severityIcons = {
            low: 'fa-info-circle',
            medium: 'fa-exclamation-triangle',
            high: 'fa-exclamation-circle'
        };
        
        const notification = document.createElement('div');
        notification.className = `alert-notification severity-${alert.severity}`;
        notification.style.cssText = `
            position: fixed;
            top: 100px;
            right: 30px;
            background: ${severityColors[alert.severity]};
            color: white;
            padding: 20px;
            border-radius: 15px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.2);
            z-index: 9998;
            min-width: 300px;
            animation: slideInRight 0.3s ease;
            backdrop-filter: blur(10px);
            border: 1px solid rgba(255,255,255,0.2);
        `;
        
        notification.innerHTML = `
            <div style="display: flex; align-items: center; gap: 15px;">
                <i class="fas ${severityIcons[alert.severity]}" style="font-size: 2rem;"></i>
                <div style="flex: 1;">
                    <h4 style="margin: 0 0 5px;">${alert.message}</h4>
                    <p style="margin: 0; font-size: 0.9rem; opacity: 0.9;">📍 ${alert.location}</p>
                    <p style="margin: 5px 0 0; font-size: 0.8rem; opacity: 0.8;">${new Date(alert.timestamp).toLocaleTimeString()}</p>
                </div>
                <button class="alert-close" style="background: none; border: none; color: white; cursor: pointer; font-size: 1.2rem;">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        // Close button
        notification.querySelector('.alert-close').addEventListener('click', () => {
            notification.remove();
        });
        
        // Auto remove after 10 seconds
        setTimeout(() => {
            if (notification.parentElement) {
                notification.remove();
            }
        }, 10000);
    }
    
    updateAlertsPanel() {
        const panel = document.getElementById('alertsPanel');
        if (!panel) return;
        
        const recentAlerts = this.alerts.slice(0, 10);
        
        panel.innerHTML = recentAlerts.map(alert => `
            <div class="alert-item severity-${alert.severity}" data-id="${alert.id}" style="
                padding: 15px;
                margin-bottom: 10px;
                background: rgba(255,255,255,0.05);
                border-radius: 10px;
                border-left: 4px solid ${this.getSeverityColor(alert.severity)};
                display: flex;
                align-items: center;
                gap: 15px;
            ">
                <i class="fas ${this.getSeverityIcon(alert.severity)}" style="color: ${this.getSeverityColor(alert.severity)}; font-size: 1.2rem;"></i>
                <div style="flex: 1;">
                    <div style="font-weight: 600;">${alert.message}</div>
                    <div style="font-size: 0.8rem; opacity: 0.7;">📍 ${alert.location} • ${new Date(alert.timestamp).toLocaleTimeString()}</div>
                </div>
                ${!alert.acknowledged ? '<span style="background: var(--danger-color); padding: 3px 8px; border-radius: 12px; font-size: 0.7rem;">NEW</span>' : ''}
            </div>
        `).join('');
    }
    
    updateDashboard() {
        // Update sensor displays
        const phEl = document.getElementById('phValue');
        const tempEl = document.getElementById('tempValue');
        const waterEl = document.getElementById('waterLevel');
        const turbEl = document.getElementById('turbidityValue');
        const crowdEl = document.getElementById('crowdValue');
        
        if (phEl) phEl.textContent = this.sensors.ph.toFixed(1);
        if (tempEl) tempEl.textContent = Math.round(this.sensors.temperature) + '°C';
        if (waterEl) waterEl.textContent = Math.round(this.sensors.waterLevel) + '%';
        if (turbEl) turbEl.textContent = this.sensors.turbidity.toFixed(1) + ' NTU';
        if (crowdEl) crowdEl.textContent = Math.round(this.sensors.crowdLevel) + '%';
        
        // Update progress bars
        document.querySelectorAll('.progress-fill').forEach(bar => {
            const parent = bar.closest('[data-value]');
            if (parent) {
                const value = parent.dataset.value;
                bar.style.width = value + '%';
            }
        });
        
        // Update status badges
        this.updateStatusBadges();
    }
    
    updateStatusBadges() {
        const phBadge = document.querySelector('[data-status="ph"]');
        if (phBadge) {
            const isSafe = this.sensors.ph >= this.thresholds.ph.min && 
                          this.sensors.ph <= this.thresholds.ph.max;
            phBadge.textContent = isSafe ? 'Optimal' : 'Warning';
            phBadge.className = `badge ${isSafe ? 'badge-success' : 'badge-warning'}`;
        }
        
        const tempBadge = document.querySelector('[data-status="temp"]');
        if (tempBadge) {
            const isSafe = this.sensors.temperature >= this.thresholds.temperature.min && 
                          this.sensors.temperature <= this.thresholds.temperature.max;
            tempBadge.textContent = isSafe ? 'Perfect' : 'Warning';
            tempBadge.className = `badge ${isSafe ? 'badge-success' : 'badge-warning'}`;
        }
    }
    
    getSeverityColor(severity) {
        const colors = {
            low: 'var(--info-color)',
            medium: 'var(--warning-color)',
            high: 'var(--danger-color)'
        };
        return colors[severity] || 'var(--info-color)';
    }
    
    getSeverityIcon(severity) {
        const icons = {
            low: 'fa-info-circle',
            medium: 'fa-exclamation-triangle',
            high: 'fa-exclamation-circle'
        };
        return icons[severity] || 'fa-info-circle';
    }
    
    updateAverageResponseTime() {
        const resolvedAlerts = this.alerts.filter(a => a.resolved && a.responseTime);
        if (resolvedAlerts.length === 0) return;
        
        const total = resolvedAlerts.reduce((sum, a) => sum + a.responseTime, 0);
        this.stats.averageResponseTime = total / resolvedAlerts.length;
    }
    
    getActiveAlerts() {
        return this.alerts.filter(a => !a.resolved);
    }
    
    getAlertsBySeverity(severity) {
        return this.alerts.filter(a => a.severity === severity);
    }
    
    saveAlerts() {
        localStorage.setItem('aquapoa-alerts', JSON.stringify(this.alerts.slice(0, 100)));
    }
    
    loadAlerts() {
        const saved = localStorage.getItem('aquapoa-alerts');
        if (saved) {
            try {
                this.alerts = JSON.parse(saved);
                this.stats.totalAlerts = this.alerts.length;
                this.stats.activeAlerts = this.alerts.filter(a => !a.resolved).length;
            } catch (e) {
                console.error('Failed to load alerts');
            }
        }
    }
    
    setupEventListeners() {
        // Listen for alert acknowledgments
        document.addEventListener('click', (e) => {
            const alertItem = e.target.closest('[data-id]');
            if (alertItem && e.target.closest('.acknowledge-btn')) {
                const alertId = parseInt(alertItem.dataset.id);
                this.acknowledgeAlert(alertId);
            }
        });
    }
    
    clearAllAlerts() {
        if (confirm('Are you sure you want to clear all alerts?')) {
            this.alerts = [];
            this.stats = {
                totalAlerts: 0,
                activeAlerts: 0,
                resolvedToday: 0,
                averageResponseTime: 0
            };
            this.saveAlerts();
            this.updateAlertsPanel();
            showNotification('All alerts cleared', 'info');
        }
    }
}

// Initialize safety system
document.addEventListener('DOMContentLoaded', () => {
    window.safetySystem = new SafetyDetectionSystem();
});