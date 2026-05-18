import { useEffect } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { data } from "./data/dataset";
import { getStreetCoords } from "./utils/geocode";

function App() {
  useEffect(() => {
    const map = L.map("map").setView([36.7213, -4.4214], 16);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: "&copy; OpenStreetMap contributors",
    }).addTo(map);

    async function drawRoutes() {
      // Recorremos cada cofradía
      for (const procesion of data) {
        const coords = [];

        // Convertimos calles → coordenadas
        for (const step of procesion.route) {
          const c = await getStreetCoords(step.street);

          if (c) coords.push(c);
        }

        // Dibujar línea
        if (coords.length > 1) {
          L.polyline(coords, {
            color: getRandomColor(),
            weight: 4,
          }).addTo(map);
        }
      }
    }

    drawRoutes();

    return () => map.remove();
  }, []);

  return <div id="map" style={{ height: "100vh", width: "100vw" }} />;
}

// colores diferentes por procesión
function getRandomColor() {
  const colors = ["red", "blue", "green", "purple", "orange"];
  return colors[Math.floor(Math.random() * colors.length)];
}

export default App;