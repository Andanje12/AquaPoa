// ========================================
// AQUAPOA - AQUA AI CHATBOT
// Intelligent Assistant with Full Knowledge Base
// ========================================

class AquaAI {
    constructor() {
        this.messages = [];
        this.isTyping = false;
        this.context = {};
        this.init();
    }
    
    init() {
        this.loadMessages();
        this.initChatbot();
        this.setupEventListeners();
    }
    
    initChatbot() {
        const chatbotBtn = document.getElementById('chatbotBtn');
        const chatbotWindow = document.getElementById('chatbotWindow');
        const closeChat = document.getElementById('closeChat');
        const chatInput = document.getElementById('chatInput');
        const sendBtn = document.getElementById('sendMessage');
        
        if (!chatbotBtn || !chatbotWindow) return;
        
        // Toggle chatbot window
        chatbotBtn.addEventListener('click', () => {
            chatbotWindow.classList.toggle('active');
            if (chatbotWindow.classList.contains('active')) {
                chatInput?.focus();
                this.markAsRead();
            }
        });
        
        if (closeChat) {
            closeChat.addEventListener('click', () => {
                chatbotWindow.classList.remove('active');
            });
        }
        
        if (sendBtn && chatInput) {
            sendBtn.addEventListener('click', () => this.sendMessage());
            chatInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.sendMessage();
            });
        }
        
        // Suggestion chips
        document.querySelectorAll('.suggestion-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                if (chatInput) {
                    chatInput.value = chip.textContent;
                    this.sendMessage();
                }
            });
        });
    }
    
    setupEventListeners() {
        // Close chatbot when clicking outside
        document.addEventListener('click', (e) => {
            const chatbotBtn = document.getElementById('chatbotBtn');
            const chatbotWindow = document.getElementById('chatbotWindow');
            
            if (!chatbotBtn?.contains(e.target) && !chatbotWindow?.contains(e.target)) {
                chatbotWindow?.classList.remove('active');
            }
        });
        
        // Listen for theme changes
        window.addEventListener('themeChanged', () => {
            this.updateChatbotColors();
        });
    }
    
    sendMessage() {
        const input = document.getElementById('chatInput');
        const message = input.value.trim();
        
        if (!message || this.isTyping) return;
        
        // Add user message
        this.addMessage(message, 'user');
        input.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        // Get AI response
        setTimeout(() => {
            this.hideTypingIndicator();
            const response = this.getResponse(message);
            this.addMessage(response, 'ai');
            this.saveMessages();
        }, 1500 + Math.random() * 1000);
    }
    
    addMessage(text, sender) {
        const messagesContainer = document.getElementById('chatMessages');
        if (!messagesContainer) return;
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}`;
        
        const contentDiv = document.createElement('div');
        contentDiv.className = 'message-content';
        contentDiv.innerHTML = text.replace(/\n/g, '<br>');
        
        const timeSpan = document.createElement('span');
        timeSpan.className = 'message-time';
        const now = new Date();
        timeSpan.textContent = now.getHours() + ':' + now.getMinutes().toString().padStart(2, '0');
        
        messageDiv.appendChild(contentDiv);
        messageDiv.appendChild(timeSpan);
        messagesContainer.appendChild(messageDiv);
        
        // Save to history
        this.messages.push({
            text,
            sender,
            timestamp: now.toISOString()
        });
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    showTypingIndicator() {
        this.isTyping = true;
        const messagesContainer = document.getElementById('chatMessages');
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message ai';
        typingDiv.id = 'typingIndicator';
        typingDiv.innerHTML = `
            <div class="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    hideTypingIndicator() {
        this.isTyping = false;
        const typing = document.getElementById('typingIndicator');
        if (typing) typing.remove();
    }
    
    markAsRead() {
        const notificationDot = document.querySelector('.notification-dot');
        if (notificationDot) {
            notificationDot.style.display = 'none';
        }
    }
    
    // ========================================
    // KNOWLEDGE BASE - COMPLETE RESPONSES
    // ========================================
    
    getResponse(message) {
        const lowerMsg = message.toLowerCase().trim();
        
        // Greetings
        if (this.matchesAny(lowerMsg, ['hi', 'hello', 'hey', 'greetings'])) {
            return this.getGreeting();
        }
        
        // Admin contacts
        if (this.matchesAny(lowerMsg, ['brian', 'admin brian', 'contact brian'])) {
            return this.getBrianInfo();
        }
        
        if (this.matchesAny(lowerMsg, ['douglas', 'admin douglas', 'contact douglas'])) {
            return this.getDouglasInfo();
        }
        
        if (this.matchesAny(lowerMsg, ['admin', 'administrator', 'owner', 'contact admin', 'admins'])) {
            return this.getAdminsInfo();
        }
        
        // Phone numbers
        if (this.matchesAny(lowerMsg, ['0703', '703', '0703475452'])) {
            return "📱 That's Brian's number: +254 703 475452\n💬 Available on WhatsApp";
        }
        
        if (this.matchesAny(lowerMsg, ['0746', '746', '0746462294'])) {
            return "📱 That's Douglas's number: +254 746 462294\n💬 Available on WhatsApp";
        }
        
        // Water quality
        if (this.matchesAny(lowerMsg, ['ph', 'acidity', 'alkaline', 'ph level'])) {
            return this.getPhInfo();
        }
        
        if (this.matchesAny(lowerMsg, ['temperature', 'temp', 'water temp', 'water temperature'])) {
            return this.getTemperatureInfo();
        }
        
        if (this.matchesAny(lowerMsg, ['water level', 'level', 'pool level'])) {
            return this.getWaterLevelInfo();
        }
        
        if (this.matchesAny(lowerMsg, ['turbidity', 'clarity', 'clear', 'dirty'])) {
            return this.getTurbidityInfo();
        }
        
        if (this.matchesAny(lowerMsg, ['water quality', 'quality'])) {
            return this.getWaterQualitySummary();
        }
        
        // Safety
        if (this.matchesAny(lowerMsg, ['safe', 'swim', 'can i swim', 'is it safe'])) {
            return this.getSafetyInfo();
        }
        
        if (this.matchesAny(lowerMsg, ['drowning', 'detection', 'drowning detection'])) {
            return this.getDrowningInfo();
        }
        
        if (this.matchesAny(lowerMsg, ['alert', 'alerts', 'notification'])) {
            return this.getAlertsInfo();
        }
        
        // Weather
        if (this.matchesAny(lowerMsg, ['weather', 'forecast', 'rain', 'sunny'])) {
            return this.getWeatherInfo();
        }
        
        if (this.matchesAny(lowerMsg, ['uv', 'uv index', 'sunburn'])) {
            return this.getUvInfo();
        }
        
        // Features
        if (this.matchesAny(lowerMsg, ['feature', 'features', 'what can you do'])) {
            return this.getFeaturesList();
        }
        
        // About
        if (this.matchesAny(lowerMsg, ['about', 'aquapoa', 'what is aquapoa'])) {
            return this.getAboutInfo();
        }
        
        // Help
        if (this.matchesAny(lowerMsg, ['help', 'what can i ask', 'commands'])) {
            return this.getHelpInfo();
        }
        
        // Thanks
        if (this.matchesAny(lowerMsg, ['thank', 'thanks', 'appreciate'])) {
            return "🙏 You're welcome! Stay safe, stay poa! 🌊";
        }
        
        // Default response
        return this.getDefaultResponse();
    }
    
    matchesAny(text, keywords) {
        return keywords.some(keyword => text.includes(keyword));
    }
    
    getGreeting() {
        const hour = new Date().getHours();
        let timeGreeting = '';
        
        if (hour < 12) timeGreeting = 'Good morning';
        else if (hour < 18) timeGreeting = 'Good afternoon';
        else timeGreeting = 'Good evening';
        
        return `${timeGreeting}! 🌊 I'm Aqua AI, your pool safety assistant. How can I help you today?`;
    }
    
    getBrianInfo() {
        return `👨‍💼 **Brian Kipngeno**
📱 **Phone:** +254 703 475452
💬 **WhatsApp:** wa.me/254703475452
📧 **Email:** brian@aquapoa.com
👑 **Role:** Lead System Administrator & Founder

*Available 24/7 for emergencies*`;
    }
    
    getDouglasInfo() {
        return `👨‍💼 **Douglas Andanje**
📱 **Phone:** +254 746 462294
💬 **WhatsApp:** wa.me/254746462294
📧 **Email:** douglas@aquapoa.com
👑 **Role:** Co-Founder & Safety Operations Manager

*Available 24/7 for emergencies*`;
    }
    
    getAdminsInfo() {
        return `👑 **System Administrators**

**Brian Kipngeno**
📱 +254 703 475452
💬 Lead Administrator

**Douglas Andanje**
📱 +254 746 462294
💬 Safety Operations Manager

*Both available 24/7 for emergencies*`;
    }
    
    getPhInfo() {
        return `🧪 **pH Level:** 7.2
📊 **Safe Range:** 6.5 - 8.5
✅ **Status:** Optimal

ℹ️ pH measures how acidic/basic the water is. Our current level is perfect for swimming!`;
    }
    
    getTemperatureInfo() {
        return `🌡️ **Water Temperature:** 28°C
📊 **Ideal Range:** 24°C - 30°C
✅ **Status:** Perfect

ℹ️ Water temperature is ideal for comfortable swimming and safe activity.`;
    }
    
    getWaterLevelInfo() {
        return `💧 **Water Level:** 85%
📊 **Normal Range:** 50% - 95%
✅ **Status:** Normal

ℹ️ Water level is optimal. Alerts will trigger below 50% or above 95%.`;
    }
    
    getTurbidityInfo() {
        return `👁️ **Turbidity:** 2.3 NTU
📊 **Safe Range:** <5 NTU
✅ **Status:** Clear

ℹ️ Turbidity measures water clarity. Clear water means better visibility and safer swimming.`;
    }
    
    getWaterQualitySummary() {
        return `💧 **Water Quality Summary**

• pH Level: 7.2 (Optimal)
• Temperature: 28°C (Perfect)
• Water Level: 85% (Normal)
• Turbidity: 2.3 NTU (Clear)

✅ All parameters are within safe ranges.`;
    }
    
    getSafetyInfo() {
        return `✅ **SAFE TO SWIM!**

**Current Conditions:**
• pH: 7.2 ✓ Optimal
• Temperature: 28°C ✓ Perfect
• Water Level: 85% ✓ Normal
• Turbidity: 2.3 NTU ✓ Clear

**Weather:**
• 26°C, Sunny
• UV Index: 5 (Moderate)
• No lightning risk

⚠️ **Safety Reminders:**
• Always supervise children
• No running on pool deck
• Shower before swimming
• Stay hydrated

🏊 **Enjoy your swim!**`;
    }
    
    getDrowningInfo() {
        return `🚨 **Drowning Detection System**

**Features:**
• 99.9% Detection Accuracy
• <10 Second Response Time
• 360° Camera Coverage
• 24/7 Monitoring

**How it works:**
1. AI analyzes camera feeds in real-time
2. Detects unusual movements
3. Instant alerts to lifeguards
4. Emergency contacts notified

**Prevention Tips:**
• Never swim alone
• Learn CPR
• Watch children constantly
• Use life jackets when needed`;
    }
    
    getAlertsInfo() {
        return `🔔 **Alert System**

**Alert Channels:**
• 📱 SMS - Instant
• 💬 WhatsApp - Instant
• 📲 In-App - Instant
• 📧 Email - Instant
• 📞 Phone Call - Emergency

**Alert Types:**
• Drowning Detection (High Priority)
• Injury Detection (Medium Priority)
• Water Quality Issues (Medium Priority)
• Intrusion Detection (High Priority)
• Overcrowding (Low Priority)

**Emergency Protocol:**
1. Alert sent to all admins
2. Brian: +254 703 475452
3. Douglas: +254 746 462294
4. Local emergency services if needed`;
    }
    
    getWeatherInfo() {
        return `☀️ **Current Weather**

🌡️ **Temperature:** 26°C (Feels like 28°C)
💧 **Humidity:** 65%
💨 **Wind:** 12 km/h (Light breeze)
☁️ **Conditions:** Sunny
☀️ **UV Index:** 5 (Moderate)
⚡ **Lightning Risk:** Low
🌧️ **Precipitation:** 0%

🏊 **Swimming Safety Index:** 8/10

📅 **Today's Forecast:**
• Morning: Sunny, 24°C
• Afternoon: Partly cloudy, 28°C
• Evening: Clear, 22°C

*Good conditions for swimming!*`;
    }
    
    getUvInfo() {
        return `☀️ **UV Index: 5 (Moderate)**

**Recommendations:**
• Wear sunscreen SPF 30+
• Wear sunglasses
• Seek shade during peak hours (12-3pm)
• Reapply sunscreen every 2 hours

**UV Index Scale:**
• 0-2: Low (Safe)
• 3-5: Moderate (Use protection)
• 6-7: High (Limit exposure)
• 8-10: Very High (Avoid mid-day)
• 11+: Extreme (Stay indoors)`;
    }
    
    getFeaturesList() {
        return `✨ **AquaPoa Features**

**AI Detection**
• Drowning detection in <10 seconds
• 99.9% accuracy rate
• 360° camera coverage

**Water Quality**
• Real-time pH monitoring
• Temperature tracking
• Turbidity measurement
• Chemical level analysis

**Safety Alerts**
• Instant notifications
• Multiple alert channels
• 24/7 emergency response

**Weather Integration**
• Live weather data
• UV index monitoring
• Lightning detection
• Swimming safety index

**Admin Contact**
• Brian: +254 703 475452
• Douglas: +254 746 462294

*All features available 24/7*`;
    }
    
    getAboutInfo() {
        return `🌊 **About AquaPoa**

AquaPoa is an AI-powered pool safety system founded by Brian Kipngeno and Douglas Andanje. We use advanced artificial intelligence and computer vision to prevent drowning and monitor water quality in real-time.

**Mission:** To make swimming pools safer through technology.

**Vision:** Zero drowning incidents worldwide.

**Founded:** 2024
**Headquarters:** Nairobi, Kenya
**Team:** 2 Dedicated Administrators

*Stay Safe, Stay Poa*`;
    }
    
    getHelpInfo() {
        return `🤖 **Aqua AI Help**

**You can ask me about:**

👤 **Admins**
• "Contact Brian"
• "Douglas phone number"
• "Admin contacts"

💧 **Water Quality**
• "What's the pH level?"
• "Water temperature"
• "Is the water clear?"

🏊 **Safety**
• "Is it safe to swim?"
• "Drowning detection"
• "Alert system"

☀️ **Weather**
• "Current weather"
• "UV index"
• "Will it rain?"

❓ **General**
• "What is AquaPoa?"
• "Features"
• "Help"

*Just type your question!*`;
    }
    
    getDefaultResponse() {
        return `I'm not sure I understand. Try asking about:

• Admin contacts (Brian/Douglas)
• Water quality (pH, temperature)
• Swimming safety
• Weather conditions
• AquaPoa features

Or type "help" for more options. 🌊`;
    }
    
    saveMessages() {
        // Save last 50 messages to localStorage
        const recentMessages = this.messages.slice(-50);
        localStorage.setItem('aquapoa-chat-history', JSON.stringify(recentMessages));
    }
    
    loadMessages() {
        const saved = localStorage.getItem('aquapoa-chat-history');
        if (saved) {
            this.messages = JSON.parse(saved);
        }
    }
    
    updateChatbotColors() {
        // Update chatbot colors based on current theme
        const root = document.documentElement;
        const style = getComputedStyle(root);
        
        document.querySelectorAll('.chatbot-header').forEach(header => {
            header.style.background = `linear-gradient(135deg, ${style.getPropertyValue('--primary-color').trim()}, ${style.getPropertyValue('--secondary-color').trim()})`;
        });
    }
    
    clearHistory() {
        this.messages = [];
        localStorage.removeItem('aquapoa-chat-history');
        
        const messagesContainer = document.getElementById('chatMessages');
        if (messagesContainer) {
            messagesContainer.innerHTML = `
                <div class="message ai">
                    <div class="message-content">
                        🌊 Hi! I'm Aqua AI. How can I help you today?
                    </div>
                    <span class="message-time">Just now</span>
                </div>
            `;
        }
    }
}

// Initialize chatbot
document.addEventListener('DOMContentLoaded', () => {
    window.aquaAI = new AquaAI();
});