import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

export default function HistoryPage() {
  const [histories, setHistories] = useState([]);
  const [error, setError] = useState("");

  // Fetch history
  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await api.get("/history");
        setHistories(res.data);
      } catch (err) {
        console.error("History fetch error:", err.response || err);
        setError("❌ Failed to load history.");
      }
    };
    fetchHistory();
  }, []);

  // Delete file
  const deleteFile = async (fileId) => {
    if (!window.confirm("Are you sure you want to delete this file?")) return;
    try {
      const res = await api.delete(`/upload/${fileId}`);
      alert(res.data.msg || "🗑️ File deleted successfully");
      setHistories(histories.filter((h) => h.fileId !== fileId));
    } catch (err) {
      console.error("Delete error:", err.response || err);
      alert(err.response?.data?.msg || "❌ Failed to delete file");
    }
  };

  // Preview file inline
  const previewFile = (fileId) => {
    window.open(
      `http://localhost:5000/api/upload/preview/${fileId}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  // Detect file type from filename
  const getFileType = (filename) => {
    if (!filename) return "N/A";
    const ext = filename.split(".").pop().toLowerCase();
    if (["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(ext)) return "Image";
    if (["pdf"].includes(ext)) return "PDF";
    if (["xls", "xlsx"].includes(ext)) return "Excel";
    if (["doc", "docx"].includes(ext)) return "Word";
    return ext.toUpperCase();
  };

  return (
    <div style={styles.container}>
      <Sidebar />
      <div style={styles.main}>
        <Navbar />
        <h2 style={styles.heading}>📜 Analysis History</h2>
        {error && <p style={styles.error}>{error}</p>}

        {histories.length === 0 && !error ? (
          <p style={styles.noData}>No history found.</p>
        ) : (
          <div style={styles.tableWrapper}>
            <table style={styles.table}>
              <thead style={styles.thead}>
                <tr>
                  <th style={styles.th}>File Name</th>
                  <th style={styles.th}>Type</th>
                  <th style={styles.th}>Uploaded By</th>
                  <th style={styles.th}>Date</th>
                  <th style={styles.th}>Preview</th>
                  <th style={styles.th}>Delete</th>
                </tr>
              </thead>
              <tbody>
                {histories.map((h) => (
                  <tr
                    key={h._id}
                    style={styles.tbodyRow}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.transform = "rotateY(8deg) translateZ(5px)";
                      e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.25)";
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.transform = "rotateY(0deg)";
                      e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
                    }}
                  >
                    <td style={styles.td} data-label="File Name">{h.fileName || "N/A"}</td>
                    <td style={styles.td} data-label="Type">{getFileType(h.fileName)}</td>
                    <td style={styles.td} data-label="Uploaded By">{h.userId?.name || "N/A"}</td>
                    <td style={styles.td} data-label="Date">{new Date(h.createdAt).toLocaleString()}</td>
                    <td style={styles.td} data-label="Preview">
                      {h.fileId ? (
                        <button
                          onClick={() => previewFile(h.fileId)}
                          style={styles.previewBtn}
                          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                        >
                          Preview
                        </button>
                      ) : (
                        <span style={styles.na}>N/A</span>
                      )}
                    </td>
                    <td style={styles.td} data-label="Delete">
                      {h.fileId ? (
                        <button
                          onClick={() => deleteFile(h.fileId)}
                          style={styles.deleteBtn}
                          onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                          onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
                        >
                          Delete
                        </button>
                      ) : (
                        <span style={styles.na}>N/A</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

// =======================
// Internal & Responsive Styles
// =======================
const styles = {
  container: {
    display: "flex",
    minHeight: "100vh",
    background: "#f0f4f8",
  },
  main: {
    flexGrow: 1,
    padding: "20px",
    transition: "all 0.3s ease",
  },
  heading: {
    marginBottom: "20px",
    color: "#1e293b",
    fontSize: "28px",
    fontWeight: "700",
    textShadow: "0 1px 2px rgba(0,0,0,0.1)",
  },
  error: { color: "#d32f2f", fontWeight: "bold" },
  noData: { color: "#6b7280", fontStyle: "italic" },
  tableWrapper: {
    overflowX: "auto",
    borderRadius: "10px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    background: "#fff",
    padding: "10px",
  },
  table: { width: "100%", borderCollapse: "collapse", minWidth: "700px" },
  thead: { background: "#f3f4f6", textAlign: "left" },
  th: {
    padding: "12px",
    fontWeight: "600",
    fontSize: "14px",
    color: "#374151",
    textTransform: "uppercase",
  },
  tbodyRow: {
    borderBottom: "1px solid #e5e7eb",
    transition: "transform 0.3s, box-shadow 0.3s",
    cursor: "pointer",
    transformStyle: "preserve-3d",
  },
  td: {
    padding: "12px",
    fontSize: "14px",
    color: "#111827",
    position: "relative",
  },
  previewBtn: {
    padding: "6px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#0d55f1ff",
    color: "white",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.2s",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  deleteBtn: {
    padding: "6px 14px",
    border: "none",
    borderRadius: "8px",
    background: "#e71313ff",
    color: "white",
    cursor: "pointer",
    fontWeight: "600",
    transition: "all 0.2s",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  na: { color: "#9ca3af", fontStyle: "italic" },

};
