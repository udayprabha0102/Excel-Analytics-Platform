import React, { useState } from "react";

export default function UserTable({ users = [], onEdit, onDelete }) {
  const [currentPage, setCurrentPage] = useState(1);
  const [editUserId, setEditUserId] = useState(null);
  const [editFormData, setEditFormData] = useState({});
  const [flip, setFlip] = useState(false); // For animation
  const usersPerPage = 10;

  if (!Array.isArray(users)) return <p>No users data</p>;

  const indexOfLastUser = currentPage * usersPerPage;
  const indexOfFirstUser = indexOfLastUser - usersPerPage;
  const currentUsers = users.slice(indexOfFirstUser, indexOfLastUser);
  const totalPages = Math.ceil(users.length / usersPerPage);

  const nextPage = () => {
    if (currentPage < totalPages) {
      setFlip(true);
      setTimeout(() => {
        setCurrentPage(currentPage + 1);
        setFlip(false);
      }, 300);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setFlip(true);
      setTimeout(() => {
        setCurrentPage(currentPage - 1);
        setFlip(false);
      }, 300);
    }
  };

  const handleEditClick = (user) => {
    setEditUserId(user._id);
    setEditFormData({ ...user });
  };

  const handleInputChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  };

  const handleSaveClick = () => {
    onEdit(editFormData);
    setEditUserId(null);
  };

  const handleCancelClick = () => setEditUserId(null);

  return (
    <>
      <style>{`
        /* Table Styles */
        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }
        thead tr {
          background-color: #0d6efd;
          color: white;
          text-transform: uppercase;
        }
        th, td {
          padding: 12px 15px;
          border: 1px solid #ddd;
          text-align: left;
          vertical-align: middle;
        }
        th.id-column, td.id-column {
          width: 60px;
          text-align: center;
          font-weight: bold;
          color: #555;
        }
        tbody tr {
          transition: transform 0.3s, box-shadow 0.3s, background-color 0.3s;
          cursor: pointer;
          perspective: 1000px;
        }
        tbody tr:hover {
          background-color: #f1f5f9;
          transform: translateY(-5px) rotateX(2deg);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        /* Flip animation */
        .flip {
          animation: flipPage 0.3s ease forwards;
        }
        @keyframes flipPage {
          0% { transform: rotateY(0deg); }
          50% { transform: rotateY(90deg); opacity: 0.5; }
          100% { transform: rotateY(0deg); opacity: 1; }
        }

        /* Button Styles */
        button {
          margin-right: 8px;
          padding: 6px 14px;
          border: none;
          border-radius: 6px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 2px 6px rgba(0,0,0,0.1);
        }
        button.edit { background-color: #f59e0b; color: white; }
        button.edit:hover { background-color: #d97706; transform: translateY(-2px); }
        button.delete { background-color: #ef4444; color: white; }
        button.delete:hover { background-color: #b91c1c; transform: translateY(-2px); }
        button.save { background-color: #10b981; color: white; }
        button.save:hover { background-color: #059669; transform: translateY(-2px); }
        button.cancel { background-color: #6b7280; color: white; }
        button.cancel:hover { background-color: #4b5563; transform: translateY(-2px); }

        input {
          padding: 6px;
          border: 1px solid #ccc;
          border-radius: 4px;
          width: 100%;
        }

        /* Pagination Styles */
        .pagination {
          margin-top: 20px;
          display: flex;
          justify-content: center;
          align-items: center;
          gap: 12px;
          flex-wrap: wrap;
        }
        .pagination button {
          background-color: #0d6efd;
          color: white;
          padding: 6px 14px;
          border-radius: 6px;
          transition: transform 0.2s ease;
        }
        .pagination button:hover:not(:disabled) {
          transform: translateY(-2px) scale(1.05);
        }
        .pagination button:disabled {
          background-color: #cbd5e1;
          cursor: not-allowed;
        }
        .pagination span {
          font-weight: 600;
          color: #374151;
        }

        /* Responsive */
        @media screen and (max-width: 768px) {
          table, thead, tbody, th, td, tr {
            display: block;
          }
          thead {
            display: none;
          }
          tbody tr {
            margin-bottom: 15px;
            padding: 10px;
            border-radius: 8px;
            background-color: #fff;
            box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          }
          td {
            border: none;
            padding: 6px 0;
            display: flex;
            justify-content: space-between;
            align-items: center;
          }
          td::before {
            content: attr(data-label);
            font-weight: 600;
            color: #6b7280;
          }
        }
      `}</style>

      <table>
        <thead>
          <tr>
            <th className="id-column">ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody className={flip ? "flip" : ""}>
          {currentUsers.map((u, index) => (
            <tr key={u._id}>
              <td className="id-column" data-label="ID">{indexOfFirstUser + index + 1}</td>
              <td data-label="Name">
                {editUserId === u._id ? (
                  <input name="name" value={editFormData.name || ""} onChange={handleInputChange} />
                ) : (
                  u.name
                )}
              </td>
              <td data-label="Email">
                {editUserId === u._id ? (
                  <input name="email" value={editFormData.email || ""} onChange={handleInputChange} />
                ) : (
                  u.email
                )}
              </td>
              <td data-label="Role">
                {editUserId === u._id ? (
                  <input name="role" value={editFormData.role || ""} onChange={handleInputChange} />
                ) : (
                  u.role
                )}
              </td>
              <td data-label="Actions">
                {editUserId === u._id ? (
                  <>
                    <button className="save" onClick={handleSaveClick}>Save</button>
                    <button className="cancel" onClick={handleCancelClick}>Cancel</button>
                  </>
                ) : (
                  <>
                    <button className="edit" onClick={() => handleEditClick(u)}>Edit</button>
                    <button className="delete" onClick={() => onDelete(u._id)}>Delete</button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={prevPage} disabled={currentPage === 1}>⬅ Previous</button>
        <span>Page {currentPage} of {totalPages}</span>
        <button onClick={nextPage} disabled={currentPage === totalPages}>Next ➡</button>
      </div>
    </>
  );
}
