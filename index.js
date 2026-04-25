require('dotenv').config();
const { getWeather } = require('./weather');
const { getCalendarEvents } = require('./calendar');
const { synthesizeMorningBriefing } = require('./claude');
const { SESClient, SendEmailCommand } = require('@aws-sdk/client-ses');

const ses = new SESClient({ region: 'us-east-1' });

exports.handler = async (event) => {
  try {
    console.log('Fetching weather...');
    const weather = await getWeather(process.env.CITY);

    console.log('Fetching calendar...');
    const events = await getCalendarEvents();

    console.log('Asking Claude to synthesize...');
    const briefing = await synthesizeMorningBriefing({
      weather,
      events,
      date: new Date().toDateString()
    });

    console.log('Sending email...');
    await ses.send(new SendEmailCommand({
      Source: process.env.YOUR_EMAIL,
      Destination: {
        ToAddresses: [process.env.YOUR_EMAIL]
      },
      Message: {
        Subject: {
          Data: '☀️ Your Morning Briefing'
        },
        Body: {
          Text: {
            Data: `Good morning Aisha!\n\n${briefing}`
          }
        }
      }
    }));

    console.log('Briefing sent successfully!');
    return { statusCode: 200, body: 'Briefing sent!' };

  } catch (err) {
    console.error('Something went wrong:', err.message);
    throw err;
  }
};