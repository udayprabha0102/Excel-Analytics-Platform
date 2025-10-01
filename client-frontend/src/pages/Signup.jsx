import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Signup() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "user", 
  });
  const [msg, setMsg] = useState("");
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();

    try {
      // Send to backend Express API
      const res = await api.post("/auth/signup", form);

      setMsg("✅ Registered! Redirecting to login...");
      if (res.data.user) {
        localStorage.setItem("user", JSON.stringify(res.data.user));
      }
      setTimeout(() => nav("/login"), 1500);
    } catch (err) {
      console.error(err);
      setMsg(err.response?.data?.msg || "⚠️ Error creating user");
    }
  };

  return (
    <div>
      
      <style>{`
        .signup-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          background: linear-gradient(135deg, #ffecd2, #fcb69f);
        }
        .signup-card {
          background: #fff;
          padding: 2rem;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
          width: 380px;
          text-align: center;
          animation: fadeIn 0.8s ease-in-out;
        }
        .signup-card h3 {
          margin-bottom: 1.5rem;
          color: #333;
        }
        .signup-card input, .signup-card select {
          width: 100%;
          padding: 10px;
          margin: 8px 0;
          border: 1px solid #ccc;
          border-radius: 8px;
          font-size: 14px;
          transition: border 0.3s ease, box-shadow 0.3s ease;
        }
        .signup-card input:focus, .signup-card select:focus {
          border-color: #ff7e5f;
          box-shadow: 0 0 6px rgba(255,126,95,0.5);
          outline: none;
        }
        .signup-card button {
          width: 100%;
          padding: 10px;
          background: linear-gradient(90deg, #ff7e5f, #feb47b);
          color: white;
          border: none;
          border-radius: 8px;
          font-size: 16px;
          cursor: pointer;
          transition: transform 0.2s ease, opacity 0.3s ease;
        }
        .signup-card button:hover {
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
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(-20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div className="signup-container">
        <div className="signup-card">
          <h3>Signup</h3>
          {msg && <div className="alert alert-info">{msg}</div>}
          <form onSubmit={submit}>
            <input
              placeholder="Full Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
            <input
              placeholder="Email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              required
            />
            {/* Role selector */}
            <select
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
              required
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
              <option value="super admin">Super Admin</option>
            </select>
            <button type="submit">Signup</button>
          </form>
        </div>
      </div>
    </div>
  );
}
