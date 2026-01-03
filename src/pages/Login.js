import { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = () => {
    const role = login(email, password);
    if (!role) return alert("Invalid Credentials");

    navigate(
      role === "admin"
        ? "/admin/dashboard"
        : "/customers/dashboard"
    );
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: 100 }}>
      <div style={{ border: "1px solid #ccc", padding: 20, width: 300 }}>
        <h3>Welcome to Restaurant Management App</h3>
        <h4>Login</h4>

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={handleLogin}>Login</button>
      </div>
    </div>
  );
}
