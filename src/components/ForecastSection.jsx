function ForecastSection({ forecastData }) {
  const dailyForecast =
    forecastData?.length > 0
      ? forecastData.filter((_, index) => index % 8 === 0)
      : [];

  return (
    <div className="card">
      <h2>5-Day Forecast</h2>

      <div className="forecast-grid">
        {dailyForecast.length > 0 ? (
          dailyForecast.slice(0, 5).map((item, index) => (
            <div className="forecast-item" key={index}>
              <h3>
                {new Date(item.dt_txt).toLocaleDateString("en-US", {
                  weekday: "short",
                })}
              </h3>

              <img
                className="forecast-icon"
                src={`https://openweathermap.org/img/wn/${item.weather[0].icon}@2x.png`}
                alt="forecast icon"
              />

              <p>{Math.round(item.main.temp)}°C</p>
              <p>{item.weather[0].main}</p>
            </div>
          ))
        ) : (
          <p>No forecast data yet.</p>
        )}
      </div>
    </div>
  );
}

export default ForecastSection;