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

function HourlyForecast({ weatherData }) {
  if (!weatherData) return null;

  const hourly = weatherData.weather.hourly;

  const currentHour = new Date(
    weatherData.weather.current.time
  ).getHours();

  const hours = hourly.time
    .map((time, index) => ({
      time,
      temp: hourly.temperature_2m[index],
      icon: getWeatherIcon(hourly.weather_code[index]),
    }))
    .filter((hour) => new Date(hour.time).getHours() >= currentHour)
    .slice(0, 6);

  return (
    <section className="hourly-card">
      <h3 className="section-title">
        HOURLY FORECAST
      </h3>

      <div className="hourly-list">
        {hours.map((hour, index) => (
          <div className="hour-item" key={index}>
            <p>
              {index === 0
                ? "Now"
                : new Date(hour.time).toLocaleTimeString("en-US", {
                    hour: "numeric",
                    hour12: true,
                  })}
            </p>

            <span className="hour-icon">
              {hour.icon}
            </span>

            <h3>{Math.round(hour.temp)}°</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default HourlyForecast;