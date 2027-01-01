// Weather information for different weather codes

const weatherCodes = {
    0: { label: "Clear Sky", icon: "☀️" },
    1: { label: "Mainly Clear", icon: "🌤️" },
    2: { label: "Partly Cloudy", icon: "⛅" },
    3: { label: "Overcast", icon: "☁️" },
    45: { label: "Fog", icon: "🌫️" },
    48: { label: "Depositing Rime Fog", icon: "🌫️" },
    51: { label: "Light Drizzle", icon: "🌦️" },
    53: { label: "Moderate Drizzle", icon: "🌦️" },
    55: { label: "Dense Drizzle", icon: "🌧️" },
    61: { label: "Slight Rain", icon: "🌧️" },
    63: { label: "Moderate Rain", icon: "🌧️" },
    65: { label: "Heavy Rain", icon: "🌧️" },
    71: { label: "Slight Snow", icon: "❄️" },
    73: { label: "Moderate Snow", icon: "❄️" },
    75: { label: "Heavy Snow", icon: "❄️" },
    80: { label: "Rain Showers", icon: "🌦️" },
    81: { label: "Moderate Showers", icon: "🌧️" },
    82: { label: "Violent Showers", icon: "⛈️" },
    95: { label: "Thunderstorm", icon: "⛈️" },
    96: { label: "Thunderstorm with Hail", icon: "⛈️" },
    99: { label: "Heavy Thunderstorm", icon: "⛈️" }
};


// Getting HTML elements

const form = document.getElementById("form");
const cityInput = document.getElementById("city");
const searchBtn = document.getElementById("searchBtn");
const status = document.getElementById("status");
const weatherSection = document.getElementById("weatherSection");


// Function to find city

async function findCity(name) {

    const url =
        "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" +
        encodeURIComponent(name);

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("The search service is not responding.");
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
        throw new Error("City not found. Please enter a valid city.");
    }

    const city = data.results[0];

    return {
        name: city.name,
        country: city.country,
        lat: city.latitude,
        lon: city.longitude
    };
}


// Function to fetch weather

async function getWeather(lat, lon) {

    const url =
        "https://api.open-meteo.com/v1/forecast?latitude=" +
        lat +
        "&longitude=" +
        lon +
        "&current=temperature_2m,weather_code" +
        "&daily=weather_code,temperature_2m_max,temperature_2m_min" +
        "&forecast_days=5&timezone=auto";

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not load the weather forecast.");
    }

    return await response.json();
}


// Function to display current weather

function displayCurrentWeather(city, weather) {

    const current = weather.current;
    const daily = weather.daily;

    const condition = weatherCodes[current.weather_code] ||
        { label: "Unknown", icon: "🌡️" };

    document.getElementById("cityName").textContent =
        city.name + ", " + city.country;

    document.getElementById("currentDate").textContent =
        new Date().toLocaleDateString("en-IN", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric"
        });

    document.getElementById("currentIcon").textContent =
        condition.icon;

    document.getElementById("temperature").textContent =
        Math.round(current.temperature_2m) + "°C";

    document.getElementById("weatherCondition").textContent =
        condition.label;

    document.getElementById("maxTemp").textContent =
        Math.round(daily.temperature_2m_max[0]) + "°C";

    document.getElementById("minTemp").textContent =
        Math.round(daily.temperature_2m_min[0]) + "°C";
}


// Function to display five-day forecast

function displayForecast(weather) {

    const forecast = document.getElementById("forecast");

    forecast.replaceChildren();

    const daily = weather.daily;

    for (let i = 0; i < daily.time.length; i++) {

        const date = new Date(daily.time[i] + "T12:00:00");

        const condition = weatherCodes[daily.weather_code[i]] ||
            { label: "Unknown", icon: "🌡️" };

        const card = document.createElement("div");
        card.className = "forecast-card";

        const day = document.createElement("h3");
        day.textContent = date.toLocaleDateString("en-IN", {
            weekday: "short",
            day: "numeric"
        });

        const icon = document.createElement("div");
        icon.className = "icon";
        icon.textContent = condition.icon;

        const label = document.createElement("p");
        label.textContent = condition.label;

        const max = document.createElement("p");
        max.textContent =
            "Max: " + Math.round(daily.temperature_2m_max[i]) + "°C";

        const min = document.createElement("p");
        min.textContent =
            "Min: " + Math.round(daily.temperature_2m_min[i]) + "°C";

        card.append(day, icon, label, max, min);

        forecast.appendChild(card);
    }
}


// Main search function

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    const name = cityInput.value.trim();

    if (!name) {
        status.textContent = "Please enter a city name.";
        weatherSection.classList.add("hidden");
        return;
    }

    searchBtn.disabled = true;
    status.textContent = "Loading weather information...";
    weatherSection.classList.add("hidden");

    try {

        const city = await findCity(name);

        const weather = await getWeather(city.lat, city.lon);

        displayCurrentWeather(city, weather);

        displayForecast(weather);

        weatherSection.classList.remove("hidden");

        status.textContent = "Weather updated successfully!";

        // Remember last searched city

        localStorage.setItem("lastCity", name);

    } catch (error) {

        status.textContent = error instanceof TypeError
            ? "Network problem. Please check your internet connection."
            : error.message;

    } finally {

        searchBtn.disabled = false;

    }

});


// Load last searched city

window.addEventListener("DOMContentLoaded", function () {

    const lastCity = localStorage.getItem("lastCity");

    if (lastCity) {
        cityInput.value = lastCity;
        form.requestSubmit();
    }

});