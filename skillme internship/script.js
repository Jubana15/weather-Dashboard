const searchBtn = document.querySelector("button");
const cityInput = document.querySelector("input");

async function getWeather() {
    const city = cityInput.value.trim();

    if (!city) {
        alert("Please enter a city name!");
        return;
    }

    try {
        const geoURL = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

        const geoResponse = await fetch(geoURL);
        const geoData = await geoResponse.json();

        if (!geoData.results) {
            alert("City not found!");
            return;
        }

        const place = geoData.results[0];

        const weatherURL = `https://api.open-meteo.com/v1/forecast?latitude=${place.latitude}&longitude=${place.longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code`;

        const weatherResponse = await fetch(weatherURL);
        const weatherData = await weatherResponse.json();

        document.getElementById("city").textContent = place.name;
        document.getElementById("temperature").textContent =
            weatherData.current.temperature_2m + "°C";
        document.getElementById("condition").textContent =
            "Weather code: " + weatherData.current.weather_code;
        document.getElementById("wind").textContent =
            "Wind Speed: " + weatherData.current.wind_speed_10m + " km/h";
        document.getElementById("humidity").textContent =
            "Humidity: " + weatherData.current.relative_humidity_2m + "%";

    } catch (error) {
        alert("Unable to fetch weather. Please try again.");
        console.error(error);
    }
}

searchBtn.addEventListener("click", getWeather);