# Planora

Planora is a smart weather-based travel planner built with React. It helps users make better outing and travel decisions by combining live weather data, 5-day forecast, air quality, geolocation, interactive maps, and simple trip advice logic.

## Features

- Search weather by city
- Use current location
- Live current weather details
- 5-day weather forecast
- Air Quality Index (AQI)
- Smart trip advice based on weather and AQI
- Interactive map with marker
- Recent search history
- Dark / Light mode toggle
- Weather icons
- Modern responsive UI

## Tech Stack

- React
- Vite
- OpenWeather API
- React Leaflet
- Leaflet
- CSS
- LocalStorage

## Project Idea

Instead of showing only weather data, Planora gives users practical travel suggestions.

### Example advice:
- If temperature is too high, prefer morning or evening outings
- If rain is expected, carry an umbrella or keep indoor plans ready
- If AQI is poor, avoid long outdoor exposure
- If weather is pleasant, it is a good time for sightseeing

## Folder Structure

```bash
src/
├── components/
│   ├── Navbar.jsx
│   ├── SearchBar.jsx
│   ├── CurrentWeatherCard.jsx
│   ├── ForecastSection.jsx
│   ├── AirQualityCard.jsx
│   ├── MapSection.jsx
│   ├── TripAdvice.jsx
│   └── RecentSearches.jsx
├── services/
│   └── weatherApi.js
├── utils/
│   └── tripLogic.js
├── App.jsx
├── App.css
├── main.jsx
