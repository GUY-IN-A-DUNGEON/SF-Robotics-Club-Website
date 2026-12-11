/**
 * South Fayette Robotics Club - Attendance System
 * Google Apps Script Backend for Attendance Management
 */

// Configuration
const CONFIG = {
  SPREADSHEET_ID: '1DtOO_ZGvPgqQ2N-ObMQyK9sPb_hJ5MffoRoLuLxEbKU',  // Google Sheets ID
  SHEET_NAMES: {
    ATTENDANCE: 'Attendance',
    HISTORY: 'History'
  }
};

/**
 * Create the spreadsheet structure if it doesn't exist
 */
function setupSpreadsheet() {
  const ss = SpreadsheetApp.open(CONFIG.SPREADSHEET_ID);

  // Create attendance sheet
  let attendanceSheet = ss.getSheetByName(CONFIG.SHEET_NAMES.ATTENDANCE);
  if (!attendanceSheet) {
    attendanceSheet = ss.insertSheet(CONFIG.SHEET_NAMES.ATTENDANCE);
    attendanceSheet.appendRow([
      'Timestamp',
      'Week Number',
      'Year',
      'First Name',
      'Last Name',
      'Email',
      'Attendance Code',
      'Notes'
    ]);
    attendanceSheet.getRange('A1:H1').setFontWeight('bold').setBackground('#2d8a3d').setFontColor('#ffffff');
  }

  // Create history sheet
  let historySheet = ss.getSheetByName(CONFIG.SHEET_NAMES.HISTORY);
  if (!historySheet) {
    historySheet = ss.insertSheet(CONFIG.SHEET_NAMES.HISTORY);
    historySheet.appendRow([
      'Week Number',
      'Year',
      'Theme Word Code',
      'Generated At',
      'Notes'
    ]);
    historySheet.getRange('A1:E1').setFontWeight('bold').setBackground('#2d8a3d').setFontColor('#ffffff');
  }

  return ss;
}

/**
 * Handle attendance submission from the web form
 * POST body should contain JSON with: firstName, lastName, email, attendanceCode
 */
function handleAttendanceSubmit(e) {
  try {
    const requestData = JSON.parse(e.parameter.data);
    const ss = setupSpreadsheet();
    const sheet = ss.getSheetByName(CONFIG.SHEET_NAMES.ATTENDANCE);

    // Get current week/year from the attendance code
    // Code format is: THEME-{year}-{theme}
    const weekCode = requestData.attendanceCode;
    const weekMatch = weekCode.match(/THEME-(\d+)-(\w+)/);

    const year = weekMatch ? parseInt(weekMatch[1]) : 2026;
    const theme = weekMatch ? weekMatch[2] : 'ROBOT';

    // Find week number from theme
    const themeToWeek = {
      'ROBOT': 1, 'SPARKS': 2, 'WIRE': 3, 'CELEBRATION': 4, 'GRAVITY': 5,
      'VELOCITY': 6, 'NIGHT': 7, 'GLORY': 8, 'MADE': 9, 'NEXUS': 10,
      'SYNAPSE': 11, 'FRAMEWORK': 12, 'PROCESSOR': 13, 'PRIME': 14,
      'MATRIX': 15, 'QUANTUM': 16, 'METAL': 17, 'ELECTRIC': 18,
      'CURRENT': 19, 'KINETIC': 20, 'SYNTH': 21, 'ALIEN': 22,
      'PEACE': 23, 'HOPE': 24, 'TRIBE': 25, 'WAVE': 26,
      'WIND': 27, 'OCEAN': 28, 'FROST': 29, 'FLAME': 30
    };
    const weekNumber = themeToWeek[theme] || 1;

    // Save attendance record
    sheet.appendRow([
      new Date(),
      weekNumber,
      year,
      requestData.firstName,
      requestData.lastName,
      requestData.email,
      requestData.attendanceCode,
      'Submitted via web form'
    ]);

    // Get the new data ID (row number)
    const lastRow = sheet.getLastRow();
    const dataId = lastRow;

    // Return success response
    return {
      success: true,
      message: 'Attendance submitted successfully',
      dataId: dataId
    };
  } catch (error) {
    console.error('Error handling attendance submit:', error);
    return {
      success: false,
      message: 'Error: ' + error.toString()
    };
  }
}

/**
 * Generate a new theme word code
 * Path: /generate-code?weekNumber=X&year=Y
 */
function handleGenerateCode(e) {
  try {
    const weekNumber = parseInt(e.parameter.weekNumber);
    const year = parseInt(e.parameter.year);

    // Generate a themed word based on week number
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
    const code = `THEME-${year}-${theme}`;

    const ss = setupSpreadsheet();
    const sheet = ss.getSheetByName(CONFIG.SHEET_NAMES.HISTORY);

    // Save code to history
    sheet.appendRow([
      weekNumber,
      year,
      code,
      new Date(),
      'Generated via admin panel'
    ]);

    return {
      success: true,
      code: code,
      weekNumber: weekNumber,
      year: year,
      theme: theme
    };
  } catch (error) {
    console.error('Error generating code:', error);
    return {
      success: false,
      message: 'Error: ' + error.toString()
    };
  }
}

/**
 * Get all attendance records
 * Path: /get-attendance?weekNumber=X&year=Y (optional)
 */
function handleGetAttendance(e) {
  try {
    const ss = setupSpreadsheet();
    const sheet = ss.getSheetByName(CONFIG.SHEET_NAMES.ATTENDANCE);

    let data;

    // If weekNumber and year are provided, filter by those
    if (e.parameter.weekNumber && e.parameter.year) {
      const weekNumber = parseInt(e.parameter.weekNumber);
      const year = parseInt(e.parameter.year);

      // Get all data and filter
      const values = sheet.getDataRange().getValues();
      data = values.slice(1) // Skip header row
        .filter(row => {
          return row[1] == weekNumber && row[2] == year;
        })
        .map(row => ({
          id: row[0],
          timestamp: row[0],
          weekNumber: row[1],
          year: row[2],
          firstName: row[3],
          lastName: row[4],
          email: row[5],
          attendanceCode: row[6],
          notes: row[7]
        }))
        .reverse(); // Newest first
    } else {
      // Get all data, newest first
      const values = sheet.getDataRange().getValues();
      data = values.slice(1) // Skip header row
        .reverse()
        .map(row => ({
          id: row[0],
          timestamp: row[0],
          weekNumber: row[1],
          year: row[2],
          firstName: row[3],
          lastName: row[4],
          email: row[5],
          attendanceCode: row[6],
          notes: row[7]
        }));
    }

    return {
      success: true,
      count: data.length,
      data: data
    };
  } catch (error) {
    console.error('Error getting attendance:', error);
    return {
      success: false,
      message: 'Error: ' + error.toString()
    };
  }
}

/**
 * Get all generated codes
 * Path: /get-codes
 */
function handleGetCodes(e) {
  try {
    const ss = setupSpreadsheet();
    const sheet = ss.getSheetByName(CONFIG.SHEET_NAMES.HISTORY);

    const values = sheet.getDataRange().getValues();
    const data = values.slice(1) // Skip header row
      .reverse() // Newest first
      .map(row => ({
        weekNumber: row[0],
        year: row[1],
        code: row[2],
        generatedAt: row[3],
        notes: row[4]
      }));

    return {
      success: true,
      count: data.length,
      data: data
    };
  } catch (error) {
    console.error('Error getting codes:', error);
    return {
      success: false,
      message: 'Error: ' + error.toString()
    };
  }
}

/**
 * Handle web form requests (for Google Apps Script Web App)
 */
function doGet(e) {
  const path = e.parameter.path;

  try {
    switch (path) {
      case 'generate-code':
        return handleGenerateCode(e);
      case 'get-attendance':
        return handleGetAttendance(e);
      case 'get-codes':
        return handleGetCodes(e);
      case 'health':
        return {
          success: true,
          message: 'Attendance system is running'
        };
      default:
        return {
          success: false,
          message: 'Unknown endpoint: ' + path
        };
    }
  } catch (error) {
    console.error('Error handling request:', error);
    return {
      success: false,
      message: 'Error: ' + error.toString()
    };
  }
}

function doPost(e) {
  try {
    const path = e.parameter.path;

    switch (path) {
      case 'submit-attendance':
        return handleAttendanceSubmit(e);
      default:
        return {
          success: false,
          message: 'Unknown endpoint: ' + path
        };
    }
  } catch (error) {
    console.error('Error handling request:', error);
    return {
      success: false,
      message: 'Error: ' + error.toString()
    };
  }
}

/**
 * Installable trigger for automatic submissions (optional)
 */
function setupTriggers() {
  // This would be called once to set up triggers
  // See documentation for adding triggers programmatically
}
