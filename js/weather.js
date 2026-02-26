// ========================================
// AQUAPOA - WEATHER INTEGRATION
// Real-time weather data and forecasts
// ========================================

class WeatherService {
    constructor() {
        this.location = 'Nairobi, Kenya';
        this.coords = { lat: -1.2864, lon: 36.8172 };
        this.data = null;
        this.forecast = [];
        this.updateInterval = 600000; // 10 minutes
        this.apiKey = 'demo'; // In production, use real API key
        this.useMockData = true; // Set to false when using real API
        
        this.init();
    }
    
    async init() {
        await this.fetchWeather();
        this.startAutoUpdate();
        this.setupEventListeners();
    }
    
    async fetchWeather() {
        if (this.useMockData) {
            this.data = this.generateMockWeather();
            this.forecast = this.generateMockForecast();
        } else {
            try {
                await this.fetchRealWeather();
            } catch (error) {
                console.error('Weather API error:', error);
                this.data = this.generateMockWeather();
                this.forecast = this.generateMockForecast();
            }
        }
        
        this.updateDisplay();
        this.dispatchWeatherUpdate();
    }
    
    async fetchRealWeather() {
        // Example using OpenWeatherMap API
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?lat=${this.coords.lat}&lon=${this.coords.lon}&appid=${this.apiKey}&units=metric`
        );
        
        if (!response.ok) throw new Error('Weather fetch failed');
        
        const current = await response.json();
        
        const forecastResponse = await fetch(
            `https://api.openweathermap.org/data/2.5/forecast?lat=${this.coords.lat}&lon=${this.coords.lon}&appid=${this.apiKey}&units=metric`
        );
        
        const forecast = await forecastResponse.json();
        
        this.data = this.parseCurrentWeather(current);
        this.forecast = this.parseForecast(forecast);
    }
    
    generateMockWeather() {
        const hour = new Date().getHours();
        const baseTemp = 26;
        
        // Simulate realistic variations
        const tempVariation = Math.sin((hour - 6) * Math.PI / 12) * 3;
        const temp = baseTemp + tempVariation;
        
        const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Clear'];
        const condition = conditions[Math.floor(Math.random() * conditions.length)];
        
        return {
            temperature: Math.round(temp),
            feelsLike: Math.round(temp + (Math.random() - 0.5) * 2),
            humidity: Math.floor(50 + Math.random() * 30),
            pressure: Math.floor(1000 + Math.random() * 20),
            windSpeed: Math.floor(5 + Math.random() * 15),
            windDirection: ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'][Math.floor(Math.random() * 8)],
            uvIndex: Math.floor(Math.random() * 8 + 2),
            condition: condition,
            visibility: Math.floor(8 + Math.random() * 7),
            cloudCover: Math.floor(Math.random() * 100),
            precipitation: Math.random() * 5,
            lightningRisk: Math.random() > 0.8,
            lastUpdate: new Date().toISOString(),
            sunrise: '06:30',
            sunset: '18:45'
        };
    }
    
    generateMockForecast() {
        const forecast = [];
        const now = new Date();
        
        for (let i = 0; i < 5; i++) {
            const date = new Date(now);
            date.setDate(date.getDate() + i);
            
            const conditions = ['Sunny', 'Partly Cloudy', 'Cloudy', 'Light Rain', 'Clear'];
            
            forecast.push({
                date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
                tempMin: Math.floor(22 + Math.random() * 4),
                tempMax: Math.floor(26 + Math.random() * 6),
                condition: conditions[Math.floor(Math.random() * conditions.length)],
                precipitation: Math.floor(Math.random() * 40),
                humidity: Math.floor(50 + Math.random() * 30),
                windSpeed: Math.floor(5 + Math.random() * 15)
            });
        }
        
        return forecast;
    }
    
    parseCurrentWeather(data) {
        return {
            temperature: Math.round(data.main.temp),
            feelsLike: Math.round(data.main.feels_like),
            humidity: data.main.humidity,
            pressure: data.main.pressure,
            windSpeed: Math.round(data.wind.speed * 3.6), // Convert m/s to km/h
            windDirection: this.degToCompass(data.wind.deg),
            condition: data.weather[0].main,
            description: data.weather[0].description,
            icon: data.weather[0].icon,
            visibility: data.visibility / 1000, // Convert to km
            cloudCover: data.clouds.all,
            sunrise: new Date(data.sys.sunrise * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            sunset: new Date(data.sys.sunset * 1000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
            lastUpdate: new Date().toISOString()
        };
    }
    
    parseForecast(data) {
        const daily = {};
        
        data.list.forEach(item => {
            const date = new Date(item.dt * 1000).toLocaleDateString();
            
            if (!daily[date]) {
                daily[date] = {
                    temps: [],
                    conditions: [],
                    humidities: [],
                    winds: []
                };
            }
            
            daily[date].temps.push(item.main.temp);
            daily[date].conditions.push(item.weather[0].main);
            daily[date].humidities.push(item.main.humidity);
            daily[date].winds.push(item.wind.speed);
        });
        
        return Object.entries(daily).slice(0, 5).map(([date, values]) => ({
            date: new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
            tempMin: Math.round(Math.min(...values.temps)),
            tempMax: Math.round(Math.max(...values.temps)),
            condition: this.getMostFrequent(values.conditions),
            humidity: Math.round(values.humidities.reduce((a, b) => a + b, 0) / values.humidities.length),
            windSpeed: Math.round(values.winds.reduce((a, b) => a + b, 0) / values.winds.length * 3.6)
        }));
    }
    
    degToCompass(deg) {
        const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
        const index = Math.round(deg / 22.5) % 16;
        return directions[index];
    }
    
    getMostFrequent(arr) {
        return arr.sort((a, b) =>
            arr.filter(v => v === a).length - arr.filter(v => v === b).length
        ).pop();
    }
    
    calculateSwimmingSafety() {
        if (!this.data) return { score: 5, reasons: ['No weather data'] };
        
        let score = 10;
        const reasons = [];
        
        // Temperature check
        if (this.data.temperature < 20) {
            score -= 3;
            reasons.push('❄️ Too cold for swimming');
        } else if (this.data.temperature > 35) {
            score -= 3;
            reasons.push('🔥 Too hot for swimming');
        }
        
        // Wind check
        if (this.data.windSpeed > 30) {
            score -= 2;
            reasons.push('💨 Strong winds');
        } else if (this.data.windSpeed > 20) {
            score -= 1;
            reasons.push('💨 Moderate winds');
        }
        
        // Rain check
        if (this.data.precipitation > 5) {
            score -= 2;
            reasons.push('🌧️ Heavy rain');
        } else if (this.data.precipitation > 2) {
            score -= 1;
            reasons.push('🌧️ Light rain');
        }
        
        // Lightning risk
        if (this.data.lightningRisk) {
            score -= 5;
            reasons.push('⚡ Lightning risk - DO NOT SWIM');
        }
        
        // UV check
        if (this.data.uvIndex > 8) {
            score -= 2;
            reasons.push('☀️ Extreme UV - use strong protection');
        } else if (this.data.uvIndex > 5) {
            score -= 1;
            reasons.push('⚠️ High UV - use sunscreen');
        }
        
        // Cloud cover
        if (this.data.condition === 'Thunderstorm') {
            score -= 4;
            reasons.push('⛈️ Thunderstorm - unsafe');
        }
        
        return {
            score: Math.max(score, 0),
            reasons,
            recommendation: score >= 8 ? 'Excellent' :
                           score >= 6 ? 'Good' :
                           score >= 4 ? 'Caution' :
                           'Avoid swimming'
        };
    }
    
    getUVAdvice() {
        if (!this.data) return '';
        
        const uv = this.data.uvIndex;
        
        if (uv <= 2) {
            return '✅ Low UV - Safe for swimming';
        } else if (uv <= 5) {
            return '⚠️ Moderate UV - Use sunscreen SPF 30+';
        } else if (uv <= 7) {
            return '⚠️ High UV - Limit exposure, wear protective clothing';
        } else if (uv <= 10) {
            return '🚨 Very High UV - Avoid peak hours, use SPF 50+';
        } else {
            return '⛔ Extreme UV - Stay indoors';
        }
    }
    
    getBestSwimmingHours() {
        if (!this.data) return '6 AM - 6 PM';
        
        const sunrise = parseInt(this.data.sunrise.split(':')[0]);
        const sunset = parseInt(this.data.sunset.split(':')[0]);
        
        const bestStart = sunrise + 2;
        const bestEnd = sunset - 2;
        
        return `${bestStart}:00 - ${bestEnd}:00`;
    }
    
    updateDisplay() {
        if (!this.data) return;
        
        // Update current weather
        const elements = {
            weatherTemp: this.data.temperature + '°C',
            weatherFeelsLike: this.data.feelsLike + '°C',
            weatherHumidity: this.data.humidity + '%',
            weatherPressure: this.data.pressure + ' hPa',
            weatherWind: this.data.windSpeed + ' km/h',
            weatherWindDir: this.data.windDirection,
            weatherUV: this.data.uvIndex + ' (' + this.getUVCategory() + ')',
            weatherCondition: this.data.condition,
            weatherVisibility: this.data.visibility + ' km',
            weatherClouds: this.data.cloudCover + '%',
            weatherSunrise: this.data.sunrise,
            weatherSunset: this.data.sunset
        };
        
        Object.entries(elements).forEach(([id, value]) => {
            const el = document.getElementById(id);
            if (el) el.textContent = value;
        });
        
        // Update swimming safety
        const safety = this.calculateSwimmingSafety();
        const safetyEl = document.getElementById('swimmingSafety');
        if (safetyEl) {
            safetyEl.innerHTML = `
                <div class="safety-score" style="color: ${this.getSafetyColor(safety.score)};">
                    ${safety.score}/10 - ${safety.recommendation}
                </div>
                <div class="safety-reasons">
                    ${safety.reasons.map(r => `<div>${r}</div>`).join('')}
                </div>
            `;
        }
        
        // Update UV advice
        const uvAdviceEl = document.getElementById('uvAdvice');
        if (uvAdviceEl) {
            uvAdviceEl.textContent = this.getUVAdvice();
        }
        
        // Update best hours
        const bestHoursEl = document.getElementById('bestSwimHours');
        if (bestHoursEl) {
            bestHoursEl.textContent = this.getBestSwimmingHours();
        }
        
        // Update forecast
        this.updateForecastDisplay();
        
        // Update weather icon
        this.updateWeatherIcon();
    }
    
    updateForecastDisplay() {
        const container = document.getElementById('weatherForecast');
        if (!container || !this.forecast) return;
        
        container.innerHTML = this.forecast.map(day => `
            <div class="forecast-day glass-card" style="padding: 15px; text-align: center;">
                <div style="font-weight: 600; margin-bottom: 10px;">${day.date}</div>
                <i class="fas ${this.getWeatherIcon(day.condition)}" style="font-size: 2rem; color: var(--primary-color); margin: 10px 0;"></i>
                <div style="display: flex; justify-content: center; gap: 10px; margin: 10px 0;">
                    <span style="color: var(--danger-color);">${day.tempMin}°</span>
                    <span>→</span>
                    <span style="color: var(--warning-color);">${day.tempMax}°</span>
                </div>
                <div style="font-size: 0.9rem; opacity: 0.8;">
                    <div>💧 ${day.humidity}%</div>
                    <div>💨 ${day.windSpeed} km/h</div>
                    <div>🌧️ ${day.precipitation}%</div>
                </div>
            </div>
        `).join('');
    }
    
    updateWeatherIcon() {
        const iconEl = document.querySelector('.weather-icon i');
        if (!iconEl || !this.data) return;
        
        const condition = this.data.condition.toLowerCase();
        
        if (condition.includes('sun') || condition.includes('clear')) {
            iconEl.className = 'fas fa-sun';
        } else if (condition.includes('cloud')) {
            iconEl.className = 'fas fa-cloud';
        } else if (condition.includes('rain')) {
            iconEl.className = 'fas fa-cloud-rain';
        } else if (condition.includes('thunder')) {
            iconEl.className = 'fas fa-cloud-bolt';
        } else if (condition.includes('snow')) {
            iconEl.className = 'fas fa-snowflake';
        } else if (condition.includes('wind')) {
            iconEl.className = 'fas fa-wind';
        } else {
            iconEl.className = 'fas fa-cloud-sun';
        }
    }
    
    getWeatherIcon(condition) {
        const cond = condition.toLowerCase();
        if (cond.includes('sun') || cond.includes('clear')) return 'fa-sun';
        if (cond.includes('cloud')) return 'fa-cloud';
        if (cond.includes('rain')) return 'fa-cloud-rain';
        if (cond.includes('thunder')) return 'fa-cloud-bolt';
        if (cond.includes('snow')) return 'fa-snowflake';
        if (cond.includes('wind')) return 'fa-wind';
        return 'fa-cloud-sun';
    }
    
    getUVCategory() {
        const uv = this.data.uvIndex;
        if (uv <= 2) return 'Low';
        if (uv <= 5) return 'Moderate';
        if (uv <= 7) return 'High';
        if (uv <= 10) return 'Very High';
        return 'Extreme';
    }
    
    getSafetyColor(score) {
        if (score >= 8) return 'var(--success-color)';
        if (score >= 6) return 'var(--warning-color)';
        if (score >= 4) return '#f39c12';
        return 'var(--danger-color)';
    }
    
    dispatchWeatherUpdate() {
        window.dispatchEvent(new CustomEvent('weatherUpdated', {
            detail: {
                weather: this.data,
                forecast: this.forecast,
                safety: this.calculateSwimmingSafety()
            }
        }));
    }
    
    startAutoUpdate() {
        setInterval(() => {
            this.fetchWeather();
        }, this.updateInterval);
    }
    
    setupEventListeners() {
        // Refresh button
        const refreshBtn = document.getElementById('refreshWeather');
        if (refreshBtn) {
            refreshBtn.addEventListener('click', () => {
                this.fetchWeather();
                showNotification('Weather updated', 'success');
            });
        }
    }
    
    searchLocation(query) {
        // In production, use geocoding API
        console.log('Searching for:', query);
        // Return mock locations
        return [
            { name: 'Nairobi, Kenya', lat: -1.2864, lon: 36.8172 },
            { name: 'Mombasa, Kenya', lat: -4.0435, lon: 39.6682 },
            { name: 'Kisumu, Kenya', lat: -0.1022, lon: 34.7617 }
        ];
    }
    
    setLocation(lat, lon, name) {
        this.coords = { lat, lon };
        this.location = name;
        this.fetchWeather();
        showNotification(`Location set to ${name}`, 'success');
    }
}

// Initialize weather service
document.addEventListener('DOMContentLoaded', () => {
    if (document.querySelector('.weather-widget')) {
        window.weatherService = new WeatherService();
    }
}
// Load 7-day weather forecast from data/weather-7day.csv
async function loadWeatherForecast() {
    try {
        const response = await fetch('../data/weather-7day.csv');
        const csvText = await response.text();
        
        // Parse CSV
        const rows = csvText.split('\n');
        const headers = rows[0].split(',');
        
        const weatherData = [];
        for (let i = 1; i < rows.length; i++) {
            if (rows[i].trim() === '') continue;
            
            const values = rows[i].split(',');
            const entry = {};
            
            headers.forEach((header, index) => {
                entry[header.trim()] = values[index]?.trim();
            });
            
            weatherData.push(entry);
        }
        
        return weatherData;
    } catch (error) {
        console.error('Error loading weather data:', error);
        return [];
    }
}
);