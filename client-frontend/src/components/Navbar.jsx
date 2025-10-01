import React from "react";
import { useNavigate } from "react-router-dom";
import { MdMenu } from "react-icons/md";

export default function Navbar({ isMobile, sidebarOpen, setSidebarOpen }) {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/");
  };

  // Default avatar
  const defaultProfileImg =
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMu"
    + "b3JnLzIwMDAvc3ZnIj48Y2lyY2xlIGN4PSIyMCIgY3k9IjIwIiByPSIyMCIgZmlsbD0iI0FBRkFGQiIvPjxwYXRoIGQ9Ik0yMCAxNy43Yy00LjYgMC04LjM1IDMuNzUtOC4zNSA4LjM1aDE2Ljcg"
    + "YzAtNC42LTMuNzUtOC4zNS04LjM1LTguMzVaIiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik0yNS44NSAyNy4yM2MtMS4yIDAuOS0yLjcyIDEuNS00Ljg1IDEuNUMxNy4wOCAyOC43OCAxNS4zIDE3Ljc3IDE1LjMgMTcuN3YtMS44YzAgLTEuNzMgMS4zNi0zLjEgMy4wOC0zLjFzMy4wOCAxLjM3IDMuMDggMy4xdiAxLjgiIGZpbGw9IndoaXRlIi8+PC9zdmc+";

  const profileImg = user?.photoUrl || defaultProfileImg;

  const styles = {
    navbar: {
      position: "fixed",
      top: 0,
      left: !isMobile && sidebarOpen ? 220 : 0, // shift if sidebar open
      right: 0,
      height: 60,
      backgroundColor: "#007bff",
      color: "white",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px",
      zIndex: 1100,
      transition: "left 0.3s ease",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    },
    brand: { fontWeight: "700", fontSize: "1.4rem" },
    user: { display: "flex", alignItems: "center", gap: "15px" },
    img: { width: 40, height: 40, borderRadius: "50%" },
    btn: {
      border: "1px solid white",
      background: "transparent",
      color: "white",
      padding: "5px 12px",
      borderRadius: "6px",
      cursor: "pointer",
      transition: "all 0.2s ease",
    },
  };

  return (
    <nav style={styles.navbar}>
      {/* Left: Brand + Menu Button */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        {isMobile && (
          <MdMenu
            size={28}
            style={{ cursor: "pointer" }}
            onClick={() => setSidebarOpen((o) => !o)}
          />
        )}
        <span style={styles.brand}>Dashboard</span>
      </div>

      {/* Right: User Info */}
      {user && (
        <div style={styles.user}>
          <img src={profileImg} alt="profile" style={styles.img} />
          <span>Hi, {user.name || user.email}</span>
          <button style={styles.btn} onClick={logout}>
            Logout
          </button>
        </div>
      )}
    </nav>
  );
}
