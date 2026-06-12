// Days of the week
const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

// Mapping weather conditions to icons
const weatherIcons = {
  Sunny: "../../static/images/sun.png",
  Clear: "../../static/images/sun.png",
  Cloudy: "../../static/images/cloudy.png",
  Rain: "../../static/images/rain.png",
  Snow: "../../static/images/snow.png",
  Thunderstorm: "../../static/images/storm.png",
  Overcast: "../../static/images/stratuscumulus.png",
  "Partially cloudy": "../../static/images/cloudy.png",
};

// Cache duration (30 minutes)
const CACHE_DURATION = 30 * 60 * 1000;

// Try loading from cache
let cachedData = JSON.parse(
  window.localStorage.getItem("weatherData") || "null"
);
if (cachedData && Date.now() - cachedData.timestamp < CACHE_DURATION) {
  console.log("Using cached weather data");
  document.querySelector("span.city").textContent = cachedData.data.address;
  renderWeather(cachedData.data);
} else {
  window.localStorage.removeItem("weatherData");
  // Fallback to geolocation or Beirut
  navigator.geolocation.getCurrentPosition(
    ({ coords }) => fetchWeatherDataByCoords(coords.latitude, coords.longitude),
    () => fetchWeatherDataByCity("Beirut")
  );
}

// ---------------------- Functions ----------------------

/**
 * Update date and weather forecast
 */
function currentDate(response) {
  const now = new Date();
  const dayIndex = now.getDay();

  // Current day and time
  document.querySelector("#day").textContent = days[dayIndex];
  document.querySelector("#time").textContent = `${now.getHours()} : ${now
    .getMinutes()
    .toString()
    .padStart(2, "0")}`;

  // Next days forecast
  const daysOfWeek = document.getElementsByClassName("dayOfWeek");
  for (let i = 1; i <= daysOfWeek.length; i++) {
    const nextDay = days[(dayIndex + i) % 7];
    const innerDiv = daysOfWeek[i - 1].querySelector(".row > .col-12");
    innerDiv.textContent = nextDay;
  }

  if (response) {
    for (let i = 0; i < 5; i++) {
      const condition = response.days[i].conditions.split(",")[0];
      const iconSrc = weatherIcons[condition] || "../../static/images/sun.png";
      const dayDiv = daysOfWeek[i].querySelector(".col-12 img");
      const dayTemp = daysOfWeek[i].querySelector(".col-12 .day-temp");
      const nightTemp = daysOfWeek[i].querySelector(".col-12 .night-temp");

      dayDiv.src = iconSrc;
      dayTemp.textContent = `${response.days[i].tempmax}°/`;
      nightTemp.textContent = `${response.days[i].tempmin}°`;
    }
  }
}

/**
 * Render current weather
 */
function renderWeather(data) {
  currentDate(data);
  console.log(data);
  const condition = data.days[0].conditions.split(",")[0];
  document.querySelector("span.current-weather img").src =
    weatherIcons[condition] || "../../static/images/sun.png";
  document.querySelector("span.temp").textContent = data.days[0].temp;
  document.querySelector("span.humidity").textContent = data.days[0].humidity;
  document.querySelector("span.wind-speed").textContent =
    data.days[0].windspeed;
  document.querySelector("span.precipitation").textContent =
    data.days[0].precip;
}

/**
 * Fetch weather data by city
 */
async function fetchWeatherDataByCity(city) {
  try {
    const response = await fetch("/weather/get_weather_by_city", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ city }),
    });

    if (response.status !== 200) throw new Error(response.statusText);
    weatherResponse = await response.json();
    window.localStorage.setItem(
      "weatherData",
      JSON.stringify({
        data: weatherResponse,
        timestamp: Date.now(),
      })
    );
    document.querySelector("span.city").textContent = weatherResponse .address;

    renderWeather(weatherResponse);
  } catch (error) {
    alert("Failed to fetch weather data. Please try again.");
    console.error(error);
  }
}

/**
 * Fetch weather data by coordinates
 */
async function fetchWeatherDataByCoords(lat, long) {
  try {
    const response = await fetch("/weather/get_weather_by_coords", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lat: lat, long: long }),
    });

    if (response.status !== 200) throw new Error(response.statusText);
    weatherData = await response.json();
    renderWeather(weatherData);
    const city_response = await fetch("/weather/get_city_name", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ lat: lat, lon: long }),
    });
    if (city_response.status !== 200) {
      throw new Error(city_response.statusText);
    }
    let cityName = await city_response.json();
    document.querySelector("span.city").textContent = cityName.cityName;
  } catch (error) {
    alert("Failed to fetch weather data. Please try again.",error);
    console.error(error);
  }
}

// ---------------------- Event Listeners ----------------------

document.querySelector("#search-button").addEventListener("click", () => {
  const city = document.querySelector("#search-input").value.trim();
  if (!city) {
    alert("Please enter a city name.");
    return;
  }
  fetchWeatherDataByCity(city);
});

// Initialize with just the date/time (no data yet)
currentDate(null);
