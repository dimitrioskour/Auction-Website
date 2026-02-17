import { useEffect, useState } from "react";
import { getAllUsers, changeUserApprovalStatus } from "../api/adminService";
import { useNavigate } from "react-router-dom";


const AdminUsersPage = () => {
  const [users, setUsers] = useState([]);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const data = await getAllUsers();
        setUsers(data);
      } catch (err) {
        console.error("Failed to fetch users:", err);
      }
    };
    fetchUsers();
  }, []);

  const changeUserStatus = async (id, isApproved) => {
    try {
      const updated = await changeUserApprovalStatus(id, isApproved);
      setUsers(users.map(u => u.id === id ? { ...u, isApproved } : u));
      setMessage(`User ${updated.username} ${isApproved ? "approved" : "disapproved"} successfully.`);
      setTimeout(() => setMessage(""), 3000);
    } catch (err) {
      console.error("Failed to change user status:", err);
      setMessage("Error updating user status.");
    }
  };

  return (
    <div className="min-h-screen bg-light text-light p-8">
      <h1 className="text-3xl font-bold text-primary mb-6">User Management</h1>
      {message && <p className="mb-4 text-green-400 font-semibold">{message}</p>}
      <table className="w-full bg-graydark rounded shadow">
        <thead>
          <tr className="text-left border-b border-gray-700">
            <th className="p-3">Username</th>
            <th className="p-3">Email</th>
            <th className="p-3">Role</th>
            <th className="p-3">Approved</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id} className="border-b border-gray-700">
              <td className="p-3">{u.username}</td>
              <td className="p-3">{u.email}</td>
              <td className="p-3">{u.role}</td>
              <td className="p-3">
                {u.isApproved ? (
                  <span className="text-green-500 font-semibold">Approved</span>
                ) : (
                  <span className="text-yellow-500 font-semibold">Pending</span>
                )}
              </td>
              <td className="p-3 flex gap-2">
                {u.isApproved ? (
                  <button
                    onClick={() => changeUserStatus(u.id, false)}
                    className="bg-red-500 text-light px-3 py-1 rounded hover:bg-red-600"
                  >
                    Disapprove
                  </button>
                ) : (
                  <button
                    onClick={() => changeUserStatus(u.id, true)}
                    className="bg-green-500 text-light px-3 py-1 rounded hover:bg-green-600"
                  >
                    Approve
                  </button>
                )}
                <button
                  onClick={() => {
                    console.log("Navigating to profile of:", u.id);
                    navigate(`/profile/${u.id}`);
                  }}
                  className="bg-blue-500 text-light px-3 py-1 rounded hover:bg-blue-600"
                >
                  View Profile
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AdminUsersPage;
