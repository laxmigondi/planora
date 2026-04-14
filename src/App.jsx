import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import CurrentWeatherCard from "./components/CurrentWeatherCard";
import ForecastSection from "./components/ForecastSection";
import AirQualityCard from "./components/AirQualityCard";
import MapSection from "./components/MapSection";
import TripAdvice from "./components/TripAdvice";
import RecentSearches from "./components/RecentSearches";
import {
  getCurrentWeather,
  getForecast,
  getCurrentWeatherByCoords,
  getForecastByCoords,
  getAirQuality,
} from "./services/weatherApi";
import { getTripAdvice } from "./utils/tripLogic";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState([]);
  const [airQualityData, setAirQualityData] = useState(null);
  const [recentSearches, setRecentSearches] = useState([]);
  const [error, setError] = useState("");
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const savedSearches = JSON.parse(localStorage.getItem("recentCities")) || [];
    setRecentSearches(savedSearches);

    const savedTheme = localStorage.getItem("planoraTheme");
    if (savedTheme) {
      setDarkMode(savedTheme === "dark");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = !darkMode;
    setDarkMode(newTheme);
    localStorage.setItem("planoraTheme", newTheme ? "dark" : "light");
  };

  const saveRecentSearch = (searchedCity) => {
    const updatedSearches = [
      searchedCity,
      ...recentSearches.filter(
        (item) => item.toLowerCase() !== searchedCity.toLowerCase()
      ),
    ].slice(0, 5);

    setRecentSearches(updatedSearches);
    localStorage.setItem("recentCities", JSON.stringify(updatedSearches));
  };

  const handleSearch = async (customCity) => {
    const cityToSearch = customCity || city;

    if (!cityToSearch.trim()) return;

    try {
      const weather = await getCurrentWeather(cityToSearch);
      const forecast = await getForecast(cityToSearch);
      const airQuality = await getAirQuality(
        weather.coord.lat,
        weather.coord.lon
      );

      setWeatherData(weather);
      setForecastData(forecast.list);
      setAirQualityData(airQuality);
      setCity(weather.name);
      setError("");
      saveRecentSearch(weather.name);
    } catch (err) {
      setError(err.message || "Something went wrong");
      setWeatherData(null);
      setForecastData([]);
      setAirQualityData(null);
    }
  };

  const handleLocationSearch = () => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          const weather = await getCurrentWeatherByCoords(latitude, longitude);
          const forecast = await getForecastByCoords(latitude, longitude);
          const airQuality = await getAirQuality(latitude, longitude);

          setWeatherData(weather);
          setForecastData(forecast.list);
          setAirQualityData(airQuality);
          setCity(weather.name);
          setError("");
          saveRecentSearch(weather.name);
        } catch (err) {
          setError(err.message || "Failed to fetch location weather.");
          setWeatherData(null);
          setForecastData([]);
          setAirQualityData(null);
        }
      },
      () => {
        setError("Unable to get your location.");
      }
    );
  };

  const handleRecentClick = (selectedCity) => {
    setCity(selectedCity);
    handleSearch(selectedCity);
  };

  const adviceList = getTripAdvice(weatherData, airQualityData);

  return (
    <div className={`app ${darkMode ? "dark" : "light"}`}>
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />

      <SearchBar
        city={city}
        setCity={setCity}
        handleSearch={() => handleSearch()}
        handleLocationSearch={handleLocationSearch}
      />

      {error && <p className="error-text">{error}</p>}

      <CurrentWeatherCard weatherData={weatherData} />
      <RecentSearches
        recentSearches={recentSearches}
        handleRecentClick={handleRecentClick}
      />
      <ForecastSection forecastData={forecastData} />
      <AirQualityCard airQualityData={airQualityData} />
      <MapSection weatherData={weatherData} />
      <TripAdvice adviceList={adviceList} />
    </div>
  );
}

export default App;