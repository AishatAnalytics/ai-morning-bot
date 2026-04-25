require('dotenv').config();
const axios = require('axios');

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${process.env.WEATHER_API_KEY}&units=imperial&cnt=8`;
  const { data } = await axios.get(url);

  const forecasts = data.list.map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en-US', {
      hour: 'numeric',
      hour12: true
    }),
    desc: item.weather[0].description,
    temp: Math.round(item.main.temp),
    rain: item.pop > 0.4
  }));

  return forecasts;
}

module.exports = { getWeather };