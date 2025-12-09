import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function Login({ setLogged }) {
  const [isRegister, setIsRegister] = useState(false);
  const [accounts, setAccounts] = useState(() => {
    const saved = localStorage.getItem("accounts");
    return saved ? JSON.parse(saved) : [];
  });

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const register = () => {
    if (!username || !password) {
      alert("Nhập đầy đủ thông tin!");
      return;
    }

    const exists = accounts.find(acc => acc.username === username);
    if (exists) {
      alert("Tài khoản đã tồn tại!");
      return;
    }

    const newAcc = [...accounts, { username, password }];
    setAccounts(newAcc);
    localStorage.setItem("accounts", JSON.stringify(newAcc));
    alert("Đăng ký thành công!");
    setIsRegister(false);
  };

  const login = () => {
    const ok = accounts.find(acc => acc.username === username && acc.password === password);
    if (!ok) {
      alert("Sai tài khoản hoặc mật khẩu!");
      return;
    }

    localStorage.setItem("logged", "true");
    setLogged(true);
    navigate("/home");
  };

  return (
    <div className="loginBackground">
      <div className="loginBox">

        <h2>{isRegister ? "Đăng ký" : "Đăng nhập"}</h2>

        <input type="text" placeholder="Tên đăng nhập"
          onChange={e => setUsername(e.target.value)} />

        <input type="password" placeholder="Mật khẩu"
          onChange={e => setPassword(e.target.value)} />

        {isRegister ? (
          <button onClick={register}>Đăng ký</button>
        ) : (
          <button onClick={login}>Đăng nhập</button>
        )}

        <button className="toggleBtn" onClick={() => setIsRegister(!isRegister)}>
          {isRegister ? "Đã có tài khoản? Đăng nhập" : "Chưa có tài khoản? Đăng ký"}
        </button>
      </div>
    </div>
  );
}
