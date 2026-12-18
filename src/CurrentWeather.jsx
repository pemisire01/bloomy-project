function getWeatherCondition(code) {
  if (code === 0) return "Clear Sky";
  if (code === 1 || code === 2) return "Mostly Sunny";
  if (code === 3) return "Cloudy";
  if (code === 45 || code === 48) return "Foggy";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67].includes(code)) return "Rainy";
  if ([71, 73, 75, 77].includes(code)) return "Snowy";
  if ([80, 81, 82].includes(code)) return "Rain Showers";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Weather Update";
}

function getWeatherIcon(code) {
  if (code === 0) return "☀️";
  if (code === 1 || code === 2) return "🌤️";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫️";
  if ([51, 53, 55, 56, 57].includes(code)) return "🌦️";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "🌧️";
  if ([71, 73, 75, 77].includes(code)) return "❄️";
  if ([95, 96, 99].includes(code)) return "⛈️";
  return "🌤️";
}

function CurrentWeather({ weatherData }) {
  if (!weatherData) {
    return (
      <section className="current-weather">
        <h2>Search for a city to see its weather</h2>
      </section>
    );
  }

  const { location, weather } = weatherData;
  const current = weather.current;
  const daily = weather.daily;

  const condition = getWeatherCondition(current.weather_code);
  const icon = getWeatherIcon(current.weather_code);

  const date = new Date(daily.time[0] + "T12:00:00");

  return (
    <section className="current-weather">
      <div className="weather-top">
        <div>
          <h1>{location.name}</h1>
          <p>
            {date.toLocaleDateString("en-US", {
              weekday: "long",
              day: "numeric",
              month: "long",
              year: "numeric"
            })}
          </p>
        </div>

        <div className="weather-icon">{icon}</div>
      </div>

      <div className="temperature">
        <h2>{Math.round(current.temperature_2m)}°</h2>

        <div className="weather-description">
          <h3>{condition}</h3>
          <p>Feels like {Math.round(current.apparent_temperature)}°</p>
          <p>
            H: {Math.round(daily.temperature_2m_max[0])}°
            {" "}L: {Math.round(daily.temperature_2m_min[0])}°
          </p>
        </div>
      </div>

      <div className="sun-info">
        <div>
          <span>SUNRISE</span>
          <h3>{daily.sunrise[0].split("T")[1].slice(0, 5)}</h3>
        </div>

        <div>
          <span>SUNSET</span>
          <h3>{daily.sunset[0].split("T")[1].slice(0, 5)}</h3>
        </div>

        <div>
          <span>CHANCE OF RAIN</span>
          <h3>{daily.precipitation_probability_max[0]}%</h3>
        </div>
      </div>
    </section>
  );
}

export default CurrentWeather;