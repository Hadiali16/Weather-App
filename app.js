// Selectors
const select = document.querySelector("select");
const Live = document.querySelector(".live");
const Max = document.querySelector(".max");
const Min = document.querySelector(".min");
const Avg = document.querySelector(".avg");
const Status = document.querySelector(".status");
const forecastContainer = document.querySelector(".forecast");

// Build URL for each city
function getBaseUrl(city) {
    let lat, lon;

    if (city === "sialkot") {
        lat = 32.4927; lon = 74.5313;
    } else if (city === "karachi") {
        lat = 24.8608; lon = 67.0104;
    } else if (city === "lahore") {
        lat = 31.558; lon = 74.3507;
    } else if (city === "islamabad") {
        lat = 33.6844; lon = 73.0479;
    } else if (city === "rawalpindi") {
        lat = 33.6007; lon = 73.0679;
    } else if (city === "faisalabad") {
        lat = 31.418; lon = 73.0791;
    } else if (city === "multan") {
        lat = 30.1575; lon = 71.5249;
    } else if (city === "peshawar") {
        lat = 34.0151; lon = 71.5249;
    } else if (city === "quetta") {
        lat = 30.1798; lon = 66.975;
    } else if (city === "gujranwala") {
        lat = 32.1877; lon = 74.1945;
    }

    return `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&forecast_days=7&timezone=Asia%2FKarachi`;
}

// Default text while loading
Live.innerText = "Loading...";
Max.innerText = "Loading...";
Min.innerText = "Loading...";
Avg.innerText = "Loading...";
Status.innerText = "Loading...";

// Fetch and display data
const getData = async (url) => {
    let response = await fetch(url);
    let data = await response.json();

    // Today’s data
    let now = data.current_weather.temperature;
    let max = data.daily.temperature_2m_max[0];
    let min = data.daily.temperature_2m_min[0];
    let avg = (max + min) / 2;
    let code = data.daily.weathercode[0];

    // Weather status
    let finalVal = "";
    if (code === 0) finalVal = "Clear sky";
    else if (code === 1) finalVal = "Mainly clear";
    else if (code === 2) finalVal = "Partly cloudy";
    else if (code === 3) finalVal = "Cloudy";
    else if (code === 45 || code === 48) finalVal = "Fog";
    else if (code >= 51 && code <= 57) finalVal = "Drizzle";
    else if (code >= 61 && code <= 67) finalVal = "Rain";
    else if (code >= 71 && code <= 77) finalVal = "Snowfall";
    else if (code >= 80 && code <= 82) finalVal = "Rain showers";
    else if (code === 95) finalVal = "Thunderstorm";
    else if (code === 96 || code === 99) finalVal = "Thunderstorm with hail";
    else finalVal = "Unknown";

    // Update DOM
    Live.innerText = now + "°";
    Max.innerText = "Maximum " + max + "°";
    Min.innerText = "Minimum " + min + "°";
    Avg.innerText = "Average " + avg.toFixed(1) + "°";
    Status.innerText = finalVal;

    // 7-day forecast
    forecastContainer.innerHTML = "";
    for (let i = 0; i < 7; i++) {
        let dMax = data.daily.temperature_2m_max[i];
        let dMin = data.daily.temperature_2m_min[i];
        let dAvg = (dMax + dMin) / 2;
        let dCode = data.daily.weathercode[i];

        let dVal = "";
        if (dCode === 0) dVal = "Clear sky";
        else if (dCode === 1) dVal = "Mainly clear";
        else if (dCode === 2) dVal = "Partly cloudy";
        else if (dCode === 3) dVal = "Cloudy";
        else if (dCode === 45 || dCode === 48) dVal = "Fog";
        else if (dCode >= 51 && dCode <= 57) dVal = "Drizzle";
        else if (dCode >= 61 && dCode <= 67) dVal = "Rain";
        else if (dCode >= 71 && dCode <= 77) dVal = "Snowfall";
        else if (dCode >= 80 && dCode <= 82) dVal = "Rain showers";
        else if (dCode === 95) dVal = "Thunderstorm";
        else if (dCode === 96 || dCode === 99) dVal = "Thunderstorm with hail";
        else dVal = "Unknown";

        let card = document.createElement("div");
        card.classList.add("card");
        card.innerHTML = `
          <h4>${data.daily.time[i]}</h4>
          <p>Max: ${dMax}°</p>
          <p>Min: ${dMin}°</p>
          <p>Avg: ${dAvg.toFixed(1)}°</p>
          <p>${dVal}</p>
        `;
        forecastContainer.append(card);
    }
};

// Run once with default city
getData(getBaseUrl("sialkot"));

// Change on dropdown
select.addEventListener("change", () => {
    const city = select.value;
    const url = getBaseUrl(city);
    getData(url);
});
