import React from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import "./Map.css";

// custom marker icon (public CDN)
const markerIcon = new L.Icon({
  iconUrl: "https://cdn-icons-png.flaticon.com/512/684/684908.png",
  iconSize: [30, 30],
  iconAnchor: [15, 30],
  popupAnchor: [0, -28],
});

// Center: Trường Đại học Mỏ - Địa chất (HUMG)
const HUMG = [21.072222, 105.773611];

// Các quán bida quanh HUMG (tọa độ đã điều chỉnh sát khu vực trường)
const bidaShops = [
  { name: "Bida Diamond (Khu E)", lat: 21.073060, lng: 105.773900, addr: "Khu E, HUMG area" },
  { name: "Bida 86",                  lat: 21.071900, lng: 105.773200, addr: "Gần sảnh chính" },
  { name: "King Star Billiards",      lat: 21.073700, lng: 105.775200, addr: "Đường Lê Văn Hiến" },
  { name: "Billiards Zone",           lat: 21.070850, lng: 105.774800, addr: "Ngõ phía Tây trường" },
  { name: "SK Billiards Center",      lat: 21.074900, lng: 105.772900, addr: "Đường nhỏ phía Bắc" },
  { name: "Lucky Shot Bida",          lat: 21.071300, lng: 105.776100, addr: "Khu vực Cổ Nhuế" }
];

export default function Map() {
  return (
    <div style={{ height: "100%", width: "100%", display: "flex", justifyContent: "center" }}>
      {/* MapContainer đưa vào một div khung để map được căn giữa */}
      <div style={{ width: "900px", maxWidth: "95vw", height: "520px", borderRadius: 12, overflow: "hidden", boxShadow: "0 8px 30px rgba(0,0,0,0.15)" }}>
        <MapContainer center={HUMG} zoom={16} style={{ height: "100%", width: "100%" }}>
          <TileLayer
            attribution='&copy; OpenStreetMap contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* Marker trường */}
          <Marker position={HUMG} icon={markerIcon}>
            <Popup>
              <strong>🎓 Trường Đại học Mỏ - Địa chất (HUMG)</strong>
              <div className="small">Số 18 Phố Viên, Đức Thắng, Bắc Từ Liêm, Hà Nội</div>
              <div className="small">Tọa độ: 21.072222, 105.773611</div>
            </Popup>
          </Marker>

          {/* Marker các quán bida */}
          {bidaShops.map((s, i) => (
            <Marker key={i} position={[s.lat, s.lng]} icon={markerIcon}>
              <Popup>
                <strong>🎱 {s.name}</strong>
                <div className="small">{s.addr}</div>
                <div className="small">Tọa độ: {s.lat.toFixed(6)}, {s.lng.toFixed(6)}</div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
