import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import { useCities } from "../contexts/CityContext.jsx";
import { useMap ,useMapEvent} from "react-leaflet/hooks";

import styles from "./Map.module.css";

function Map() {

  const { cities } = useCities();

  const [searchParams] = useSearchParams();

  // Still there is a bug here, if the user navigates to the map page without any search params, the map will crash because the lat and lng will be NaN. We need to handle this case.
  const mapLng = Number(searchParams.get("lng"));
  const mapLat = Number(searchParams.get("lat"));

  console.log("mapLat", mapLat);
  console.log("mapLng", mapLng);

  // const [mapPosition, setMapPosition] = useState([mapLat, mapLng]);
  const [mapPosition,setMapPosition] = useState([40, 0]);

  useEffect(() => {
    if (mapLat && mapLng) setMapPosition([mapLat, mapLng]);
  }, [mapLat, mapLng]);

  return (
    <div className={styles.mapContainer}>
      <MapContainer
        center={mapPosition}
        zoom={13}
        scrollWheelZoom={true}
        className={styles.map}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.fr/hot/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {cities.map((city) => (
          <Marker
            position={[city.position.lat, city.position.lng]}
            key={city.id}
          >
            <Popup>
              A pretty CSS3 popup. <br /> Easily customizable.
            </Popup>
          </Marker>
        ))}
        <ChangeCenter position={mapPosition} />
        <DetectMapClick/>
      </MapContainer>
    </div>
  );
}

function ChangeCenter({ position }) {
  const map = useMap();
  map.setView(position);
  return null;
}


function DetectMapClick() {
  const navigate = useNavigate();


  useMapEvent({
    click: e=>{
      console.log(e);
      navigate(`form?=${e.latlng.lat}&lng=${e.latlng.lng}`);}
  })
}

export default Map;
