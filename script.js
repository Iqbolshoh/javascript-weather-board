// Your own OpenWeatherMap key goes here, in your local copy only. Never commit a real key.
const API_KEY = "YOUR_API_KEY";

function showMessage(result, text) {
  result.textContent = text;
}

async function getWeather() {
  const city = document.getElementById("city").value.trim();
  const result = document.getElementById("result");

  if (!city) {
    showMessage(result, "✏️ Please enter a city name.");
    return;
  }

  if (!API_KEY || API_KEY === "YOUR_API_KEY") {
    showMessage(result, "🔑 No API key set. Add your OpenWeatherMap key in script.js to search.");
    return;
  }

  showMessage(result, "⏳ Loading...");

  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${encodeURIComponent(API_KEY)}`
    );
    const data = await res.json();

    if (res.ok && Number(data.cod) === 200) {
      result.replaceChildren();
      const name = document.createElement("h2");
      name.textContent = `📍 ${data.name}`;
      const temp = document.createElement("h1");
      temp.textContent = `${Math.round(data.main.temp)}°C`;
      const desc = document.createElement("p");
      desc.textContent = data.weather[0].description;
      result.append(name, temp, desc);
    } else if (res.status === 401) {
      showMessage(result, "🔑 The API key was rejected. Check the key in script.js.");
    } else if (res.status === 404) {
      showMessage(result, "❌ City not found");
    } else {
      showMessage(result, "⚠️ The weather service returned an error. Please try again.");
    }
  } catch (error) {
    showMessage(result, "📡 Could not reach the weather service. Check your connection.");
  }
}

document.getElementById("search-form").addEventListener("submit", (event) => {
  event.preventDefault();
  getWeather();
});
