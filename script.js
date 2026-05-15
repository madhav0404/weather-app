
const apiKey = "3fc67ebe404d53286653b53c5bb80bef";
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiUrl + city + `&appid=${apiKey}`);

    if (!response.ok) {

        document.querySelector(".error").style.display = "block";

        document.querySelector(".weather").style.display = "none";

        return;
    }
    else {
        var data = await response.json();

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°c";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + " km/h";
        document.querySelector(".condition").innerHTML = data.weather[0].main;
        searchBox.value = "";


        let card = document.querySelector(".card");

        if (data.weather[0].main == "Clouds") {

            weatherIcon.src = "Images/clouds.png";

            card.className = "card cloud-weather";
        }
        else if (data.weather[0].main == "Clear") {

            weatherIcon.src = "Images/clear.png";

            card.className = "card clear-weather";
        }
        else if (data.weather[0].main == "Rain") {

            weatherIcon.src = "Images/rain.png";

            card.className = "card rain-weather";
        }
        else if (data.weather[0].main == "Drizzle") {
            weatherIcon.src = "images/drizzle.png"
        }
        else if (data.weather[0].main == "Mist") {

            weatherIcon.src = "Images/mist.png";

            card.className = "card mist-weather";
        }

        document.querySelector(".weather").style.display = "block";
        document.querySelector(".error").style.display = "none";

    }

}
searchBtn.addEventListener("click", () => {
    if (searchBox.value !== "") {

        checkWeather(searchBox.value);
    }
});

/* ENTER KEY SEARCH */

searchBox.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        if (searchBox.value !== "") {

            checkWeather(searchBox.value);
        }
    }

});
