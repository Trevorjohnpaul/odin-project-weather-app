
const searchForm = document.querySelector("#search-form");
const locationInput = document.querySelector("#location-input");
const statusDisplay = document.querySelector("#status");
const errorDisplay = document.querySelector("#error-message");
const locationDisplay = document.querySelector("#location");
const temperatureDisplay = document.querySelector("#temperature");
const conditionsDisplay = document.querySelector("#conditions");
const humidityDisplay = document.querySelector("#humidity");
const windSpeedDisplay = document.querySelector("#wind-speed");
const unitToggle = document.querySelector("#unit-toggle");

let currentWeather = null;
let isCelsius = true;

function displayWeather(weather) {
  currentWeather = weather;

  locationDisplay.textContent = weather.location;
  conditionsDisplay.textContent = weather.conditions;
  humidityDisplay.textContent = `Humidity: ${weather.humidity}%`;
  windSpeedDisplay.textContent = `Wind: ${weather.windSpeed} km/h`;

  displayTemperature();
}

function displayTemperature() {
  let temperature = currentWeather.temperature;
  let unit = "°C";

  if (!isCelsius) {
    temperature = (temperature * 9) / 5 + 32;
    unit = "°F";
  }

  temperatureDisplay.textContent = `${temperature.toFixed(1)} ${unit}`;

  unitToggle.textContent = isCelsius
    ? "Switch to °F"
    : "Switch to °C";
}

searchForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const location = locationInput.value.trim();

  if (!location) return;

  statusDisplay.textContent = "Loading weather...";
  errorDisplay.textContent = "";

  try {
    const weather = await getWeather(location);

    displayWeather(weather);

    statusDisplay.textContent = "";
  } catch (error) {
    statusDisplay.textContent = "";
    errorDisplay.textContent =
      "Could not find weather for this location. Please try again.";
  }
});