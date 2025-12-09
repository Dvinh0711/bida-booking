import Map from "./Map";
import "./Home.css";
import { useNavigate } from "react-router-dom";

export default function Home({ setLogged }) {
  const nav = useNavigate();

  const logout = () => setLogged(false);

  return (
    <div className="homeWrapper">

      <div className="topBar">
        <h2>Bản đồ bida quanh HUMG</h2>

        <div className="topBtns">
          <button className="bookBtn" onClick={() => nav("/booking")}>
            Đặt bàn
          </button>

          <button className="logoutBtn" onClick={logout}>
            Đăng xuất
          </button>
        </div>
      </div>

      <div className="mapContainer">
        <Map />
      </div>
    </div>
  );
}
