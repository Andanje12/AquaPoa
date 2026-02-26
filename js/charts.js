// ========================================
// AQUAPOA - CHARTS & VISUALIZATION
// Beautiful charts using Chart.js
// ========================================

class ChartManager {
    constructor() {
        this.charts = {};
        this.colors = {
            primary: getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#4ecdc4',
            secondary: getComputedStyle(document.documentElement).getPropertyValue('--secondary-color').trim() || '#00a8ff',
            accent: getComputedStyle(document.documentElement).getPropertyValue('--accent-color').trim() || '#7fdbff',
            success: '#2ecc71',
            warning: '#f39c12',
            danger: '#e74c3c',
            info: '#3498db'
        };
        
        this.init();
    }
    
    init() {
        this.loadChartJS();
        this.setupThemeListener();
    }
    
    loadChartJS() {
        if (typeof Chart === 'undefined') {
            const script = document.createElement('script');
            script.src = 'https://cdn.jsdelivr.net/npm/chart.js';
            script.onload = () => this.createCharts();
            document.head.appendChild(script);
        } else {
            this.createCharts();
        }
    }
    
    setupThemeListener() {
        window.addEventListener('themeChanged', () => {
            // Update colors
            this.colors.primary = getComputedStyle(document.documentElement).getPropertyValue('--primary-color').trim() || '#4ecdc4';
            this.colors.secondary = getComputedStyle(document.documentElement).getPropertyValue('--secondary-color').trim() || '#00a8ff';
            
            // Update all charts
            Object.values(this.charts).forEach(chart => {
                if (chart) chart.update();
            });
        });
    }
    
    createCharts() {
        this.createPHChart();
        this.createTemperatureChart();
        this.createWaterLevelChart();
        this.createAlertDistributionChart();
        this.createHistoricalChart();
        this.createCrowdChart();
        this.createWeatherChart();
    }
    
    createPHChart() {
        const ctx = document.getElementById('phChart');
        if (!ctx) return;
        
        const data = this.generatePHData();
        
        this.charts.ph = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'pH Level',
                    data: data.values,
                    borderColor: this.colors.primary,
                    backgroundColor: this.hexToRgba(this.colors.primary, 0.1),
                    borderWidth: 3,
                    pointBackgroundColor: this.colors.primary,
                    pointBorderColor: 'white',
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'rgba(255,255,255,0.8)',
                        borderColor: this.colors.primary,
                        borderWidth: 1
                    },
                    annotation: {
                        annotations: {
                            safeMin: {
                                type: 'line',
                                yMin: 6.5,
                                yMax: 6.5,
                                borderColor: this.colors.success,
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    content: 'Safe Min',
                                    enabled: true,
                                    position: 'start'
                                }
                            },
                            safeMax: {
                                type: 'line',
                                yMin: 8.5,
                                yMax: 8.5,
                                borderColor: this.colors.success,
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    content: 'Safe Max',
                                    enabled: true,
                                    position: 'start'
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        min: 0,
                        max: 14,
                        grid: {
                            color: 'rgba(255,255,255,0.1)'
                        },
                        ticks: {
                            color: 'var(--text-color)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'var(--text-color)',
                            maxRotation: 45,
                            minRotation: 45
                        }
                    }
                }
            }
        });
    }
    
    createTemperatureChart() {
        const ctx = document.getElementById('temperatureChart');
        if (!ctx) return;
        
        const data = this.generateTemperatureData();
        
        this.charts.temp = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Temperature (°C)',
                    data: data.values,
                    borderColor: this.colors.warning,
                    backgroundColor: this.hexToRgba(this.colors.warning, 0.1),
                    borderWidth: 3,
                    pointBackgroundColor: this.colors.warning,
                    pointBorderColor: 'white',
                    pointRadius: 4,
                    pointHoverRadius: 6,
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'rgba(255,255,255,0.8)'
                    },
                    annotation: {
                        annotations: {
                            idealMin: {
                                type: 'line',
                                yMin: 24,
                                yMax: 24,
                                borderColor: this.colors.success,
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    content: 'Ideal Min',
                                    enabled: true
                                }
                            },
                            idealMax: {
                                type: 'line',
                                yMin: 30,
                                yMax: 30,
                                borderColor: this.colors.success,
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    content: 'Ideal Max',
                                    enabled: true
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        min: 15,
                        max: 40,
                        grid: {
                            color: 'rgba(255,255,255,0.1)'
                        },
                        ticks: {
                            color: 'var(--text-color)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'var(--text-color)',
                            maxRotation: 45,
                            minRotation: 45
                        }
                    }
                }
            }
        });
    }
    
    createWaterLevelChart() {
        const ctx = document.getElementById('waterLevelChart');
        if (!ctx) return;
        
        const data = this.generateWaterLevelData();
        
        this.charts.water = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Water Level %',
                    data: data.values,
                    backgroundColor: this.colors.primary,
                    borderRadius: 5,
                    barPercentage: 0.7,
                    categoryPercentage: 0.8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'rgba(255,255,255,0.8)'
                    }
                },
                scales: {
                    y: {
                        min: 0,
                        max: 100,
                        grid: {
                            color: 'rgba(255,255,255,0.1)'
                        },
                        ticks: {
                            color: 'var(--text-color)',
                            callback: value => value + '%'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'var(--text-color)'
                        }
                    }
                }
            }
        });
    }
    
    createAlertDistributionChart() {
        const ctx = document.getElementById('alertChart');
        if (!ctx) return;
        
        const data = this.generateAlertData();
        
        this.charts.alerts = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: data.labels,
                datasets: [{
                    data: data.values,
                    backgroundColor: [
                        this.colors.danger,
                        this.colors.warning,
                        this.colors.info,
                        this.colors.secondary,
                        this.colors.accent
                    ],
                    borderWidth: 0,
                    hoverOffset: 10
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            color: 'var(--text-color)',
                            padding: 20,
                            font: {
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0,0,0,0.8)',
                        titleColor: 'white',
                        bodyColor: 'rgba(255,255,255,0.8)',
                        callbacks: {
                            label: (context) => {
                                const label = context.label || '';
                                const value = context.raw || 0;
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = Math.round((value / total) * 100);
                                return `${label}: ${value} (${percentage}%)`;
                            }
                        }
                    }
                },
                cutout: '70%'
            }
        });
    }
    
    createHistoricalChart() {
        const ctx = document.getElementById('historicalChart');
        if (!ctx) return;
        
        const data = this.generateHistoricalData();
        
        this.charts.historical = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: 'pH',
                        data: data.ph,
                        borderColor: this.colors.primary,
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        pointRadius: 3,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Temperature',
                        data: data.temp,
                        borderColor: this.colors.warning,
                        backgroundColor: 'transparent',
                        borderWidth: 2,
                        pointRadius: 3,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: 'var(--text-color)',
                            usePointStyle: true
                        }
                    },
                    tooltip: {
                        mode: 'index',
                        intersect: false,
                        backgroundColor: 'rgba(0,0,0,0.8)'
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        min: 6,
                        max: 9,
                        grid: {
                            color: 'rgba(255,255,255,0.1)'
                        },
                        ticks: {
                            color: 'var(--text-color)'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        min: 20,
                        max: 35,
                        grid: {
                            drawOnChartArea: false
                        },
                        ticks: {
                            color: 'var(--text-color)'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'var(--text-color)'
                        }
                    }
                }
            }
        });
    }
    
    createCrowdChart() {
        const ctx = document.getElementById('crowdChart');
        if (!ctx) return;
        
        const data = this.generateCrowdData();
        
        this.charts.crowd = new Chart(ctx, {
            type: 'line',
            data: {
                labels: data.labels,
                datasets: [{
                    label: 'Pool Occupancy',
                    data: data.values,
                    borderColor: this.colors.secondary,
                    backgroundColor: this.hexToRgba(this.colors.secondary, 0.1),
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    annotation: {
                        annotations: {
                            capacity: {
                                type: 'line',
                                yMin: 80,
                                yMax: 80,
                                borderColor: this.colors.warning,
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    content: 'Warning Level',
                                    enabled: true
                                }
                            },
                            maxCapacity: {
                                type: 'line',
                                yMin: 100,
                                yMax: 100,
                                borderColor: this.colors.danger,
                                borderWidth: 2,
                                borderDash: [5, 5],
                                label: {
                                    content: 'Max Capacity',
                                    enabled: true
                                }
                            }
                        }
                    }
                },
                scales: {
                    y: {
                        min: 0,
                        max: 120,
                        grid: {
                            color: 'rgba(255,255,255,0.1)'
                        },
                        ticks: {
                            color: 'var(--text-color)',
                            callback: value => value + '%'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'var(--text-color)'
                        }
                    }
                }
            }
        });
    }
    
    createWeatherChart() {
        const ctx = document.getElementById('weatherChart');
        if (!ctx) return;
        
        const data = this.generateWeatherData();
        
        this.charts.weather = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: data.labels,
                datasets: [
                    {
                        label: 'Temperature (°C)',
                        data: data.temp,
                        backgroundColor: this.colors.warning,
                        borderRadius: 5,
                        yAxisID: 'y'
                    },
                    {
                        label: 'Humidity (%)',
                        data: data.humidity,
                        backgroundColor: this.colors.primary,
                        borderRadius: 5,
                        yAxisID: 'y1'
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: {
                            color: 'var(--text-color)',
                            usePointStyle: true
                        }
                    }
                },
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        min: 0,
                        max: 40,
                        grid: {
                            color: 'rgba(255,255,255,0.1)'
                        },
                        ticks: {
                            color: 'var(--text-color)',
                            callback: value => value + '°C'
                        }
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        min: 0,
                        max: 100,
                        grid: {
                            drawOnChartArea: false
                        },
                        ticks: {
                            color: 'var(--text-color)',
                            callback: value => value + '%'
                        }
                    },
                    x: {
                        grid: {
                            display: false
                        },
                        ticks: {
                            color: 'var(--text-color)'
                        }
                    }
                }
            }
        });
    }
    
    // Data generators
    generatePHData() {
        const labels = [];
        const values = [];
        const now = new Date();
        
        for (let i = 23; i >= 0; i--) {
            const time = new Date(now - i * 3600000);
            labels.push(time.getHours() + ':00');
            
            // Simulate pH variations
            const base = 7.2;
            const variation = Math.sin(i / 4) * 0.3;
            const random = (Math.random() - 0.5) * 0.2;
            values.push(Number((base + variation + random).toFixed(1)));
        }
        
        return { labels, values };
    }
    
    generateTemperatureData() {
        const labels = [];
        const values = [];
        const now = new Date();
        
        for (let i = 23; i >= 0; i--) {
            const time = new Date(now - i * 3600000);
            labels.push(time.getHours() + ':00');
            
            const hour = time.getHours();
            let base = 26;
            
            if (hour >= 11 && hour <= 16) {
                base = 29;
            } else if (hour >= 22 || hour <= 5) {
                base = 24;
            }
            
            const random = (Math.random() - 0.5) * 1;
            values.push(Number((base + random).toFixed(1)));
        }
        
        return { labels, values };
    }
    
    generateWaterLevelData() {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        const values = [85, 82, 78, 88, 92, 87, 84];
        
        return { labels: days, values };
    }
    
    generateAlertData() {
        return {
            labels: ['Drowning', 'Injury', 'Water Quality', 'Intrusion', 'Minor'],
            values: [12, 8, 15, 5, 10]
        };
    }
    
    generateHistoricalData() {
        const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        const ph = [7.2, 7.4, 7.1, 7.3, 7.5, 7.2];
        const temp = [26, 27, 28, 29, 30, 28];
        
        return { labels: months, ph, temp };
    }
    
    generateCrowdData() {
        const hours = [];
        const values = [];
        
        for (let i = 6; i <= 22; i++) {
            hours.push(i + ':00');
            
            if (i >= 17 && i <= 20) {
                values.push(70 + Math.random() * 20);
            } else if (i >= 12 && i <= 14) {
                values.push(50 + Math.random() * 30);
            } else {
                values.push(20 + Math.random() * 30);
            }
        }
        
        return { labels: hours, values: values.map(v => Math.round(v)) };
    }
    
    generateWeatherData() {
        const hours = [];
        const temp = [];
        const humidity = [];
        
        for (let i = 6; i <= 22; i += 2) {
            hours.push(i + ':00');
            
            if (i >= 12 && i <= 16) {
                temp.push(28 + Math.random() * 4);
                humidity.push(50 + Math.random() * 10);
            } else {
                temp.push(22 + Math.random() * 4);
                humidity.push(65 + Math.random() * 15);
            }
        }
        
        return {
            labels: hours,
            temp: temp.map(v => Math.round(v)),
            humidity: humidity.map(v => Math.round(v))
        };
    }
    
    hexToRgba(hex, alpha = 1) {
        const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
        return result
            ? `rgba(${parseInt(result[1], 16)}, ${parseInt(result[2], 16)}, ${parseInt(result[3], 16)}, ${alpha})`
            : `rgba(78, 205, 196, ${alpha})`;
    }
    
    updateAllCharts() {
        // Update with new data
        if (this.charts.ph) {
            const data = this.generatePHData();
            this.charts.ph.data.labels = data.labels;
            this.charts.ph.data.datasets[0].data = data.values;
            this.charts.ph.update();
        }
        
        if (this.charts.temp) {
            const data = this.generateTemperatureData();
            this.charts.temp.data.labels = data.labels;
            this.charts.temp.data.datasets[0].data = data.values;
            this.charts.temp.update();
        }
        
        if (this.charts.crowd) {
            const data = this.generateCrowdData();
            this.charts.crowd.data.labels = data.labels;
            this.charts.crowd.data.datasets[0].data = data.values;
            this.charts.crowd.update();
        }
    }
    
    startRealTimeUpdates() {
        setInterval(() => {
            this.updateAllCharts();
        }, 60000); // Update every minute
    }
}

// Initialize chart manager
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('canvas')) {
        window.chartManager = new ChartManager();
        window.chartManager.startRealTimeUpdates();
    }

    
}

// Load water quality history from data/water-quality-history.csv
async function loadWaterQualityData() {
    try {
        const response = await fetch('../data/water-quality-history.csv');
        const csvText = await response.text();
        
        const rows = csvText.split('\n');
        const headers = rows[0].split(',');
        
        const qualityData = [];
        for (let i = 1; i < rows.length; i++) {
            if (rows[i].trim() === '') continue;
            
            const values = rows[i].split(',');
            const entry = {};
            
            headers.forEach((header, index) => {
                entry[header.trim()] = values[index]?.trim();
            });
            
            qualityData.push(entry);
        }
        
        // Create charts
        createHistogram(qualityData);
        createLineChart(qualityData);
        createHeatmap(qualityData);
        
        return qualityData;
    } catch (error) {
        console.error('Error loading water quality data:', error);
        return [];
    }
}

// Load safety thresholds from data/safety-thresholds.csv
async function loadSafetyThresholds() {
    try {
        const response = await fetch('../data/safety-thresholds.csv');
        const csvText = await response.text();
        
        const rows = csvText.split('\n');
        const headers = rows[0].split(',');
        
        const thresholds = {};
        for (let i = 1; i < rows.length; i++) {
            if (rows[i].trim() === '') continue;
            
            const values = rows[i].split(',');
            const parameter = values[0]?.trim();
            
            thresholds[parameter] = {
                unit: values[1]?.trim(),
                idealMin: parseFloat(values[2]),
                idealMax: parseFloat(values[3]),
                alertMin: parseFloat(values[4]),
                alertMax: parseFloat(values[5]),
                emergencyMin: parseFloat(values[6]),
                emergencyMax: parseFloat(values[7])
            };
        }
        
        return thresholds;
    } catch (error) {
        console.error('Error loading safety thresholds:', error);
        return {};
    }
}

);

