// Load urine detection data from data/urine-detection.csv
async function loadUrineData() {
    try {
        const response = await fetch('../data/urine-detection.csv');
        const csvText = await response.text();
        
        const rows = csvText.split('\n');
        const headers = rows[0].split(',');
        
        const urineData = [];
        for (let i = 1; i < rows.length; i++) {
            if (rows[i].trim() === '') continue;
            
            const values = rows[i].split(',');
            const entry = {};
            
            headers.forEach((header, index) => {
                entry[header.trim()] = values[index]?.trim();
            });
            
            urineData.push(entry);
        }
        
        return urineData;
    } catch (error) {
        console.error('Error loading urine data:', error);
        return [];
    }
}

// Load chemical markers from data/urine-chemical-markers.csv
async function loadChemicalMarkers() {
    try {
        const response = await fetch('../data/urine-chemical-markers.csv');
        const csvText = await response.text();
        
        const rows = csvText.split('\n');
        const headers = rows[0].split(',');
        
        const markers = [];
        for (let i = 1; i < rows.length; i++) {
            if (rows[i].trim() === '') continue;
            
            const values = rows[i].split(',');
            const entry = {};
            
            headers.forEach((header, index) => {
                entry[header.trim()] = values[index]?.trim();
            });
            
            markers.push(entry);
        }
        
        return markers;
    } catch (error) {
        console.error('Error loading chemical markers:', error);
        return [];
    }
}