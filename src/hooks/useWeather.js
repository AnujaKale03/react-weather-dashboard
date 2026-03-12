import { useState, useEffect } from "react";
import { fetchWeather, fetchWeatherByCoords, fetchForecast } from "../services/weatherAPI";
import { saveSearchHistory } from "../utils/history";

export default function useWeather() {

  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [unit, setUnit] = useState("metric");
  const [suggestions, setSuggestions] = useState([]);
  

  useEffect(() => {

    if (navigator.geolocation) {

      navigator.geolocation.getCurrentPosition(
        async (position) => {

          try {

            setLoading(true);
            setError("");

            const lat = position.coords.latitude;
            const lon = position.coords.longitude;

            const weatherData = await fetchWeatherByCoords(lat, lon);
            const forecastData = await fetchForecast(weatherData.name);

            setWeather(weatherData);

            const dailyForecast = forecastData.list.filter(
              (item) => item.dt_txt.includes("12:00:00")
            );

            setForecast(dailyForecast.slice(0, 5));

          } catch (err) {

            setError("Location weather failed");
            fetchDefaultWeather();

          }

          setLoading(false);

        },

        () => {
          fetchDefaultWeather();
        }
      );

    } else {

      fetchDefaultWeather();

    }

  }, []);


  const fetchDefaultWeather = async () => {

    try {

      setLoading(true);
      setError("");

      const weatherData = await fetchWeather("Delhi");
      const forecastData = await fetchForecast("Delhi");

      setWeather(weatherData);

      const dailyForecast = forecastData.list.filter(
        (item) => item.dt_txt.includes("12:00:00")
      );

      setForecast(dailyForecast.slice(0, 5));

    } catch (err) {

      setError("Failed to load weather");

    }

    setLoading(false);
  };


  const getLocationWeather = () => {

    if (!navigator.geolocation) {
      setError("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {

        try {

          setLoading(true);
          setError("");

          const lat = position.coords.latitude;
          const lon = position.coords.longitude;

          const weatherData = await fetchWeatherByCoords(lat, lon);
          const forecastData = await fetchForecast(weatherData.name);

          setWeather(weatherData);

          const dailyForecast = forecastData.list.filter(
            (item) => item.dt_txt.includes("12:00:00")
          );

          setForecast(dailyForecast.slice(0, 5));

        } catch (err) {

          setError("Failed to get location weather");

        }

        setLoading(false);
      }
    );
  };
  const getCitySuggestions = async (value) => {

  setCity(value);

  if (value.length < 2) {
    setSuggestions([]);
    return;
  }

  const data = await fetchCitySuggestions(value);

  setSuggestions(data);
  };

  const searchWeather = async () => {

    if (!city) return;

    try {

      setLoading(true);
      setError("");

      const weatherData = await fetchWeather(city);

      if (Number(weatherData.cod) !== 200) {
        setError("City not found");
        setWeather(null);
        setForecast([]);
        setLoading(false);
        return;
      }

      const forecastData = await fetchForecast(city);

      setWeather(weatherData);

      const dailyForecast = forecastData.list.filter(
        (item) => item.dt_txt.includes("12:00:00")
      );

      setForecast(dailyForecast.slice(0, 5));

      saveSearchHistory(city);

    } catch (err) {

      setError("Something went wrong");

    }

    setLoading(false);
  };


  return {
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
  };
}