import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";

function MapSection({ weatherData }) {
  const lat = weatherData?.coord?.lat;
  const lon = weatherData?.coord?.lon;
  const city = weatherData?.name;

  if (!lat || !lon) {
    return (
      <div className="card">
        <h2>Map</h2>
        <div className="map-placeholder">
          <p>Search a city or use your location to view the map.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card">
      <h2>Map</h2>
      <div className="map-wrapper">
        <MapContainer
          center={[lat, lon]}
          zoom={10}
          scrollWheelZoom={true}
          style={{ height: "300px", width: "100%", borderRadius: "16px" }}
        >
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={[lat, lon]}>
            <Popup>{city}</Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}

export default MapSection;