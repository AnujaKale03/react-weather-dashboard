import { createContext, useContext } from "react";
import useWeather from "../hooks/useWeather";

export const WeatherContext = createContext();

export function WeatherProvider({ children }) {

  const weatherData = useWeather();

  return (
    <WeatherContext.Provider value={weatherData}>
      {children}
    </WeatherContext.Provider>
  );
}

export function useWeatherContext() {
  return useContext(WeatherContext);
}