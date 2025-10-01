import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";
import { FaUsers, FaChartLine } from "react-icons/fa";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

export default function Dashboard() {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const targetUsers = 200;

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setCurrentUser(JSON.parse(stored));
  }, []);

  useEffect(() => {
    if (currentUser && (currentUser.role === "admin" || currentUser.role === "super admin")) {
      api.get("/users").then((res) => setUsers(res.data));
    }
  }, [currentUser]);

  const growth = targetUsers > 0 ? (users.length / targetUsers) * 100 : 0;
  const growthStr = `${growth.toFixed(1)}%`;
  const growthColor = growth >= 50 ? "#2e7d32" : "#d32f2f";

  const getPerformanceAlerts = () => {
    const alerts = [];
    if (growth >= 100) alerts.push("🎉 Target achieved! User growth is 100%+");
    else if (growth >= 70) alerts.push("📈 Growth is strong (70%+), keep it up!");
    else if (growth >= 40) alerts.push("⚠️ Growth is moderate (40%+), consider boosting engagement.");
    else alerts.push("🚨 Growth is low (<40%), urgent action needed!");

    if (users.length === 0) alerts.push("🚨 No users in the system! Please onboard users.");
    else if (users.length < 50) alerts.push(`⚠️ Only ${users.length} users — below expectations.`);
    else alerts.push(`✅ Healthy user base: ${users.length} active users.`);
    return alerts;
  };

  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="dashboard-main">
        <Navbar />

        {/* Welcome Section */}
        <div className="dashboard-section welcome-section">
          <h2>Welcome to the Dashboard 👋</h2>
          <p>This is your hub for managing data, viewing reports, and analytics.</p>
        </div>

        {/* Quick Stats */}
        <div className="dashboard-section">
          <h3>Quick Stats</h3>
          <div className="stats-cards">
            <div className="stat-card">
              <FaUsers size={32} color="#1976d2" />
              <div>
                <h4>Total Users</h4>
                <p>{users.length}</p>
              </div>
            </div>

            <div className="stat-card">
              <FaChartLine size={32} color={growthColor} />
              <div>
                <h4>Growth</h4>
                <p style={{ color: growthColor }}>{growthStr}</p>
                <small>Target: {targetUsers} users</small>
              </div>
            </div>
          </div>
        </div>

        {/* Growth Chart */}
        <div className="dashboard-section">
          <h3>📊 Growth vs Target</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <LineChart
                data={[
                  { name: "Target", growth: 100 },
                  { name: "Current", growth },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis domain={[0, 120]} tickFormatter={(v) => `${v}%`} />
                <Tooltip formatter={(v) => `${v.toFixed(1)}%`} />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="growth"
                  stroke="#ef4444"
                  strokeWidth={3}
                  dot={{ r: 6 }}
                  activeDot={{ r: 8, stroke: "#f87171", strokeWidth: 2 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Performance Alerts */}
        <div className="dashboard-section">
          <h3>🔔 Performance Notifications</h3>
          <ul className="alerts-list">
            {getPerformanceAlerts().map((alert, i) => (
              <li
                key={i}
                className={`alert-item ${
                  alert.includes("🚨")
                    ? "alert-danger"
                    : alert.includes("⚠️")
                    ? "alert-warning"
                    : alert.includes("📈")
                    ? "alert-info"
                    : "alert-success"
                }`}
              >
                {alert}
              </li>
            ))}
          </ul>
        </div>

        {/* User List */}
        {currentUser &&
          (currentUser.role === "admin" || currentUser.role === "super admin") && (
            <div className="dashboard-section">
              <h3>👥 User List</h3>
              <table className="user-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((u) => (
                    <tr key={u._id}>
                      <td>{u.name}</td>
                      <td>{u.email}</td>
                      <td>{u.role}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

        {/* Footer */}
        <footer className="dashboard-footer">
          &copy; {new Date().getFullYear()} My Admin Dashboard | All Rights Reserved
        </footer>
      </div>

      {/* Internal Responsive & Interactive CSS */}
      <style>{`
        .dashboard-container {
          display: flex;
          flex-wrap: wrap;
        }
        .dashboard-main {
          flex-grow: 1;
          min-height: 100vh;
          background-color: #f5f7fa;
          padding: 20px;
          transition: all 0.3s ease;
        }
        .dashboard-section {
          background: #fff;
          padding: 20px;
          margin-bottom: 20px;
          border-radius: 12px;
          box-shadow: 0 4px 12px rgba(0,0,0,0.08);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .dashboard-section:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 20px rgba(0,0,0,0.12);
        }
        .welcome-section h2 { color: #1e293b; margin-bottom: 10px; }
        .welcome-section p { color: #555; }
        .stats-cards {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }
        .stat-card {
          flex: 1;
          min-width: 220px;
          display: flex;
          align-items: center;
          gap: 15px;
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .stat-card:hover {
          transform: translateY(-5px) scale(1.02);
          box-shadow: 0 8px 20px rgba(0,0,0,0.18);
        }
        .stat-card h4 { margin: 0; color: #333; font-weight: 600; }
        .stat-card p { margin: 5px 0 0; font-size: 22px; font-weight: bold; transition: color 0.3s; }
        .chart-container {
          background: #fff;
          padding: 20px;
          border-radius: 12px;
          box-shadow: 0 2px 8px rgba(0,0,0,0.06);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .chart-container:hover { transform: translateY(-3px); box-shadow: 0 6px 16px rgba(0,0,0,0.12); }
        .alerts-list { padding-left: 20px; }
        .alert-item { margin-bottom: 10px; font-weight: 500; transition: transform 0.2s; }
        .alert-item:hover { transform: scale(1.02); }
        .alert-danger { color: #d32f2f; font-weight: bold; }
        .alert-warning { color: #ed6c02; }
        .alert-info { color: #1976d2; }
        .alert-success { color: #2e7d32; }
        .user-table { width: 100%; border-collapse: collapse; }
        .user-table th, .user-table td { padding: 12px; border-bottom: 1px solid #eee; text-align: left; transition: background 0.2s; }
        .user-table tr:hover { background: #f3f4f6; }
        .dashboard-footer {
          text-align: center;
          padding: 15px;
          background: #1e293b;
          color: #fff;
          margin-top: 20px;
          border-radius: 10px;
          transition: background 0.3s;
        }
        .dashboard-footer:hover { background: #111827; }
        @media (max-width: 768px) {
          .stats-cards { flex-direction: column; }
        }
      `}</style>
    </div>
  );
}
