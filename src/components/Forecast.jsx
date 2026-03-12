function Forecast({ forecast }) {

  if (!forecast || forecast.length === 0) return null;

  return (
    <div>

      <h3 className="forecast-title">Next Forecast</h3>

      <div className="forecast-container">

        {forecast.map((item, index) => (

          <div key={index} className="forecast-card">

            <img
              src={`https://openweathermap.org/img/wn/${item.weather[0].icon}.png`}
              alt="weather icon"
            />

            <p>{new Date(item.dt_txt).toLocaleDateString()}</p>

            <p>{item.main.temp}°C</p>

            <p>{item.weather[0].main}</p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Forecast;