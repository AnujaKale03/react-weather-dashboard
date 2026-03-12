import SearchBar from "../components/SearchBar";
import WeatherCard from "../components/WeatherCard";
import Forecast from "../components/Forecast";
import SearchHistory from "../components/SearchHistory";
import ErrorCard from "../components/ErrorCard";
import { getBackground } from "../utils/weatherHelpers";
import { useWeatherContext } from "../context/WeatherContext";
import { useState } from "react";

function Home() {

  const {
    city,
    setCity,
    weather,
    forecast,
    loading,
    error,
    searchWeather,
    getLocationWeather,
    suggestions,
    getCitySuggestions
    } = useWeatherContext();

  const bg = getBackground(weather || {});
  const [darkMode, setDarkMode] = useState(false);

  return (

    <div className={`app ${bg} ${darkMode ? "dark" : ""}`}>

      <button onClick={() => setDarkMode(!darkMode)}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <h1>Weather App 🌤️</h1>

     <SearchBar
        city={city}
        setCity={setCity}
        handleSearch={searchWeather}
        suggestions={suggestions}
        getCitySuggestions={getCitySuggestions}
    />

      <SearchHistory
        onSelect={(city) => {
          setCity(city);
          searchWeather(city);
        }}
      />
      <br/>
      <button onClick={getLocationWeather}>
        📍 Use My Location
      </button>

      {loading && <div className="loader"></div>}

      <ErrorCard message={error} />

      <WeatherCard weather={weather} />

      <Forecast forecast={forecast} />

    </div>

  );

}

export default Home;