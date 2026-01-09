import { useState } from "react";
import "./App.css";

const API_KEY = "60bf664116e923e95e24a3e1c12d6d1f";

function App() {
  const [city, setCity] = useState("");
  const [temp, setTemp] = useState("");
  const [desc, setDesc] = useState("");
  const [humidity, setHumidity] = useState("");
  const [wind, setWind] = useState("");
  const [icon, setIcon] = useState("🌍");

  const getWeatherIcon = (description) => {
    const text = description.toLowerCase();

    if (text.includes("rain")) return "🌧️";
    if (text.includes("cloud")) return "☁️";
    if (text.includes("clear")) return "☀️";
    if (text.includes("snow")) return "❄️";
    if (text.includes("storm") || text.includes("thunder")) return "⛈️";

    return "🌫️";
  };

  const getWeather = () => {
    if (!city) {
      alert("Please enter a city name");
      return;
    }

    fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
    )
      .then((res) => res.json())
      .then((data) => {
        setTemp(`${data.main.temp} °C`);
        setDesc(data.weather[0].description);
        setHumidity(`${data.main.humidity}%`);
        setWind(`${data.wind.speed} m/s`);
        setIcon(getWeatherIcon(data.weather[0].description));
      })
      .catch(() => {
        alert("City not found");
      });
  };

  const getLocationWeather = () => {
    if (!navigator.geolocation) {
      alert("Geolocation not supported");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        fetch(
          `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
        )
          .then((res) => res.json())
          .then((data) => {
            setCity(data.name);
            setTemp(`${data.main.temp} °C`);
            setDesc(data.weather[0].description);
            setHumidity(`${data.main.humidity}%`);
            setWind(`${data.wind.speed} m/s`);
            setIcon(getWeatherIcon(data.weather[0].description));
          });
      },
      () => {
        alert("Location permission denied");
      }
    );
  };

  return (
    <div className="app">
      <div className="card">
        <h1>Weather App 🌦️</h1>

        <input
          type="text"
          placeholder="Enter city name"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <div className="buttons">
          <button onClick={getWeather}>Get Weather</button>
          <button onClick={getLocationWeather}>Use My Location 📍</button>
        </div>

        <div className="weather">
          <div style={{ fontSize: "60px" }}>{icon}</div>
          <p>🌡️ {temp}</p>
          <p>☁️ {desc}</p>
          <p>💧 {humidity}</p>
          <p>🍃 {wind}</p>
        </div>
      </div>
    </div>
  );
}

export default App;
