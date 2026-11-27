const apiKey = "87df7012821f57d4c014468812cd938e"; // your API key

function getWeather() {
    const city = document.getElementById("city").value;
    const weatherInfo = document.getElementById("weatherInfo");

    if (city === "") {
        weatherInfo.innerHTML = "⚠️ Please enter a city name";
        return;
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            console.log(data); // DEBUG

            if (data.cod === 404) {
                weatherInfo.innerHTML = "❌ City not found";
            } else {
                weatherInfo.innerHTML = `
                    <h3>${data.name}</h3>
                    <p>🌡️ Temperature: ${data.main.temp} °C</p>
                    <p>☁️ Weather: ${data.weather[0].description}</p>
                    <p>💧 Humidity: ${data.main.humidity}%</p>
                    <p>💨 Wind Speed: ${data.wind.speed} m/s</p>
                `;
            }
        })
        .catch(error => {
            console.error(error);
            weatherInfo.innerHTML = "⚠️ Error fetching data";
        });
}