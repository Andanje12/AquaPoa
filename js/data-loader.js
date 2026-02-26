// ========================================
// AQUAPOA - DATA LOADER
// Load and process CSV datasets
// ========================================

class DataLoader {
    constructor() {
        this.data = {
            ph: [],
            temperature: [],
            waterLevel: [],
            turbidity: [],
            drowning: [],
            injury: [],
            cramp: [],
            intrusion: [],
            overcrowding: [],
            nightMotion: [],
            weather: [],
            users: [],
            system: []
        };
        
        this.stats = {};
        this.init();
    }
    
    async init() {
        await this.loadAllData();
        this.processData();
        this.setupAutoRefresh();
    }
    
    async loadAllData() {
        try {
            await Promise.all([
                this.loadCSV('data/ph-data.csv', 'ph'),
                this.loadCSV('data/temperature-data.csv', 'temperature'),
                this.loadCSV('data/water-level-data.csv', 'waterLevel'),
                this.loadCSV('data/turbidity-data.csv', 'turbidity'),
                this.loadCSV('data/drowning-detection.csv', 'drowning'),
                this.loadCSV('data/injury-detection.csv', 'injury'),
                this.loadCSV('data/muscle-cramp.csv', 'cramp'),
                this.loadCSV('data/intrusion-detection.csv', 'intrusion'),
                this.loadCSV('data/overcrowding.csv', 'overcrowding'),
                this.loadCSV('data/night-motion.csv', 'nightMotion'),
                this.loadCSV('data/weather-data.csv', 'weather')
            ]);
            
            console.log('✅ All data loaded successfully');
        } catch (error) {
            console.error('❌ Error loading data:', error);
            this.generateMockData();
        }
    }
    
    async loadCSV(filename, key) {
        try {
            const response = await fetch(filename);
            if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
            
            const csvText = await response.text();
            this.data[key] = this.parseCSV(csvText);
            
            console.log(`✅ Loaded ${key} data: ${this.data[key].length} records`);
        } catch (error) {
            console.warn(`⚠️ Could not load ${filename}, using mock data`);
            this.data[key] = this.generateMockDataset(key);
        }
    }
    
    parseCSV(csvText) {
        const lines = csvText.split('\n').filter(line => line.trim());
        if (lines.length === 0) return [];
        
        const headers = lines[0].split(',').map(h => h.trim());
        const data = [];
        
        for (let i = 1; i < lines.length; i++) {
            const values = lines[i].split(',').map(v => v.trim());
            if (values.length !== headers.length) continue;
            
            const entry = {};
            headers.forEach((header, index) => {
                let value = values[index];
                
                // Try to convert to number
                if (!isNaN(value) && value !== '') {
                    entry[header] = parseFloat(value);
                } else {
                    entry[header] = value;
                }
            });
            
            data.push(entry);
        }
        
        return data;
    }
    
    generateMockDataset(key) {
        const mockData = [];
        const now = new Date();
        
        for (let i = 0; i < 100; i++) {
            const timestamp = new Date(now - i * 3600000).toISOString();
            
            switch(key) {
                case 'ph':
                    mockData.push({
                        timestamp,
                        pH_value: (7 + Math.random() * 1.5).toFixed(1),
                        temperature: (25 + Math.random() * 5).toFixed(1),
                        status: Math.random() > 0.9 ? 'warning' : 'normal',
                        location: 'Main Pool'
                    });
                    break;
                    
                case 'temperature':
                    mockData.push({
                        timestamp,
                        temp_celsius: (25 + Math.random() * 5).toFixed(1),
                        status: Math.random() > 0.9 ? 'warning' : 'normal',
                        pool_section: Math.random() > 0.5 ? 'shallow' : 'deep'
                    });
                    break;
                    
                case 'waterLevel':
                    mockData.push({
                        timestamp,
                        level_percent: Math.floor(60 + Math.random() * 30),
                        status: Math.random() > 0.9 ? 'warning' : 'normal',
                        alarm_triggered: Math.random() > 0.95 ? 'true' : 'false'
                    });
                    break;
                    
                case 'turbidity':
                    mockData.push({
                        timestamp,
                        turbidity_ntu: (1 + Math.random() * 4).toFixed(1),
                        clarity_status: Math.random() > 0.8 ? 'cloudy' : 'clear',
                        filter_status: 'normal'
                    });
                    break;
                    
                case 'drowning':
                    mockData.push({
                        timestamp,
                        detection_status: Math.random() > 0.95 ? 'true' : 'false',
                        confidence: Math.floor(Math.random() * 100),
                        zone: ['Zone A', 'Zone B', 'Zone C'][Math.floor(Math.random() * 3)],
                        alert_sent: Math.random() > 0.9 ? 'true' : 'false',
                        response_time: Math.floor(Math.random() * 30)
                    });
                    break;
                    
                default:
                    mockData.push({
                        timestamp,
                        value: Math.random(),
                        status: 'normal'
                    });
            }
        }
        
        return mockData;
    }
    
    generateMockData() {
        Object.keys(this.data).forEach(key => {
            if (this.data[key].length === 0) {
                this.data[key] = this.generateMockDataset(key);
            }
        });
    }
    
    processData() {
        // Calculate statistics
        this.stats = {
            averagePH: this.calculateAverage('ph', 'pH_value'),
            averageTemp: this.calculateAverage('temperature', 'temp_celsius'),
            averageLevel: this.calculateAverage('waterLevel', 'level_percent'),
            averageTurbidity: this.calculateAverage('turbidity', 'turbidity_ntu'),
            totalAlerts: this.countAlerts(),
            drowningIncidents: this.data.drowning.filter(d => d.detection_status === 'true').length,
            injuries: this.data.injury.length,
            intrusions: this.data.intrusion.length,
            overcrowdingEvents: this.data.overcrowding.length
        };
        
        // Dispatch event
        window.dispatchEvent(new CustomEvent('dataLoaded', { 
            detail: this.stats 
        }));
    }
    
    calculateAverage(dataset, field) {
        const data = this.data[dataset];
        if (!data || data.length === 0) return 0;
        
        const validData = data.filter(item => item[field] !== undefined && !isNaN(item[field]));
        if (validData.length === 0) return 0;
        
        const sum = validData.reduce((acc, item) => acc + parseFloat(item[field]), 0);
        return (sum / validData.length).toFixed(1);
    }
    
    countAlerts() {
        let count = 0;
        ['drowning', 'injury', 'cramp', 'intrusion', 'overcrowding'].forEach(key => {
            count += this.data[key].filter(d => 
                d.detection_status === 'true' || 
                d.severity === 'high' || 
                d.alert_sent === 'true'
            ).length;
        });
        return count;
    }
    
    getLatestReading(dataset) {
        const data = this.data[dataset];
        if (!data || data.length === 0) return null;
        
        return data.sort((a, b) => 
            new Date(b.timestamp) - new Date(a.timestamp)
        )[0];
    }
    
    getReadingsByDateRange(dataset, hours = 24) {
        const data = this.data[dataset];
        if (!data) return [];
        
        const cutoff = new Date(Date.now() - hours * 3600000);
        
        return data.filter(item => 
            item.timestamp && new Date(item.timestamp) >= cutoff
        ).sort((a, b) => 
            new Date(a.timestamp) - new Date(b.timestamp)
        );
    }
    
    getAggregatedStats(dataset, field, interval = 'hour') {
        const data = this.data[dataset];
        if (!data || data.length === 0) return [];
        
        const grouped = {};
        
        data.forEach(item => {
            if (!item.timestamp || item[field] === undefined) return;
            
            const date = new Date(item.timestamp);
            let key;
            
            switch(interval) {
                case 'hour':
                    key = `${date.getHours()}:00`;
                    break;
                case 'day':
                    key = date.toLocaleDateString();
                    break;
                case 'month':
                    key = date.toLocaleString('default', { month: 'short' });
                    break;
                default:
                    key = date.getHours() + ':00';
            }
            
            if (!grouped[key]) {
                grouped[key] = { sum: 0, count: 0 };
            }
            
            grouped[key].sum += parseFloat(item[field]);
            grouped[key].count++;
        });
        
        return Object.entries(grouped).map(([key, value]) => ({
            label: key,
            value: value.sum / value.count
        }));
    }
    
    getAlertTrends(days = 7) {
        const trends = {};
        const now = new Date();
        
        ['drowning', 'injury', 'intrusion'].forEach(type => {
            trends[type] = [];
            
            for (let i = 0; i < days; i++) {
                const date = new Date(now);
                date.setDate(date.getDate() - i);
                
                const count = this.data[type].filter(item => {
                    const itemDate = new Date(item.timestamp);
                    return itemDate.toDateString() === date.toDateString();
                }).length;
                
                trends[type].unshift(count);
            }
        });
        
        return trends;
    }
    
    exportToJSON() {
        const exportData = {
            generated: new Date().toISOString(),
            stats: this.stats,
            data: this.data
        };
        
        const blob = new Blob([JSON.stringify(exportData, null, 2)], { 
            type: 'application/json' 
        });
        
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `aquapoa-data-${Date.now()}.json`;
        a.click();
        
        URL.revokeObjectURL(url);
        showNotification('📊 Data exported successfully', 'success');
    }
    
    setupAutoRefresh() {
        // Refresh data every 5 minutes
        setInterval(() => {
            this.loadAllData();
        }, 300000);
    }
    
    searchData(query) {
        query = query.toLowerCase();
        const results = {};
        
        Object.entries(this.data).forEach(([key, records]) => {
            const matches = records.filter(record => {
                return Object.values(record).some(value => 
                    String(value).toLowerCase().includes(query)
                );
            });
            
            if (matches.length > 0) {
                results[key] = matches;
            }
        });
        
        return results;
    }
    
    getSummary() {
        return {
            totalRecords: Object.values(this.data).reduce((sum, arr) => sum + arr.length, 0),
            datasets: Object.keys(this.data).length,
            lastUpdate: new Date().toISOString(),
            stats: this.stats
        };
    }
}

// Initialize data loader
document.addEventListener('DOMContentLoaded', () => {
    window.dataLoader = new DataLoader();
});