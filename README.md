# AI Morning BOT 🌅

Replaced 5 apps with one 6am email.

Built this at 2am in one night as Day 1 of my 30 cloud projects in 30 days series.

## The Problem
Every morning I was checking weather, calendar, traffic and news across 5 different apps before I could even start my day.

## The Solution
One smart email every morning at 6am that connects all the dots.

## Sample Output
> It is going to hit 92F by 4pm — run errands early. You have a flight at 4pm, leave by 2pm to account for the heat and traffic. Morning looks perfect for coffee outside, low 70s with broken clouds.

## Architecture
EventBridge (6am cron) triggers AWS Lambda which calls OpenWeatherMap API and Google Calendar API, sends everything to Claude AI to synthesize, then delivers via AWS SES to Gmail.

## Tech Stack
- Claude API (Anthropic)
- AWS Lambda
- AWS EventBridge
- AWS SES
- OpenWeatherMap API
- Google Calendar API
- Node.js

## Monthly Cost
~$0.10/month

## Part of my 30 cloud projects in 30 days series
Follow along: https://www.linkedin.com/in/aishatolatunji/
