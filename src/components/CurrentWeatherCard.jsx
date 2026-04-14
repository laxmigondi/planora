function CurrentWeatherCard({ weatherData }) {
  return (
    <div className="card weather-card">
      <h2>Current Weather</h2>

      {weatherData ? (
        <div className="weather-info">
          <div className="weather-main">
            <img
              className="weather-icon"
              src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
              alt="weather icon"
            />

            <h3>{weatherData.name}</h3>
            <p className="temp">{Math.round(weatherData.main.temp)}°C</p>
            <p className="condition">{weatherData.weather[0].main}</p>
          </div>

          <div className="weather-details">
            <div className="detail-box">
              <span>Humidity</span>
              <strong>{weatherData.main.humidity}%</strong>
            </div>
            <div className="detail-box">
              <span>Wind</span>
              <strong>{weatherData.wind.speed} km/h</strong>
            </div>
            <div className="detail-box">
              <span>Feels Like</span>
              <strong>{Math.round(weatherData.main.feels_like)}°C</strong>
            </div>
            <div className="detail-box">
              <span>Pressure</span>
              <strong>{weatherData.main.pressure} hPa</strong>
            </div>
          </div>
        </div>
      ) : (
        <p>Search a city or use your location to see current weather.</p>
      )}
    </div>
  );
}

export default CurrentWeatherCard;