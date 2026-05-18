const cache = {};

/**
 * Convierte nombre de calle → coordenadas usando OpenStreetMap
 */
export async function getStreetCoords(street) {
  if (!street) return null;

  // Cache local (evita peticiones repetidas)
  if (cache[street]) return cache[street];

  try {
    const query = encodeURIComponent(`${street} Málaga`);

    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${query}`
    );

    const data = await res.json();

    if (!data || data.length === 0) return null;

    const coords = [
      parseFloat(data[0].lat),
      parseFloat(data[0].lon),
    ];

    cache[street] = coords;

    return coords;
  } catch (err) {
    console.error("Error geocoding:", street, err);
    return null;
  }
}