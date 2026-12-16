const citySelect = document.getElementById("city");
const daysBox = document.getElementById("days");
const forecastBtn = document.getElementById("forecast-btn");
const statusText = document.getElementById("status");
const results = document.getElementById("results");




async function getForecast() {
  const url = `https://api.open-meteo.com/v1/forecast?${citySelect.value}&daily=temperature_2m_max,precipitation_probability_max&temperature_unit=fahrenheit&timezone=auto&forecast_days=${daysBox.value}`;
  console.log("asking for: ", url);

  try {
    results.textContent = "";
    statusText.textContent = "Loading the forecast...";

    const response = await fetch(url);
    if (!response.ok) {
      statusText.textContent = `Couldn't get that forecast (status ${response.status}). Pick 1 to 16 days.`;
      return;
    }

    const data = await response.json();

    for (let i = 0; i < data.daily.time.length; i++) {
      const item = document.createElement("li");
      item.className = "list-group-item";
      item.textContent = `Date: ${data.daily.time[i]} High temp: ${data.daily.temperature_2m_max[i]}°F, Precipitation: ${data.daily.precipitation_probability_max[i]}% chance of rain`;
      results.appendChild(item);
    }

    statusText.textContent = `${data.daily.time.length}-day forecast`;
  } catch (error) {
    console.log(error);
    statusText.textContent = "Can't reach the weather server. Check your internet and try again.";
  }
}

forecastBtn.addEventListener("click", getForecast);
