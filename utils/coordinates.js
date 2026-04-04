const cityCoordinates = {
  "kanpur": { lat: 26.4499, lng: 80.3319 },
  "lucknow": { lat: 26.8467, lng: 80.9462 },
  "delhi": { lat: 28.6139, lng: 77.2090 },
  "noida": { lat: 28.5355, lng: 77.3910 },
  "agra": { lat: 27.1767, lng: 78.0081 }
};

const getCoordinates = (place) => {
  return cityCoordinates[place.toLowerCase()] || { lat: 0, lng: 0 };
};

module.exports = getCoordinates;