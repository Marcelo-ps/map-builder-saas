import { MapContainer, TileLayer, GeoJSON, Marker } from "react-leaflet";
import { useState } from "react";

export default function MapEditor() {
  const [geojson, setGeojson] = useState(null);
  const [markers, setMarkers] = useState([]);

  const handleMapClick = (e) => {
    setMarkers([...markers, e.latlng]);
  };

  return (
    <div className="flex h-screen">
      
      {/* Painel esquerdo */}
      <div className="w-80 bg-gray-900 text-white p-4">
        <h2 className="text-xl font-bold">Map Builder</h2>

        <input
          type="file"
          onChange={(e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = () => setGeojson(JSON.parse(reader.result));
            reader.readAsText(file);
          }}
        />

        <p className="mt-4">Markers: {markers.length}</p>
      </div>

      {/* Mapa */}
      <MapContainer
        center={[-7.1, -36.5]}
        zoom={7}
        className="flex-1"
        whenCreated={(map) => {
          map.on("click", handleMapClick);
        }}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {geojson && <GeoJSON data={geojson} />}

        {markers.map((pos, i) => (
          <Marker key={i} position={pos} />
        ))}
      </MapContainer>
    </div>
  );
}