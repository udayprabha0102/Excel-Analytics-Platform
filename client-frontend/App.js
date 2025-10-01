import React, { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import DashboardPage from "./pages/DashboardPage";
import UsersPage from "./pages/UsersPage";
import HistoryPage from "./pages/HistoryPage";

export default function App() {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [sidebarOpen, setSidebarOpen] = useState(!isMobile);

  // Handle screen resize
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarOpen(false);
      } else {
        setSidebarOpen(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <Router>
      <div style={{ display: "flex" }}>
        {/* Sidebar */}
        <div
          style={{
            position: isMobile ? "fixed" : "fixed",
            top: 0,
            left: sidebarOpen ? 0 : isMobile ? "-220px" : 0,
            width: 220,
            height: "100vh",
            backgroundColor: "#1e293b",
            transition: "left 0.3s ease",
            zIndex: 1000,
          }}
        >
          <Sidebar />
        </div>

        {/* Main Content */}
        <div
          style={{
            marginLeft: !isMobile && sidebarOpen ? 220 : 0,
            flex: 1,
            minHeight: "100vh",
            background: "#f9fafb",
            transition: "margin-left 0.3s ease",
          }}
        >
          {/* Navbar */}
          <Navbar onMenuClick={() => setSidebarOpen((prev) => !prev)} />

          {/* Pages */}
          <div style={{ padding: "20px" }}>
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/users" element={<UsersPage />} />
              <Route path="/history" element={<HistoryPage />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
}
