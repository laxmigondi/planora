export function getTripAdvice(weatherData, airQualityData) {
  const advice = [];

  if (!weatherData) {
    return ["Search a city or use your location to get trip advice."];
  }

  const temp = weatherData.main.temp;
  const condition = weatherData.weather[0].main.toLowerCase();
  const windSpeed = weatherData.wind.speed;
  const aqi = airQualityData?.list?.[0]?.main?.aqi;

  if (temp > 35) {
    advice.push("It is quite hot. Prefer morning or evening outings.");
  } else if (temp >= 20 && temp <= 30) {
    advice.push("The weather feels pleasant. Good time for sightseeing.");
  } else if (temp < 15) {
    advice.push("It may feel chilly. Carry a light jacket.");
  }

  if (condition.includes("rain")) {
    advice.push("Rain is expected. Carry an umbrella and keep indoor plans ready.");
  }

  if (condition.includes("clear")) {
    advice.push("Clear skies make it a good day for outdoor activities.");
  }

  if (condition.includes("cloud")) {
    advice.push("Cloudy weather can be comfortable for walking and local exploring.");
  }

  if (windSpeed > 10) {
    advice.push("Winds are a bit strong. Be careful with open-area activities.");
  }

  if (aqi === 1 || aqi === 2) {
    advice.push("Air quality looks fine for outdoor travel.");
  } else if (aqi === 3) {
    advice.push("Air quality is moderate. Limit very long outdoor stays if needed.");
  } else if (aqi === 4 || aqi === 5) {
    advice.push("Air quality is poor. Avoid long outdoor exposure if possible.");
  }

  if (advice.length === 0) {
    advice.push("Conditions look fairly normal. You can plan your trip comfortably.");
  }

  return advice;
}