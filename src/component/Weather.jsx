import React, { useEffect, useState } from "react";
import "./Weather.css";
import search_icon from "../assets/searchicon2.png";
import thunder_icon from "../assets/thunder1.avif"


const Weather = () => {
  const apiKey = import.meta.env.VITE_API_KEY;
  const [city, setCity] = useState("");
  const [data, setData] = useState(null);
  const [weatherType, setWeatherType] = useState("default"); // 🌈 new state

  const search = async (cityName) => {
    if (!cityName) return;
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`;
      const response = await fetch(url);
      const result = await response.json();
      setData(result);

      // 🌤 set background type
      if (result.weather && result.weather.length > 0) {
        const mainWeather = result.weather[0].main.toLowerCase();
        setWeatherType(mainWeather);
      }
    } catch (error) {
      console.error("Error fetching weather:", error);
    }
  };

  useEffect(() => {
    search("lahore");
  }, []);

  const handleKeyDown = (e) => {
    if (e.key === "Enter") search(city);
  };

  const handleClick = () => {
    search(city);
  };

  return (
    <div className={`Weather ${weatherType}`}>
      {/* 🔍 Search bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <img
          src={search_icon}
          alt="search"
          onClick={handleClick}
          style={{ cursor: "pointer" }}
        />
      </div>

      {/* ☁️ Weather Data */}
      {data && data.main ? (
        <div className="weather-info">
          <h2>
            {data.name}, {data.sys.country}
          </h2>

          {data.weather && data.weather.length > 0 && (
            <img
              src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
              alt={data.weather[0].description}
            />
          )}

          <h1>{Math.round(data.main.temp)}°C</h1>
          <p>{data.weather[0].description}</p>

          <div className="details">
            <p>Feels Like: {Math.round(data.main.feels_like)}°C</p>
            <p>Humidity: {data.main.humidity}%</p>
            <p>Wind Speed: {data.wind.speed} m/s</p>
            <p>Pressure: {data.main.pressure} hPa</p>
            <p>
              Min: {Math.round(data.main.temp_min)}°C | Max:{" "}
              {Math.round(data.main.temp_max)}°C
            </p>
          </div>
        </div>
      ) : (
        <p>Loading weather...</p>
      )}
    </div>
  );
};

export default Weather;

