import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ChartBar3D from "../components/ChartBar3D";
import api from "../services/api";

export default function Charts3DPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        <div className="navbar-wrapper">
          <Navbar />
        </div>
        <div className="content-container">
          <h3>🧊 3D Charts</h3>
          <ChartBar3D users={users} />
        </div>
      </div>
    </div>
  );
}
