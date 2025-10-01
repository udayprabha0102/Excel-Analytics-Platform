import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import api from "../services/api";

export default function UsersPage() {
  const [users, setUsers] = useState([]);
  const [editingUser, setEditingUser] = useState(null);
  const [form, setForm] = useState({ name: "", email: "", role: "" });

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await api.get("/users");
        setUsers(res.data);
      } catch (err) {
        console.error("Fetch users error:", err);
      }
    };
    fetchUsers();
  }, []);

  // Start editing
  const handleEdit = (user) => {
    setEditingUser(user._id);
    setForm({ name: user.name, email: user.email, role: user.role });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Save user
  const handleSave = async () => {
    try {
      const res = await api.put(`/users/${editingUser}`, form);
      alert(res.data.msg || "✅ User updated");
      setUsers(users.map((u) => (u._id === editingUser ? res.data.user : u)));
      setEditingUser(null);
    } catch (err) {
      alert(err.response?.data?.msg || "❌ Update failed");
      console.error(err);
    }
  };

  // Delete user
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await api.delete(`/users/${id}`);
      alert(res.data.msg || "🗑️ User deleted");
      setUsers(users.filter((u) => u._id !== id));
    } catch (err) {
      alert(err.response?.data?.msg || "❌ Delete failed");
      console.error(err);
    }
  };

  // Pagination logic
  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.max(1, Math.ceil(users.length / usersPerPage));

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar />
      <div style={{ flexGrow: 1, padding: "20px", minHeight: "100vh" }}>
        <Navbar />
        <div style={{ marginTop: 70 /* allow navbar overlap */ }}>
          <h2 style={{ marginBottom: 12, color: "#0f172a" }}>👥 User List</h2>

          {/* Edit form bar */}
          {editingUser && (
            <div style={styles.editBar}>
              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", alignItems: "center" }}>
                <input
                  style={styles.input}
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="Name"
                />
                <input
                  style={styles.input}
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="Email"
                />
                <select
                  style={{ ...styles.input, width: 160 }}
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                >
                  <option value="user">User</option>
                  <option value="admin">Admin</option>
                  <option value="super admin">Super Admin</option>
                </select>
                <button style={styles.btnSave} onClick={handleSave}>
                  Save
                </button>
                <button style={styles.btnCancel} onClick={() => setEditingUser(null)}>
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Table wrapper */}
          <div style={{ marginTop: 16 }}>
            <div style={styles.tableCard}>
              {/* Internal CSS for interactions + responsive */}
              <style>{`
                /* 3D row hover + flip effect */
                .user-table {
                  width: 100%;
                  border-collapse: collapse;
                  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                  min-width: 700px;
                }

                .user-table thead tr {
                  background: linear-gradient(90deg,#0284c7,#0369a1);
                  color: #fff;
                }

                .user-table th, .user-table td {
                  padding: 12px 14px;
                  border-bottom: 1px solid #e6eef5;
                  vertical-align: middle;
                }

                .user-row {
                  background: white;
                  transition: transform 0.45s cubic-bezier(.2,.9,.3,1), box-shadow 0.35s;
                  transform-style: preserve-3d;
                  will-change: transform;
                }

                .user-row:hover {
                  transform: translateY(-8px) rotateX(6deg) rotateY(6deg) translateZ(6px);
                  box-shadow: 0 18px 40px rgba(2,6,23,0.18);
                  z-index: 5;
                }

                /* subtle shine animation on row enter */
                .user-row[data-animated="true"] {
                  animation: fadeInUp 420ms ease both;
                }
                @keyframes fadeInUp {
                  from { opacity: 0; transform: translateY(8px); }
                  to { opacity: 1; transform: translateY(0); }
                }

                /* Buttons hover */
                .action-btn {
                  padding: 7px 12px;
                  border-radius: 8px;
                  border: none;
                  font-weight: 600;
                  cursor: pointer;
                  box-shadow: 0 6px 16px rgba(2,6,23,0.06);
                  transition: transform 0.18s ease, box-shadow 0.18s;
                }
                .action-btn:active { transform: translateY(1px) scale(0.995); }

                .edit-btn { background: #f59e0b; color: white; }
                .edit-btn:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(245,158,11,0.18); }

                .del-btn { background: #ef4444; color: white; }
                .del-btn:hover { transform: translateY(-4px); box-shadow: 0 12px 28px rgba(239,68,68,0.18); }

                .save-btn { background: #16a34a; color: white; }
                .cancel-btn { background: #6b7280; color: white; }

                /* Responsive: stacked cards on mobile */
                @media (max-width: 880px) {
                  .user-table { min-width: 100%; display: block; }
                  .user-table thead { display: none; }
                  .user-table tbody { display: block; }
                  .user-row {
                    display: block;
                    margin-bottom: 14px;
                    border-radius: 12px;
                    padding: 12px;
                    border: 1px solid #e6eef5;
                    box-shadow: 0 6px 18px rgba(2,6,23,0.06);
                    transform: none !important;
                    transition: transform 0.25s, box-shadow 0.25s;
                  }
                  .user-row:hover {
                    transform: translateY(-6px);
                    box-shadow: 0 12px 30px rgba(2,6,23,0.08);
                  }
                  .user-row td {
                    display: flex;
                    justify-content: space-between;
                    padding: 8px 6px;
                    border-bottom: none;
                  }
                  .user-row td::before {
                    content: attr(data-label);
                    font-weight: 700;
                    color: #374151;
                    margin-right: 8px;
                  }
                }
              `}</style>

              <table className="user-table" role="table" aria-label="Users table">
                <thead>
                  <tr>
                    <th style={{ textAlign: "left", paddingLeft: 18 }}>ID</th>
                    <th style={{ textAlign: "left" }}>Name</th>
                    <th style={{ textAlign: "left" }}>Email</th>
                    <th style={{ textAlign: "left" }}>Role</th>
                    <th style={{ textAlign: "center" }}>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {currentUsers.map((u, index) => (
                    <tr
                      key={u._id}
                      className="user-row"
                      data-animated="true"
                      style={{ transformOrigin: "center center" }}
                    >
                      <td data-label="ID" style={{ width: 64, paddingLeft: 18 }}>
                        {(currentPage - 1) * usersPerPage + index + 1}
                      </td>

                      <td data-label="Name" style={{ maxWidth: 220 }}>
                        {editingUser === u._id ? (
                          <input
                            type="text"
                            value={form.name}
                            onChange={(e) => setForm({ ...form, name: e.target.value })}
                            style={styles.inlineInput}
                          />
                        ) : (
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>{u.name}</div>
                        )}
                      </td>

                      <td data-label="Email" style={{ maxWidth: 300 }}>
                        {editingUser === u._id ? (
                          <input
                            type="email"
                            value={form.email}
                            onChange={(e) => setForm({ ...form, email: e.target.value })}
                            style={styles.inlineInput}
                          />
                        ) : (
                          <div style={{ color: "#475569" }}>{u.email}</div>
                        )}
                      </td>

                      <td data-label="Role" style={{ width: 140 }}>
                        {editingUser === u._id ? (
                          <select
                            value={form.role}
                            onChange={(e) => setForm({ ...form, role: e.target.value })}
                            style={{ ...styles.inlineInput, padding: "8px 10px" }}
                          >
                            <option value="user">User</option>
                            <option value="admin">Admin</option>
                            <option value="super admin">Super Admin</option>
                          </select>
                        ) : (
                          <div style={{ color: "#0b3948", fontWeight: 600 }}>{u.role}</div>
                        )}
                      </td>

                      <td data-label="Actions" style={{ textAlign: "center", width: 200 }}>
                        {editingUser === u._id ? (
                          <>
                            <button className="action-btn save-btn" style={{ marginRight: 8 }} onClick={handleSave}>Save</button>
                            <button className="action-btn cancel-btn" onClick={() => setEditingUser(null)}>Cancel</button>
                          </>
                        ) : (
                          <>
                            <button className="action-btn edit-btn" style={{ marginRight: 8 }} onClick={() => handleEdit(u)}>Edit</button>
                            <button className="action-btn del-btn" onClick={() => handleDelete(u._id)}>Delete</button>
                          </>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Pagination */}
              <div style={styles.paginationWrap}>
                <button
                  onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                  disabled={currentPage === 1}
                  style={{ ...styles.pNavBtn, opacity: currentPage === 1 ? 0.5 : 1 }}
                >
                  ← Previous
                </button>

                <div style={{ fontWeight: 600, color: "#0f172a" }}>
                  Page {currentPage} of {totalPages}
                </div>

                <button
                  onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
                  disabled={currentPage === totalPages}
                  style={{ ...styles.pNavBtn, opacity: currentPage === totalPages ? 0.5 : 1 }}
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* Inline style objects used by the component */
const styles = {
  editBar: {
    background: "#fff",
    padding: 12,
    borderRadius: 10,
    boxShadow: "0 8px 24px rgba(2,6,23,0.06)",
    marginBottom: 14,
  },
  input: {
    padding: "8px 12px",
    borderRadius: 8,
    border: "1px solid #e2e8f0",
    minWidth: 180,
  },
  inlineInput: {
    padding: "8px 10px",
    borderRadius: 8,
    border: "1px solid #cbd5e1",
    width: "100%",
    boxSizing: "border-box",
  },
  btnSave: {
    background: "#16a34a",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 700,
  },
  btnCancel: {
    background: "#6b7280",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 700,
  },
  tableCard: {
    background: "linear-gradient(180deg,#ffffff,#fbfeff)",
    padding: 10,
    borderRadius: 12,
    boxShadow: "0 8px 30px rgba(2,6,23,0.03)",
  },
  paginationWrap: {
    marginTop: 18,
    display: "flex",
    gap: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  pNavBtn: {
    background: "linear-gradient(90deg,#0284c7,#0369a1)",
    color: "white",
    border: "none",
    padding: "8px 14px",
    borderRadius: 8,
    cursor: "pointer",
    fontWeight: 700,
  },
};
