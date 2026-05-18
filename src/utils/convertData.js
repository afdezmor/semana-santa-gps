import { streetCoords } from "../data/streetCoords";

export function convertData(dataset) {
  return dataset.map((cofradia) => ({
    name: cofradia.name,
    route: cofradia.route
      .map((step) => ({
        ...step,
        coords: streetCoords[step.street],
      }))
      .filter((step) => step.coords), // evita calles sin coords
  }));
}