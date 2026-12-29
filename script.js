const API_KEY = "94f8885989f74816a4b142954260410";

const API_URL = "https://api.weatherapi.com/v1/current.json";

const locationInput = document.getElementById("locationInput");
const searchBtn = document.getElementById("searchBtn");

const message = document.getElementById("message");

const city = document.getElementById("city");
const country = document.getElementById("country");

const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");

const weatherIcon = document.getElementById("weatherIcon");

const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const updated = document.getElementById("updated");


// Search button
searchBtn.addEventListener("click", () => {

    const location = locationInput.value.trim();

    if (location === "") {

        message.textContent = "⚠️ Please enter a city name.";

        return;
    }

    getWeather(location);
});


// Press Enter to search
locationInput.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchBtn.click();
    }
});


// Weather function
async function getWeather(location) {

    message.textContent = "⏳ Loading weather...";

    try {

        const url =
            `${API_URL}?key=${API_KEY}&q=${encodeURIComponent(location)}&aqi=yes`;

        const response = await fetch(url);

        const data = await response.json();

        // API error
        if (!response.ok) {

            throw new Error(
                data.error?.message || "Unable to get weather."
            );
        }


        // Location information
        city.textContent = data.location.name;

        country.textContent =
            `${data.location.region}, ${data.location.country}`;


        // Current weather
        temperature.textContent =
            Math.round(data.current.temp_c);

        condition.textContent =
            data.current.condition.text;


        // Weather icon
        weatherIcon.src =
            "https:" + data.current.condition.icon;

        weatherIcon.alt =
            data.current.condition.text;


        // Extra details
        feelsLike.textContent =
            `${Math.round(data.current.feelslike_c)}°C`;

        humidity.textContent =
            `${data.current.humidity}%`;

        wind.textContent =
            `${data.current.wind_kph} km/h`;

        updated.textContent =
            data.current.last_updated;


        message.textContent = "✅ Weather updated successfully.";

    }

    catch (error) {

        message.textContent =
            "❌ " + error.message;

        city.textContent = "--";
        country.textContent = "--";

        temperature.textContent = "--";
        condition.textContent = "Location not found";

        weatherIcon.src = "";

        feelsLike.textContent = "--°C";
        humidity.textContent = "--%";
        wind.textContent = "-- km/h";
        updated.textContent = "--";
    }
}


// Load London when website opens
getWeather("London");