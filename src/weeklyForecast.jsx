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

function WeeklyForecast({ weatherData }) {
  if (!weatherData) return null;

  const daily = weatherData.weather.daily;

  const forecast = daily.time.map((date, index) => ({
    day:
      index === 0
        ? "Today"
        : new Date(date + "T12:00:00").toLocaleDateString("en-US", {
            weekday: "short",
          }),
    icon: getWeatherIcon(daily.weather_code[index]),
    low: Math.round(daily.temperature_2m_min[index]),
    high: Math.round(daily.temperature_2m_max[index]),
  }));

  const lowestTemperature = Math.min(
    ...forecast.map((item) => item.low)
  );

  const highestTemperature = Math.max(
    ...forecast.map((item) => item.high)
  );

  const temperatureRange = highestTemperature - lowestTemperature || 1;

  return (
    <section className="weekly-card">
      <h3 className="section-title">
        7-DAY FORECAST
      </h3>

      <div className="weekly-list">
        {forecast.map((item, index) => (
          <div className="forecast-row" key={index}>
            <span className="forecast-day">
              {item.day}
            </span>

            <span className="forecast-icon">
              {item.icon}
            </span>

            <span className="forecast-low">
              {item.low}°
            </span>

            <div className="temperature-bar">
              <div
                className="temperature-range"
                style={{
                  left: `${((item.low - lowestTemperature) / temperatureRange) * 100}%`,
                  width: `${((item.high - item.low) / temperatureRange) * 100}%`,
                }}
              ></div>
            </div>

            <span className="forecast-high">
              {item.high}°
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WeeklyForecast;