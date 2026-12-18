const BASE_URL = "https://api.open-meteo.com/v1";

export async function getWeather(city) {
  // First, find the city coordinates
  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
  );

  if (!geoResponse.ok) {
    throw new Error("Unable to search for this city.");
  }

  const geoData = await geoResponse.json();

  if (!geoData.results || geoData.results.length === 0) {
    throw new Error("City not found. Try another city.");
  }

  const location = geoData.results[0];

  // Get weather using the coordinates
  const weatherResponse = await fetch(
    `${BASE_URL}/forecast?latitude=${location.latitude}&longitude=${location.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_probability_max&timezone=auto&forecast_days=7`
  );

  if (!weatherResponse.ok) {
    throw new Error("Unable to get weather information.");
  }

  const weatherData = await weatherResponse.json();

  return {
    location,
    weather: weatherData,
  };
}