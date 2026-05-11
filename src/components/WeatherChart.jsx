import { useState } from "react";

import { getWeather } from "../services/weatherService";

import WeatherChart from "./WeatherChart";

function Weather() {

  const [city, setCity] = useState("");

  const [weather, setWeather] = useState(null);

  const fetchWeather = async () => {

    try {

      const data = await getWeather(city);

      setWeather(data);

    }

    catch (err) {

      alert("Error Fetching Weather");

    }

  };

  return (

    <div>

      <h1>Weather Application</h1>

      <input
        type="text"
        placeholder="Enter City"

        value={city}

        onChange={(e) =>
          setCity(e.target.value)
        }
      />

      <button onClick={fetchWeather}>
        Get Weather
      </button>

      {
        weather && (

          <div>

            <h2>City : {city}</h2>

            <h3>
              Temperature :
              {weather.temperature}
            </h3>

            <h3>
              Wind :
              {weather.wind}
            </h3>

            <h3>
              Description :
              {weather.description}
            </h3>

            <WeatherChart />

          </div>

        )
      }

    </div>

  );
}

export default Weather;