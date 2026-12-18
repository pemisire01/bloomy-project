import { useState} from "react";

import Navbar from "./navbar";
import CurrentWeather from "./CurrentWeather";
import HourlyForecast from "./HourlyForecast";
import WeatherDetails from "./WeatherDetails";
import WeeklyForecast from "./weeklyForecast";
import SearchBar from "./SearchBar";

import { getWeather } from "./services/weatherApi";


function App() {
  const [city, setCity] = useState("");
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  async function handleSearch() {
    if (!city.trim()) {
      setError("please enter a city name.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const data = await getWeather(city);
      setWeatherData(data);
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
    } finally {
      setLoading(false);
    }
    }
  
  
  return (
    <div className="app"><Navbar/>
    <SearchBar
        city={city}
        setCity={setCity}
        onSearch={handleSearch}
        loading={loading}
      />

      {error && <p className="search-error">{error}</p>}

      {weatherData && (

        <div className="search-result">
          <h3>
            Weather found for {weatherData.location.name}
          </h3>
          <p>
            Temperature: {weatherData.weather.current.temperature_2m}°C
          </p>
    </div>
      )}
    

      
      <CurrentWeather weatherData={weatherData}/>
      <HourlyForecast weatherData={weatherData} />
      <WeatherDetails weatherData={weatherData} />
      <WeeklyForecast weatherData={weatherData} />
      {/* <SearchBar /> */}

    </div>
  );
}

export default App;
