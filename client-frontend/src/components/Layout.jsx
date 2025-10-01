import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

export default function Layout({ children }) {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const resize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const sidebarWidth = isMobile ? 0 : 220;
  const navbarHeight = 60;

  return (
    <>
      <Sidebar
        isMobile={isMobile}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />
      <Navbar isMobile={isMobile} setSidebarOpen={setSidebarOpen} />

      <main
        style={{
          marginLeft: sidebarWidth,
          marginTop: navbarHeight,
          padding: "20px",
          background: "#f8f9fa",
          minHeight: `calc(100vh - ${navbarHeight}px)`,
        }}
      >
        {children}
      </main>
    </>
  );
}
