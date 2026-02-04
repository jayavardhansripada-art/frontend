import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";

export default function MapView() {
  const [reports, setReports] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/reports")
      .then((res) => res.json())
      .then(setReports);
  }, []);

  return (
    <div className="map">
      <MapContainer center={[20.5937, 78.9629]} zoom={5}>
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        {reports.map((r, i) => (
          <Marker key={i} position={[r.lat, r.lng]}>
            <Popup>
              <strong>{r.description}</strong>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}