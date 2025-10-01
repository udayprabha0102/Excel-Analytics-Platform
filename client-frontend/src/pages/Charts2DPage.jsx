import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ChartBar2D from "../components/ChartBar2D";
import api from "../services/api";

export default function Charts2DPage() {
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
          <h3>📊 2D Charts</h3>
          <ChartBar2D users={users} />
        </div>
      </div>
    </div>
  );
}
