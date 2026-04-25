require('dotenv').config();
const { google } = require('googleapis');

async function getCalendarEvents() {
  const oauth2Client = new google.auth.OAuth2(
    process.env.GOOGLE_CLIENT_ID,
    process.env.GOOGLE_CLIENT_SECRET
  );
  oauth2Client.setCredentials({ 
    refresh_token: process.env.GOOGLE_REFRESH_TOKEN 
  });

  const calendar = google.calendar({ version: 'v3', auth: oauth2Client });
  
  const now = new Date();
  const endOfDay = new Date(); 
  endOfDay.setHours(23, 59, 59);

  const { data } = await calendar.events.list({
    calendarId: 'primary',
    timeMin: now.toISOString(),
    timeMax: endOfDay.toISOString(),
    singleEvents: true,
    orderBy: 'startTime',
    maxResults: 10
  });

  return data.items.map(e => ({
    title: e.summary,
    time: e.start.dateTime
      ? new Date(e.start.dateTime).toLocaleTimeString('en-US', { 
          hour: 'numeric', 
          minute: '2-digit', 
          hour12: true 
        })
      : 'All day'
  }));
}

module.exports = { getCalendarEvents };