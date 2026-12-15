import { useState, useEffect } from "react"
import axios from "axios"

const api_key = import.meta.env.VITE_SOME_KEY

const Weather = ({ capital }) => {
  const [weather, setWeather] = useState(null)

  const hook = () => {
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${capital}&appid=${api_key}&units=metric`,
      )
      .then(response => {
        setWeather(response.data)
      })
  }

  useEffect(hook, [capital])

  if (weather === null) {
    return null
  }

  return (
    <div>
      <h2>Weather in {capital}</h2>
      <div>Temperature {weather.main.temp} Celsius</div>
      <img
        src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
        alt={weather.weather[0].description}
      />
      <div>Wind {weather.wind.speed} m/s</div>
    </div>
  )
}

export default Weather
