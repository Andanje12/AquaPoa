// Load historical weather from data/weather-history.csv
async function loadWeatherHistory() {
    try {
        const response = await fetch('../data/weather-history.csv');
        const csvText = await response.text();
        
        const rows = csvText.split('\n');
        const headers = rows[0].split(',');
        
        const historyData = [];
        for (let i = 1; i < rows.length; i++) {
            if (rows[i].trim() === '') continue;
            
            const values = rows[i].split(',');
            const entry = {};
            
            headers.forEach((header, index) => {
                entry[header.trim()] = values[index]?.trim();
            });
            
            historyData.push(entry);
        }
        
        return historyData;
    } catch (error) {
        console.error('Error loading weather history:', error);
        return [];
    }
}