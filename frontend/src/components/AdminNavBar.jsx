import { useNavigate } from "react-router-dom";

const AdminNavbar = () => {
  const navigate = useNavigate();

  return (
    <div className="flex gap-4 mb-6">
      <button
        onClick={() => navigate("/admin/users")}
        className="bg-primary text-dark px-4 py-2 rounded hover:bg-teal-400"
      >
        User Management
      </button>
      <button
        onClick={() => navigate("/admin/listings")}
        className="bg-primary text-dark px-4 py-2 rounded hover:bg-teal-400"
      >
        Listing Management
      </button>
    </div>
  );
};

export default AdminNavbar;