/**
 * Google Sheets API Bridge
 * Handles communication between index.html and Google Apps Script backend
 */

const API_ENDPOINT = 'YOUR_WEB_APP_URL_HERE'; // TODO: Replace with your deployed URL

const ENABLE_GOOGLE_SHEETS_SYNC = true; // Set to false for offline-only mode

/**
 * Submit attendance data to Google Sheets
 */
async function syncAttendanceData(formData) {
  if (!ENABLE_GOOGLE_SHEETS_SYNC || !API_ENDPOINT || API_ENDPOINT === 'YOUR_WEB_APP_URL_HERE') {
    console.log('Google Sheets sync disabled or not configured. Using local storage only.');
    return { success: true, message: 'Saved locally (sync disabled)' };
  }

  try {
    const response = await fetch(`${API_ENDPOINT}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        path: 'submit-attendance',
        data: JSON.stringify(formData)
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to sync attendance');
    }

    console.log('Attendance synced successfully:', result);
    return result;
  } catch (error) {
    console.error('Error syncing attendance:', error);
    throw error;
  }
}

/**
 * Generate a new attendance code
 */
async function generateAttendanceCode(weekNumber, year) {
  if (!ENABLE_GOOGLE_SHEETS_SYNC || !API_ENDPOINT || API_ENDPOINT === 'YOUR_WEB_APP_URL_HERE') {
    console.log('Google Sheets sync disabled or not configured. Using local storage only.');
    // Generate code locally
    const keyedThemes = {
      1: 'ROBOT', 2: 'SPARKS', 3: 'WIRE', 4: 'CELEBRATION', 5: 'GRAVITY',
      6: 'VELOCITY', 7: 'NIGHT', 8: 'GLORY', 9: 'MADE', 10: 'NEXUS',
      11: 'SYNAPSE', 12: 'FRAMEWORK', 13: 'PROCESSOR', 14: 'PRIME',
      15: 'MATRIX', 16: 'QUANTUM', 17: 'METAL', 18: 'ELECTRIC',
      19: 'CURRENT', 20: 'KINETIC', 21: 'SYNTH', 22: 'ALIEN',
      23: 'PEACE', 24: 'HOPE', 25: 'TRIBE', 26: 'WAVE',
      27: 'WIND', 28: 'OCEAN', 29: 'FROST', 30: 'FLAME'
    };
    const theme = keyedThemes[weekNumber] || 'ROBOT';
    return `THEME-${year}-${theme}`;
  }

  try {
    const response = await fetch(`${API_ENDPOINT}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        path: 'generate-code',
        weekNumber: weekNumber,
        year: year
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to generate code');
    }

    console.log('Code generated successfully:', result);
    return result;
  } catch (error) {
    console.error('Error generating code:', error);
    throw error;
  }
}

/**
 * Get attendance records
 */
async function getAttendanceRecords(weekNumber, year) {
  if (!ENABLE_GOOGLE_SHEETS_SYNC || !API_ENDPOINT || API_ENDPOINT === 'YOUR_WEB_APP_URL_HERE') {
    console.log('Google Sheets sync disabled or not configured. Using local storage only.');
    return [];
  }

  try {
    const response = await fetch(`${API_ENDPOINT}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        path: 'get-attendance',
        weekNumber: weekNumber,
        year: year
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to fetch attendance');
    }

    console.log('Attendance records fetched:', result);
    return result.data || [];
  } catch (error) {
    console.error('Error fetching attendance:', error);
    return [];
  }
}

/**
 * Get code history
 */
async function getCodeHistory() {
  if (!ENABLE_GOOGLE_SHEETS_SYNC || !API_ENDPOINT || API_ENDPOINT === 'YOUR_WEB_APP_URL_HERE') {
    console.log('Google Sheets sync disabled or not configured. Using local storage only.');
    const history = JSON.parse(localStorage.getItem('sf_robotics_code_history') || '[]');
    return history;
  }

  try {
    const response = await fetch(`${API_ENDPOINT}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded'
      },
      body: new URLSearchParams({
        path: 'get-codes'
      })
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.message || 'Failed to fetch code history');
    }

    console.log('Code history fetched:', result);
    return result.data || [];
  } catch (error) {
    console.error('Error fetching code history:', error);
    return [];
  }
}

/**
 * Test connection to Google Sheets
 */
async function testConnection() {
  if (!ENABLE_GOOGLE_SHEETS_SYNC || !API_ENDPOINT || API_ENDPOINT === 'YOUR_WEB_APP_URL_HERE') {
    return { success: false, message: 'Not configured' };
  }

  try {
    const response = await fetch(`${API_ENDPOINT}?path=health`);
    const result = await response.json();

    return result;
  } catch (error) {
    return { success: false, message: error.message };
  }
}
