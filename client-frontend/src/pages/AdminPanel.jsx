import React, { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import UserForm from "../components/UserForm";
import UserTable from "../components/UserTable";
import api from "../services/api";

export default function AdminPanel() {
  const [users, setUsers] = useState([]);
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState("");

  const load = async () => {
    try {
      const res = await api.get("/users");
      setUsers(res.data);
    } catch (err) {
      setMessage("Error loading users");
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleAdd = async (userData) => {
    try {
      // Check duplicate email
      const exists = users.find(
        (u) =>
          u.email === userData.email &&
          (!editing || u._id !== editing._id)
      );
      if (exists) return setMessage("Email already exists");

      if (editing) {
        const payload = { ...editing, ...userData };
        if (!userData.password) delete payload.password;
        await api.put(`/users/${editing._id}`, payload);
        setEditing(null);
      } else {
        await api.post("/users", userData);
      }

      setMessage("Saved");
      load();
    } catch (err) {
      console.error(err);
      setMessage("Error saving user");
    }
  };

  const handleEdit = (user) => {
    setEditing(user);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (_id) => {
    if (!window.confirm("Delete user?")) return;
    try {
      await api.delete(`/users/${_id}`);
      load();
      setMessage("User deleted");
    } catch (err) {
      console.error(err);
      setMessage("Error deleting user");
    }
  };

  return (
    <>
      <div className="admin-panel-layout">
        <Sidebar />
        <div className="main-content">
          <div className="navbar-wrapper">
            <Navbar />
          </div>
          <div className="content-container">
            <h3>Admin Panel</h3>
            {message && <div className="alert-info">{message}</div>}

            <div className="form-container">
              <UserForm
                onSubmit={handleAdd}
                initialData={editing || {}}
                submitLabel={editing ? "Update user" : "Add user"}
              />
            </div>

            <UserTable
              users={users}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>
        </div>
      </div>
    </>
  );
}
