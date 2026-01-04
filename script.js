// ===============================
// Weather Dashboard - script.js
// ===============================

// Weather API Key
const API_KEY = "ae48e25db90f486491c123847260401";

// DOM Elements
const searchBtn = document.getElementById("searchBtn");
const searchInput = document.getElementById("searchInput");

// -------------------------------
// Event Listeners
// -------------------------------
searchBtn.addEventListener("click", () => {
  const city = searchInput.value.trim();
  if (!city) {
    alert("Please enter a city name");
    return;
  }
  getWeather(city);
});

searchInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    searchBtn.click();
  }
});

// -------------------------------
// Fetch Weather Data
// -------------------------------
function getWeather(city) {
  const encodedCity = encodeURIComponent(city);

  const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${encodedCity}&aqi=yes`;

  fetch(url)
    .then((response) => {
      // Network-level check
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then((data) => {
      console.log("Weather API response:", data);

      // ✅ STRONG validation (IMPORTANT)
      if (
        !data ||
        !data.location ||
        !data.current ||
        !data.current.condition
      ) {
        alert("City not found or API issue. Please try again.");
        return;
      }

      updateUI(data);
    })
    .catch((error) => {
      console.error("Fetch Error:", error);
      alert("Unable to fetch weather data. Please try again later.");
    });
}

// -------------------------------
// Update UI
// -------------------------------
function updateUI(data) {
  const tempEl = document.getElementById("temp");
  const conditionEl = document.getElementById("condition");
  const iconEl = document.getElementById("icon");
  const dayEl = document.getElementById("day");
  const dateEl = document.getElementById("date");

  // Safety check (prevents JS crash)
  if (!tempEl || !conditionEl || !iconEl || !dayEl || !dateEl) {
    console.error("One or more DOM elements not found");
    return;
  }

  tempEl.textContent = `${data.current.temp_c}°C`;
  conditionEl.textContent = data.current.condition.text;
  iconEl.src = `https:${data.current.condition.icon}`;

  const localDate = new Date(data.location.localtime);

  dayEl.textContent = localDate.toLocaleDateString("en-US", {
    weekday: "long",
  });

  dateEl.textContent = localDate.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
  });
}
