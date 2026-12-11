# South Fayette Robotics Club - Weekly Attendance System

A web-based attendance tracking system with rotating themed codes, admin dashboard, and Google Sheets integration.

## Features

- **Weekly Attendance Check-In** - Members submit their attendance each Thursday
- **Rotating Theme Codes** - Unique codes generated for each week in themed format (e.g., `THEME-2026-ROBOT`, `THEME-2026-SPARKS`)
- **Admin Dashboard** - Manage codes, view attendance history, export records
- **Google Sheets Integration** - Automatic syncing of all attendance data
- **Mobile Responsive** - Works great on phones and tablets
- **Modern Design** - Clean white/off-white theme with kelly green accents
- **Local Storage** - Works offline with localStorage fallback

## Getting Started

### Step 1: Create a Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new blank spreadsheet
3. Give it a name (e.g., "South Fayette Robotics - Attendance")
4. Copy the spreadsheet ID from the URL:
   ```
   https://docs.google.com/spreadsheets/d/1a2b3c4d5e6f7g8h9i0j/k12l3m4n5o6p7q8r9s0t/edit
   └──────────────────────────────────────────┘
   Spreadsheet ID (without /d/ and /edit)
   ```

### Step 2: Set Up Google Apps Script

1. In your Google Sheet, click **Extensions** -> **Apps Script**
2. Delete any template code in the editor
3. Add the code from `GoogleAppsScript.gs` to your script
4. Replace `'YOUR_SPREADSHEET_ID_HERE'` with your actual Spreadsheet ID
5. Click **Save** and give it a name (e.g., "AttendanceSystem")
6. Click the **Deploy** button -> **New Deployment**
7. Select type: **Web App**
8. Configure deployment:
   - **Description:** First deploy
   - **Execute as:** **Me** (your email)
   - **Who has access:** **Anyone** (important for web form submissions)
9. Click **Deploy**
10. Copy the web app URL that appears
11. Update the `API_ENDPOINT` in the `INDEX.JS` file below (or see instructions)

### Step 3: Update the Frontend

1. Open `index.html` in a text editor
2. Look for the `<script>` section at the bottom of the file
3. Find the `syncToGoogleSheets()` function
4. Uncomment it and configure:

```javascript
// Google Sheets API Configuration
const API_ENDPOINT = 'YOUR_WEB_APP_URL_HERE'; // Replace with your deployed URL

// Optional: Set this to true to actually sync to Google Sheets
const ENABLE_GOOGLE_SHEETS_SYNC = true;
```

### Step 4: Test the System

1. Open `index.html` in a web browser
2. Click on the **Code Manager** tab in the admin section
3. Generate a new code for Week 2
4. Click the **Submit Attendance** tab to fill out the form
5. Submit the attendance check-in
6. Look at your Google Sheet to see the data!

## How It Works

### Weekly Code Generation

The system automatically generates themed attendance codes in the format:
- `THEME-{YEAR}-{THEME_WORD}`

A few examples:
- `THEME-2026-ROBOT`
- `THEME-2026-SPARKS`
- `THEME-2026-WIRE`
- `THEME-2026-TEAM`

Code themes rotate through a list using the week number to determine which theme to use.

### Attendance Submission Workflow

1. **Admin generates the code** for the week
2. **Members check the code** (in club communication or the web app)
3. **Members submit attendance** via the web form
4. **Email confirmation** is sent (optional - add your own)
5. **Data syncs to Google Sheets**

### Data Storage

- **Offline**: Uses localStorage for local functionality
- **Online**: Syncs to Google Sheets with the Apps Script backend
- **Backups**: Google Sheets serves as the permanent record

## Configuration

### Customizing the Theme List

Edit the `themes` array in the Google Apps Script:

```javascript
const themes = ['ROBOT', 'SPARKS', 'WIRE', 'CELEBRATION', 'GRAVITY', 'VELOCITY', ...];
```

### Changing the Code Format

Modify the code generation logic in `handleGenerateCode()`:

```javascript
const theme = keyedThemes[weekNumber % 30] || 'ROBOT';
const code = `THEME-${year}-${theme}`; // Change format as needed
```

### Adding Email Notifications

To send confirmation emails, add this function and call it after successful submission:

```javascript
function sendConfirmationEmail(email, firstName, lastName, code) {
  MailApp.sendEmail({
    to: email,
    subject: 'South Fayette Robotics Club - Attendance Confirmed',
    htmlBody: `
      <h1>Hi ${firstName} ${lastName}!</h1>
      <p>Your attendance for Week ${weekNumber} has been confirmed:</p>
      <h2>${code}</h2>
      <p>See you at the next meeting!</p>
      <p>— South Fayette Robotics Club</p>
    `
  });
}
```

## Google Sheets Structure

### Attendance Sheet

| Timestamp | Week Number | Year | First Name | Last Name | Email | Attendance Code | Notes |
|-----------|-------------|------|------------|-----------|-------|-----------------|-------|

### History Sheet

| Week Number | Year | Theme Word Code | Generated At | Notes |

## Color Customization

The design uses a custom kelly green color scheme. To customize:

```css
:root {
    --primary-color: #2d8a3d;    /* Kelly green */
    --primary-dark: #1e5c29;
    --light-bg: #f8f9fa;         /* Off-white */
    --white: #ffffff;
    --text-dark: #2c3e50;
    --text-light: #6c757d;
}
```

Change the hex codes to match your preferences.

## Security Considerations

1. **Anyone can access the website** (useful for members to easily access)
2. **Attendance codes protect** against random submissions
3. **Google Sheets URL** can be shared publicly for web app access
4. Admin authentication:
   - Admin password: `RBotics2026!`
   - The password is stored in `admin-credentials.js`
5. For production, consider:
   - Server-side authentication with password hashing
   - Rate limiting submissions
   - Email verification before first submission

**Note:** The admin password is stored in client-side JavaScript for simplicity. Anyone can view it by inspecting page source. For true security in production, authentication should be server-side with password hashing.

## Usage Tips

### For Members

1. Check the attendance code in club announcements
2. Fill out the web form with your information
3. Submit to confirm your attendance
4. Check this page for weekly code in case you forget

### For Admins

1. Generate a new code each week
2. Share the code with members via club communication
3. Monitor attendance in the admin panel
4. Check Google Sheets for a complete record
5. Optional: Export data for reports

## Troubleshooting

### Code isn't generating?

- Make sure you're logged into Google
- Check the Apps Script deployment is set to "Anyone"
- Verify the Spreadsheet ID is correct

### Form submission failing?

- Check console (F12) for error messages
- Verify API_ENDPOINT is correct in the JavaScript
- Ensure the web app is deployed with "Anyone" access
- Make sure `ENABLE_GOOGLE_SHEETS_SYNC` is set to true

### Data not syncing?

1. Open the Google Sheet
2. Go to Extensions -> Apps Script
3. Check the execution log for errors
4. Manually refresh the web app deployment

## Exporting Data

To export your attendance data:

1. Open the Google Sheet
2. Go to **File** -> **Download** -> **Microsoft Excel (.xlsx)**
3. OR **File** -> **Download** -> **Comma-separated values (.csv)**

## Additional Resources

- [Google Apps Script Documentation](https://developers.google.com/apps-script)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [CORS issues help](https://developers.google.com/guides/cors/basics) if you encounter cross-origin issues

## License

Free to use for educational and club purposes.

---

Created for South Fayette Robotics Club