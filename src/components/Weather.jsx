import { useState } from "react";

// 🌤 Weather code → icon mapper
const getWeatherIcon = (code) => {
  if (code === 0) return "☀️";
  if (code === 1 || code === 2) return "🌤";
  if (code === 3) return "☁️";
  if (code === 45 || code === 48) return "🌫";
  if (code >= 51 && code <= 57) return "🌦";
  if (code >= 61 && code <= 67) return "🌧";
  if (code >= 71 && code <= 77) return "❄️";
  if (code >= 80 && code <= 82) return "🌦";
  if (code === 95) return "⛈";
  if (code >= 96 && code <= 99) return "🌩";
  return "❓";
};

export default function Weather() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const getWeather = async () => {
    try {
      setError("");
      setWeather(null);

      if (!city) {
        setError("Please enter city name");
        return;
      }

      // 1️⃣ City → lat/lon (FREE)
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1`
      );
      const geoData = await geoRes.json();

      if (!geoData.results) {
        setError("City not found");
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // 2️⃣ Weather data (FREE)
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        city: `${name}, ${country}`,
        temperature: weatherData.current_weather.temperature,
        windspeed: weatherData.current_weather.windspeed,
        code: weatherData.current_weather.weathercode,
      });
    } catch {
      setError("Failed to fetch weather");
    }
  };

  return (
    <div className="weather-box">
      <h2>🌤 Weather App</h2>

      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="result">
          <h3>{weather.city}</h3>
          <h1 style={{ fontSize: "48px" }}>
            {getWeatherIcon(weather.code)}
          </h1>
          <p>🌡 Temperature: {weather.temperature} °C</p>
          <p>🌬 Wind Speed: {weather.windspeed} km/h</p>
        </div>
      )}
    </div>
  );
}
