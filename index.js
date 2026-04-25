require('dotenv').config();
const { getWeather } = require('./weather');
const { getCalendarEvents } = require('./calendar');
const { synthesizeMorningBriefing } = require('./claude');

async function run() {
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

    console.log('\n=============================');
    console.log('YOUR MORNING BRIEFING');
    console.log('=============================\n');
    console.log(briefing);
    console.log('\n=============================');

  } catch (err) {
    console.error('Something went wrong:', err.message);
  }
}

run();