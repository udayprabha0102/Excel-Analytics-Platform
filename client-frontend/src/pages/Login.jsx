import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../services/api";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

const submit = async (e) => {
  e.preventDefault();
  try {
    const res = await api.post("/auth/login", { email, password }); 

    // Save token + user
    localStorage.setItem("token", res.data.token);
    localStorage.setItem("user", JSON.stringify(res.data.user));

    setMsg("✅ Login successful! Redirecting...");
    setTimeout(() => navigate("/dashboard"), 1500);
  } catch (err) {
    console.error("Login error:", err.response?.data || err.message);
    setMsg("⚠️ Invalid email or password");
  }
};


  return (
    <div>
      <style>{`
        .login-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(135deg, #89f7fe, #66a6ff);
        }
        .login-card {
          background: #fff;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          width: 360px;
          text-align: center;
          animation: fadeIn 0.8s ease-in-out;
        }
        .login-card h3 {
          margin-bottom: 1.5rem;
          color: #333;
        }
        .login-card input {
          width: 100%;
          padding: 10px;
          margin: 8px 0;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
          transition: border 0.3s ease, box-shadow 0.3s ease;
        }
        .login-card input:focus {
          border-color: #66a6ff;
          box-shadow: 0 0 6px rgba(102,166,255,0.5);
          outline: none;
        }
        .login-card button {
          width: 100%;
          padding: 10px;
          background: linear-gradient(90deg, #66a6ff, #89f7fe);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: transform 0.2s ease, opacity 0.3s ease;
        }
        .login-card button:hover {
          transform: scale(1.05);
          opacity: 0.9;
        }
        .alert {
          margin-bottom: 10px;
          padding: 8px;
          border-radius: 6px;
          font-size: 14px;
        }
        .alert-info {
          background: #e3f2fd;
          color: #0d47a1;
        }
        .signup-link {
          margin-top: 1rem;
          display: block;
          font-size: 14px;
          color: #333;
        }
        .signup-link a {
          color: #66a6ff;
          text-decoration: none;
          font-weight: bold;
        }
        .signup-link a:hover {
          text-decoration: underline;
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="login-container">
        <div className="login-card">
          <h3>Login</h3>
          {msg && <div className="alert alert-info">{msg}</div>}
          <form onSubmit={submit}>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Login</button>
          </form>

          <div className="signup-link">
            Don't have an account? <Link to="/signup">Signup</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
