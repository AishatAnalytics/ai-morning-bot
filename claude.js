require('dotenv').config();
const Anthropic = require('@anthropic-ai/sdk');
const client = new Anthropic();

async function synthesizeMorningBriefing({ weather, events, date }) {
  const message = await client.messages.create({
    model: "claude-opus-4-5",
    max_tokens: 300,
    messages: [
      {
        role: "user",
        content: `
You are a personal morning assistant. Given the data below, write a short 
smart morning briefing (max 120 words). Be conversational, practical and 
specific. Flag important things like heat, rain or back-to-back meetings.
No fluff. Format as bullet points.

DATE: ${date}
WEATHER FORECAST: ${JSON.stringify(weather)}
CALENDAR EVENTS TODAY: ${JSON.stringify(events)}

Write as if texting a close friend. Lead with the most important thing first.
        `
      }
    ]
  });

  return message.content[0].text;
}

module.exports = { synthesizeMorningBriefing };