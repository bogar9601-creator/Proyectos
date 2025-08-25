// === Fecha y hora en vivo ===
function updateClock() {
  const now = new Date();
  
  // Fecha en formato largo
  document.getElementById("date").textContent =
    now.toLocaleDateString("es-ES", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    });
  
  // Hora en vivo
  document.getElementById("time").textContent =
    now.toLocaleTimeString("es-ES", { hour12: false });
}

setInterval(updateClock, 1000);
updateClock();

// === Ubicación por IP ===
async function getLocation() {
  try {
    const response = await fetch("https://ipapi.co/json/");
    const data = await response.json();
    const location = `${data.city}, ${data.region}, ${data.country_name}`;
    document.getElementById("location").textContent = location;
  } catch (error) {
    document.getElementById("location").textContent = "No se pudo obtener la ubicación";
  }
}

getLocation();

