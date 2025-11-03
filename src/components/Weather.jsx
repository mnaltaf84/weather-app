import React, { useState } from 'react'
import "./Weather.css"
import { TiWeatherPartlySunny } from "react-icons/ti";

export default function Weather() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [error, setError] = useState("");
    const apiKey = import.meta.env.VITE_APP_APIKEY;
    const currentTemp = weather?.main?.temp - 273.15 ;
    const exactTemp = currentTemp.toFixed(2);

    // Function for input field to get city weather
    const handleCityName = (e)=>{
        setCity(e.target.value);
    };

    const handleFetchWeather = async()=>{
    if (!city) return;
    try {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}`);
        if(!response.ok){
            throw new Error("City Not Found");
        }
    const data = await response.json();
    setWeather(data);
    setError("");
    } catch (error) {
        setError(error.message); 
        setWeather(null);
    }
    };

  return (
    <div className="weather-container">

      <div className="weather-card">
        <h2>Weather App</h2>
        <h2><TiWeatherPartlySunny size={100} /></h2>
        <input className="weather-input" type="text" value={city} onChange={handleCityName} />
        <button className="weather-button" onClick={handleFetchWeather}>Get</button>

      <div className="weather-error">{error}</div>
      <h4>{weather &&(<div><h4 className="weather-temp">{exactTemp} Celcius</h4>
      </div>
      )}
      </h4>
    </div>
    </div>
  )
}