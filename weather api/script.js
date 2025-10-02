const apiKey = "b159e1fc299449a496985634250210";

async function getWeather() {
    const city = document.getElementById('cityInput').value.trim();
    const weatherBox = document.getElementById('weatherResult');
    const forecastBox = document.getElementById('forecastResult');

    weatherBox.innerHTML = '';
    forecastBox.innerHTML = '';

    if (city === "") {
        alert("Please enter a city name.");
        return;
    }

    const url = `https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=5`;

    try {
        const response = await fetch(url);
        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();
        const current = data.current;
        const forecast = data.forecast.forecastday;

        // Current Weather
        weatherBox.innerHTML = `
            <h2>${data.location.name}, ${data.location.country}</h2>
            <img src="https:${current.condition.icon}" alt="${current.condition.text}">
            <p><strong>Condition:</strong> ${current.condition.text}</p>
            <p><strong>Temperature:</strong> ${current.temp_c}°C</p>
            <p><strong>Humidity:</strong> ${current.humidity}%</p>
            <p><strong>Wind:</strong> ${current.wind_kph} kph</p>
        `;

        // 5-Day Forecast
        forecast.forEach(day => {
            const date = new Date(day.date);
            const weekday = date.toLocaleDateString('en-US', { weekday: 'short' });

            forecastBox.innerHTML += `
                <div class="forecast-day">
                    <h4>${weekday}</h4>
                    <img src="https:${day.day.condition.icon}" alt="${day.day.condition.text}">
                    <p>${day.day.avgtemp_c}°C</p>
                    <p>${day.day.condition.text}</p>
                </div>
            `;
        });

    } catch (error) {
        weatherBox.innerHTML = `<p style="color: red;">${error.message}</p>`;
    }
}
