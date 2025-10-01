import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ChartPie2D from "../components/ChartPie2D";
import api from "../services/api";

export default function ChartsPie2DPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    api.get("/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flexGrow: 1, padding: 20 }}>
        <Navbar />
        <h2>2D Charts</h2>
        <ChartPie2D users={users} />
      </div>
    </div>
  );
}
