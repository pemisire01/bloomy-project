function getUVDescription(value) {
  if (value <= 2) return "Low";
  if (value <= 5) return "Moderate";
  if (value <= 7) return "High";
  if (value <= 10) return "Very High";
  return "Extreme";
}

function WeatherDetails({ weatherData }) {
  if (!weatherData) return null;

  const current = weatherData.weather.current;
  const daily = weatherData.weather.daily;

  const uv = daily.uv_index_max[0];
  const humidity = current.relative_humidity_2m;
  const wind = current.wind_speed_10m;

  const details = [
    {
      title: "UV INDEX",
      value: uv,
      icon: "☀️",
      description: getUVDescription(uv),
    },
    {
      title: "HUMIDITY",
      value: `${humidity}%`,
      icon: "💧",
      description: "Current humidity",
    },
    {
      title: "WIND",
      value: Math.round(wind),
      unit: "km/h",
      icon: "💨",
      description: "Wind speed",
    },
  ];

  return (
    <section className="weather-details">
      {details.map((detail, index) => (
        <div className="detail-card" key={index}>
          <div className="detail-header">
            <span>{detail.title}</span>
            <span className="detail-icon">
              {detail.icon}
            </span>
          </div>

          <h2>
            {detail.value}
            <small>{detail.unit}</small>
          </h2>

          <p>{detail.description}</p>
        </div>
      ))}
    </section>
  );
}

export default WeatherDetails;