import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./Login";
import Home from "./Home";
import Booking from "./Booking";

export default function App() {
  const [logged, setLogged] = useState(false);

  useEffect(() => {
    const u = localStorage.getItem("loggedUser");
    setLogged(!!u);
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={logged ? <Navigate to="/home" /> : <Login setLogged={setLogged} />}
        />
        <Route
          path="/home"
          element={logged ? <Home setLogged={setLogged} /> : <Navigate to="/" />}
        />
        <Route
          path="/booking"
          element={logged ? <Booking /> : <Navigate to="/" />}
        />
        <Route path="*" element={<Navigate to={logged ? "/home" : "/"} />} />
      </Routes>
    </BrowserRouter>
  );
}
