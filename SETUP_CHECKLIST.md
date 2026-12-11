# Quick Setup Checklist

Follow these steps to get your South Fayette Robotics Club attendance system up and running!

## Step 1: Create Google Sheet
- [ ] Go to https://sheets.google.com
- [ ] Create a new blank spreadsheet
- [ ] Name it "South Fayette Robotics Club Attendance"
- [ ] **Copy the spreadsheet ID** from the URL (example: `1aB2cD3eF4gH5iJ6kL7mN8oP9qR0sT1u`)

## Step 2: Set Up Google Apps Script
- [ ] Open your Google Sheet
- [ ] Click **Extensions** -> **Apps Script**
- [ ] Open `GoogleAppsScript.gs`
- [ ] **Replace** `'YOUR_SPREADSHEET_ID_HERE'` with your actual spreadsheet ID
- [ ] Click **Save**
- [ ] Click **Deploy** -> **New deployment**
- [ ] Select type: **Web App**
- [ ] Configuration:
  - Description: "Attendance System"
  - Execute as: **Me** (your email)
  - Who has access: **Anyone**
- [ ] Click **Deploy**
- [ ] **Copy the web app URL** (starts with `https://script.google.com/macros/s/...`)

## Step 3: Configure Frontend
- [ ] Open `google-sheets-api.js`
- [ ] **Replace** `YOUR_WEB_APP_URL_HERE` with your web app URL
- [ ] Open `index.html` in a text editor
- [ ] Scroll to the bottom `<script>` section
- [ ] Find the variable `ENABLE_GOOGLE_SHEETS_SYNC` and ensure it's `true`
- [ ] Save all files

## Step 4: Test Local Functionality
- [ ] Open `index.html` in a web browser
- [ ] Open the **Code Manager** tab
- [ ] Enter week number (e.g., 1) and year (e.g., 2026)
- [ ] Click **Generate Theme Word**
- [ ] The code should appear (e.g., `THEME-2026-ROBOT`)
- [ ] Click the **Submit Attendance** tab
- [ ] Fill out the form with test data (First: Test, Last: User, Email: test@test.com)
- [ ] Enter the code
- [ ] Click **Submit Attendance**
- [ ] Verify success message appears

## Step 5: Test Google Sheets Sync
- [ ] Open your Google Sheet
- [ ] Click **Extensions** -> **Apps Script**
- [ ] You should see two new sheets: `Attendance` and `History`
- [ ] Click on the `Attendance` sheet to verify data was added
- [ ] Check both sheets contain the data you just submitted

## Step 6: Generate Actual Week Code
- [ ] In `index.html`, click **Code Manager**
- [ ] Change week number to the actual current week (e.g., 2 for the second week)
- [ ] Click **Generate Theme Word**
- [ ] Write down this code and share it with your club members

## Step 7: Test Attendance Submission
- [ ] Give the code to a club member (or use it yourself)
- [ ] Have them open `index.html`
- [ ] Fill out the form and submit
- [ ] Verify data appears in your Google Sheet

## Step 8: Admin Dashboard
- [ ] In the admin section, click **Code History** to see all generated codes
- [ ] Click **Attendance Data** to see all submissions
- [ ] Check data is accessible and correct

## Done!

Your South Fayette Robotics Club attendance system is now live!

### Important Notes

- **Anyone** can access the web app (set deployment to "Anyone" during setup)
- Data automatically syncs to Google Sheets when enabled
- System works offline with localStorage
- Use the same code throughout the week

### Troubleshooting

**Problem:** No data syncing to Google Sheets
- Ensure API endpoint is configured in `google-sheets-api.js`
- Confirm deployment to Apps Script has "Anyone" access
- Check that `ENABLE_GOOGLE_SHEETS_SYNC` is `true`

**Problem:** Can't access web app
- Check that deployment is set to "Anyone" (not "Only myself")
- Verify the web app URL starts with `https://script.google.com/macros/s/`
- Test with the Alerts API or recreate the deployment with the new URL

**Problem:** Code not generating
- Make sure you're logged into Google
- Check that `your_spreadsheet_id` is in `GoogleAppsScript.gs`
- Verify deployment was successful

### For Club Members

Share these simple instructions:
1. Open `south-fayette-robotics/index.html`
2. Check for the weekly code from admin
3. Enter the code, your name, and email
4. Submit to confirm attendance!

### Weekly Routine

- **Thursday:** Admin generates the new weekly code
- **Friday onward:** Club members submit attendance
- **End of week:** Review attendance in admin dashboard / Google Sheet

---

Created for South Fayette Robotics Club