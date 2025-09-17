import React, { useState } from "react";
import "./Weather.css";
import { FaSearch } from "react-icons/fa";
import clear_icon from "./assets/clear.png";
import cloud_icon from "./assets/cloud.png";
import drizzle_icon from "./assets/drizzle.png";
import rain_icon from "./assets/rain.png";
import snow_icon from "./assets/snow.png";
import wind_icon from "./assets/wind.png";
import humidity_icon from "./assets/humidity.png";

function Weather() {
  const [city, setCity] = useState("");
  // const [cityname, setCityname] = useState("Cairo");
  // const [tempicon, setTempicon] = useState(clear_icon);
  // const [condition, setCondition] = useState("Clear");
  // const [deg, setDeg] = useState(20);
  // const [humidity, setHumidity] = useState(91);
  // const [windspeed, setWindspeed] = useState(3.6);
  const [cityname, setCityname] = useState();
  const [tempicon, setTempicon] = useState();
  const [condition, setCondition] = useState();
  const [deg, setDeg] = useState();
  const [humidity, setHumidity] = useState();
  const [windspeed, setWindspeed] = useState();
  const getCity = (event) => {
    setCity(event.target.value);
  };
  console.log(city);
  //base url
  const baseUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=d8b4cfd21966d309b4fc321882f21e10&units=metric`;
  console.log(baseUrl);
  //fetch data
  const fetchData = async () => {
    try {
      const response = await fetch(baseUrl);
      console.log(response);
      const res = await response.json();
      console.log(res.weather[0].main);
      console.log(res.wind.speed);
      console.log(res.main.humidity);
      console.log(res.main.temp);
      let degc = Math.floor(res.main.temp);
      console.log(degc);
      let temperatureicon = "";
      const weatherMain = res.weather[0].main;
      if (weatherMain === "Clear") {
        temperatureicon = clear_icon;
      } else if (weatherMain === "Clouds") {
        temperatureicon = cloud_icon;
      } else if (weatherMain === "Drizzle") {
        temperatureicon = drizzle_icon;
      } else if (weatherMain === "Rain") {
        temperatureicon = rain_icon;
      } else if (weatherMain === "Snow") {
        temperatureicon = snow_icon;
      }
      console.log(temperatureicon);
      setTempicon(temperatureicon);
      setCityname(city);
      setCondition(res.weather[0].main);
      setDeg(degc);
      setHumidity(res.main.humidity);
      setWindspeed(res.wind.speed);
    } catch (error) {
      alert("Enter a valid city name");
    }
  };
  return (
    <div className="d-flex flex-column min-vh-100 justify-content-center align-items-center bg-light">
      <h1 id="global" className="text-center  my-5">
        Global Weather at Your Fingertips!
      </h1>
      <div
        style={{ height: "40rem" }}
        className="border rounded-4 p-5 shadow-lg bg-dark text-center"
      >
        <div className="d-flex justify-content-around">
          <input
            onChange={(e) => getCity(e)}
            className="form-control"
            type="text"
            placeholder="Search"
          />
          <button
            onClick={fetchData}
            className="btn rounded-circle mx-2 border bg-white"
          >
            <FaSearch />
          </button>
        </div>
        {cityname && (
          <div>
            <img
              style={{ width: "150px", margin: "30px" }}
              className="weather-icon"
              src={tempicon}
              alt=""
            />
            <p id="temperature" className="text-white">
              {deg}°C
            </p>
            <p id="location" className="text-white">
              {cityname}
            </p>
            <p className="small text-white">{condition}</p>
            <div className="weather-data">
              <div className="col">
                <img src={humidity_icon} alt="" />
                <div>
                  <p>{humidity}%</p>
                  <span>Humidity</span>
                </div>
              </div>
              <div className="col">
                <img src={wind_icon} alt="" />
                <div>
                  <p>{windspeed}Km/h</p>
                  <span>Windspeed</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Weather;
