import React, { useState, useEffect } from "react";

export default function UserForm({ onSubmit, initialData = {}, submitLabel = "Save" }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("user");
  const [password, setPassword] = useState("");

  useEffect(() => {
    setName(initialData.name || "");
    setEmail(initialData.email || "");
    setRole(initialData.role || "user");
    setPassword(initialData.password || "");
  }, [initialData]);

  const handle = (e) => {
    e.preventDefault();
    if (!name || !email) return alert("Please fill name and email");
    onSubmit({ name, email, role, password });
    // Clear fields only if adding
    if (!initialData.id) {
      setName(""); setEmail(""); setRole("user"); setPassword("");
    }
  };

  return (
    <form onSubmit={handle} className="p-3" style={{ background: "#fff", borderRadius: 6 }}>
      <div className="mb-2">
        <label className="form-label">Name</label>
        <input className="form-control" value={name} onChange={e => setName(e.target.value)} />
      </div>
      <div className="mb-2">
        <label className="form-label">Email</label>
        <input className="form-control" type="email" value={email} onChange={e => setEmail(e.target.value)} />
      </div>
      <div className="mb-2">
        <label className="form-label">Password</label>
        <input className="form-control" type="password" value={password} onChange={e => setPassword(e.target.value)}
               placeholder={initialData.id ? "leave blank to keep existing" : ""} />
      </div>
      <div className="mb-2">
        <label className="form-label">Role</label>
        <select className="form-select" value={role} onChange={e => setRole(e.target.value)}>
          <option value="user">user</option>
          <option value="admin">admin</option>
          <option value="admin">super admin</option>
        </select>
      </div>
      <button className="btn btn-primary" type="submit">{submitLabel}</button>
    </form>
  );
}
