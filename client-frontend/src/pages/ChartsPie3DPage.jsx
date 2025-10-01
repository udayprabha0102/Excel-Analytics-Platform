import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ChartPie3DInteractive from "../components/ChartPie3DInteractive";
import api from "../services/api";

export default function ChartsPie3DPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flexGrow: 1, padding: 20 }}>
        <Navbar />
        <h2>Interactive 3D Pie Chart</h2>
        <ChartPie3DInteractive users={users} />
      </div>
    </div>
  );
}
