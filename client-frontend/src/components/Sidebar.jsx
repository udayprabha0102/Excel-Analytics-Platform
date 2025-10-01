import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  MdMenu,
  MdDashboard,
  MdPeople,
  MdShowChart,
  MdAdminPanelSettings,
  MdExpandMore,
  MdExpandLess,
} from "react-icons/md";

export default function Sidebar({ isMobile, sidebarOpen, setSidebarOpen }) {
  const [openCharts, setOpenCharts] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setCurrentUser(JSON.parse(stored));
  }, []);

  const isAdmin =
    currentUser?.role === "admin" || currentUser?.role === "super admin";

  return (
    <nav
      style={{
        ...styles.sidebar,
        width: isMobile ? 200 : 220,
        transform: isMobile
          ? sidebarOpen
            ? "translateX(0)"
            : "translateX(-100%)"
          : "translateX(0)",
      }}
    >
      
      <ul style={styles.ul}>
        <li> 
          <Link to="" style={styles.link}> 
          <MdMenu size={24} /> 
          <span style={styles.text}>Menu</span> 
          </Link> </li>
        <li>
          <Link to="/dashboard" style={styles.link}>
            <MdDashboard size={24} />
            <span style={styles.text}>Dashboard</span>
          </Link>
        </li>

        <li>
          <Link to="/fileupload" style={styles.link}>
            <MdAdminPanelSettings size={24} />
            <span style={styles.text}>File Upload</span>
          </Link>
        </li>

        <li>
          <Link to="/history" style={styles.link}>
            <MdAdminPanelSettings size={24} />
            <span style={styles.text}>History</span>
          </Link>
        </li>

        {isAdmin && (
          <>
            <li>
              <Link to="/users" style={styles.link}>
                <MdPeople size={24} />
                <span style={styles.text}>Users</span>
              </Link>
            </li>

            <li onClick={() => setOpenCharts(!openCharts)}>
              <div style={{ ...styles.link, justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center" }}>
                  <MdShowChart size={24} />
                  <span style={styles.text}>Charts</span>
                </div>
                {openCharts ? <MdExpandLess /> : <MdExpandMore />}
              </div>
              {openCharts && (
                <ul style={styles.subUl}>
                  <li>
                    <Link to="/charts/2d" style={styles.subLink}>
                      📊 2D Bar
                    </Link>
                    <Link to="/charts/3d" style={styles.subLink}>
                      🧊 3D Bar
                    </Link>
                    
                  </li>
                  <li>
                   <Link to="/chartsPie/2d" style={styles.subLink}>
                      📊 2D Pie
                    </Link>
                    <Link to="/chartsPie/3d" style={styles.subLink}>
                      🧊 3D Pie
                    </Link>
                  </li>
                </ul>
              )}
            </li>

            <li>
              <Link to="/admin" style={styles.link}>
                <MdAdminPanelSettings size={24} />
                <span style={styles.text}>Admin Panel</span>
              </Link>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

const styles = {
  sidebar: {
    position: "fixed",
    top: 0,
    left: 0,
    bottom: 0,
    background: "#1e293b",
    color: "white",
    paddingTop: 20,
    transition: "transform 0.3s ease-in-out",
    zIndex: 1200,
    boxShadow: "2px 0 5px rgba(0,0,0,0.2)",
  },
  ul: { listStyle: "none", margin: 0, padding: 0, width: "100%" },
  link: {
    display: "flex",
    alignItems: "center",
    color: "white",
    textDecoration: "none",
    padding: "12px 20px",
    transition: "background 0.2s",
  },
  text: { marginLeft: 12, fontSize: 16 },
  subUl: { listStyle: "none", margin: 0, paddingLeft: 20 },
  subLink: {
    display: "block",
    color: "white",
    textDecoration: "none",
    padding: "8px 10px",
    fontSize: 14,
  },
};
