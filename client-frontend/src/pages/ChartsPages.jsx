import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import ChartPie from "../components/ChartPie";
import ChartBar from "../components/ChartBar";
import api from "../services/api";

export default function ChartsPage() {
  const [users, setUsers] = useState([]);
  const [summary, setSummary] = useState("");
  const [loadingSummary, setLoadingSummary] = useState(false);

   useEffect(() => {
    if (!users || users.length === 0) return;

    const payload = {
      
      roleCounts: users.reduce((acc, u) => {
        acc[u.role || "unknown"] = (acc[u.role || "unknown"] || 0) + 1;
        return acc;
      }, {}),
      sample: users.slice(-10).map((u) => ({
        name: u.name || "",
        role: u.role || "",
        createdAt: u.createdAt || "",
      })),
      total: users.length,
    };

    const fetchSummary = async () => {
      setLoadingSummary(true);
      try {
        const res = await api.post("/ai/summarize", { data: payload });
        setSummary(res.data.summary);
      } catch (err) {
        console.error("Summary error:", err);
        setSummary("Failed to generate summary.");
      } finally {
        setLoadingSummary(false);
      }
    };

    fetchSummary();
  }, [users]);

  useEffect(() => {
    api.get("/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <>
      <style>{`
        .app-layout {
          display: flex;
          height: 100vh;
          background: #f5f7fa;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        .app-layout > nav {
          width: 220px;
          background-color: #1e293b;
          color: white;
          box-shadow: 2px 0 5px rgba(0,0,0,0.2);
          overflow-y: auto;
        }

        .main-content {
          flex-grow: 1;
          display: flex;
          flex-direction: column;
          overflow-y: auto;
          background-image: url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80');
          background-repeat: no-repeat;
          background-size: cover;
          background-position: center;
          padding: 0;
        }

        .navbar-wrapper {
          height: 60px;
          box-shadow: 0 2px 5px rgba(0,0,0,0.1);
          z-index: 10;
        }

        .content-container {
          padding: 25px 30px;
          background-color: rgba(255, 255, 255, 0.85);
          margin: 15px;
          border-radius: 8px;
          box-shadow: 0 0 12px rgb(0 0 0 / 0.12);
          flex-grow: 1;
          overflow-y: auto;
        }

        h3 {
          font-weight: 600;
          margin-bottom: 20px;
          color: #222;
        }

        .row {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .col-md-6 {
          flex: 1 1 45%;
          background: white;
          border-radius: 6px;
          padding: 15px;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }

        @media (max-width: 768px) {
          .col-md-6 {
            flex: 1 1 100%;
          }
        }
      `}</style>

      <div className="app-layout">
        <Sidebar />
        <div className="main-content">
          <div className="navbar-wrapper">
            <Navbar />
          </div>
          <div className="content-container">
            <h3>Charts</h3>
            <div className="row">
              <div className="col-md-6">
                <ChartPie users={users} />
              </div>
              <div className="col-md-6">
                <ChartBar users={users} />
              </div>
               <div>
      <h3>AI Summary</h3>
      {loadingSummary ? <div>Generating summary…</div> : <pre>{summary}</pre>}
    </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
