import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import axios from "axios";
import "./App.css";

function ChangeView({ center }) {
  const map = useMap();
  map.setView(center, 13);
  return null;
}

function App() {
  const [search, setSearch] = useState(""); 
  const [center, setCenter] = useState([9.9312, 76.2673]); // default Kochi
  const [cafes, setCafes] = useState([]);

  // Detect user location on load
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setCenter([latitude, longitude]);
        },
        (err) => console.error("Location permission denied or unavailable", err)
      );
    }
  }, []);

  // Fetch cafes whenever center changes
  useEffect(() => {
    const [lat, lon] = center;
    const delta = 0.02; // bounding box size
    const bbox = [lat - delta, lon - delta, lat + delta, lon + delta];
    const query = `
      [out:json];
      node["amenity"="cafe"](${bbox.join(",")});
      out;
    `;
    axios
      .get(`https://overpass-api.de/api/interpreter?data=${encodeURIComponent(query)}`)
      .then((res) => setCafes(res.data.elements))
      .catch((err) => console.error(err));
  }, [center]);

  // Handle search by city/area
  const handleSearch = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.get(
        `https://nominatim.openstreetmap.org/search?format=json&q=${search}`
      );
      if (res.data.length > 0) {
        const { lat, lon } = res.data[0];
        setCenter([parseFloat(lat), parseFloat(lon)]);
      } else {
        alert("Location not found!");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <form onSubmit={handleSearch} style={{ margin: "10px" }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Enter city or area"
          style={{ padding: "5px", width: "250px" }}
        />
        <button type="submit" style={{ padding: "5px 10px", marginLeft: "5px" }}>
          Search
        </button>
      </form>

      <MapContainer center={center} zoom={13} className="leaflet-container">
        <ChangeView center={center} />
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        {cafes.map((cafe) => (
          <Marker key={cafe.id} position={[cafe.lat, cafe.lon]}>
            <Popup>{cafe.tags.name || "Unnamed Cafe"}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

export default App;
import Login from "./components/Login";

function App() {
  const [user, setUser] = useState(null);

  return (
    <div className="app">
      {!user ? <Login onLogin={()=>setUser(true)} /> : <MainApp />} 
    </div>
  );
}