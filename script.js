const API_KEY = "ae48e25db90f486491c123847260401";

document.getElementById("searchBtn").addEventListener("click", () => {
  const city = document.getElementById("searchInput").value;
  if (city) getWeather(city);
});

function getWeather(city) {
  const url = `http://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=yes`;

  fetch(url)
    .then(res => res.json())
    .then(data => updateUI(data))
    .catch(() => alert("City not found"));
}

function updateUI(data) {
  document.getElementById("temp").textContent =
    data.current.temp_c + "°C";

  document.getElementById("condition").textContent =
    data.current.condition.text;

  document.getElementById("icon").src =
    "https:" + data.current.condition.icon;

  document.getElementById("day").textContent =
    new Date(data.location.localtime).toLocaleDateString("en-US", { weekday: "long" });

  document.getElementById("date").textContent =
    new Date(data.location.localtime).toLocaleDateString("en-US", { month: "long", day: "numeric" });
}
