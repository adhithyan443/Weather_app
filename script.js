const cityInput = document.getElementById("cityInput")
const searchBtn = document.getElementById("searchBtn")

const cityName = document.getElementById("cityName")
const temperature = document.getElementById("temperature")
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");

const API_KEY = "993a2c8c232e66f1e373e6c5d770c97d";

searchBtn.addEventListener("click", () => {

    const city = cityInput.value;

    getWeather(city);

});

async function getWeather(city) {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    const response = await fetch(url)

    const data = await response.json();
    console.log(data)

    cityName.textContent = data.name;

    temperature.textContent = `${data.main.temp}°C`;

    condition.textContent = data.weather[0].main;

    humidity.textContent = `${data.main.humidity}%`;

    wind.textContent = `${data.wind.speed} km/h`;
}