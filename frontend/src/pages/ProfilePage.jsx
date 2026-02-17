import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getProfile } from "../api/userService";
import { changeUserApprovalStatus } from "../api/adminService";
import { useAuth } from "../hooks/useAuth";

const ProfilePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user: currentUser } = useAuth();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const isAdminViewingOther =
    currentUser &&
    id &&
    Number(id) !== currentUser.id &&
    currentUser.role === "ADMIN";

  useEffect(() => {
    if (!currentUser) return;

    const profileId = id || currentUser.id;

    async function fetchProfile() {
      try {
        const data = await getProfile(profileId);
        setUser(data.user || data);
      } catch (err) {
        console.error("Failed to load profile:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchProfile();
  }, [id, currentUser]);

  const handleApprovalToggle = async () => {
    try {
      const updated = await changeUserApprovalStatus(user.id, !user.isApproved);
      setUser(prev => ({ ...prev, isApproved: updated.isApproved }));
    } catch (err) {
      console.error("Failed to update approval status:", err);
    }
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark text-light">
        <p className="text-xl font-semibold">Loading user context...</p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark text-light">
        <p className="text-xl font-semibold">Loading profile...</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark text-red-500">
        <p className="text-xl font-semibold">Failed to load profile.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-light flex items-center justify-center py-10">
      <div className="bg-graydark p-8 rounded-lg shadow-lg w-full max-w-3xl text-light">
        <h1 className="text-3xl font-bold text-primary mb-6 text-center">
          {isAdminViewingOther ? `User Profile — ${user.username}` : "My Profile"}
        </h1>

        {isAdminViewingOther && (
          <div className="bg-yellow-100 text-yellow-800 p-4 rounded mb-6 text-center font-semibold">
            Viewing another user's profile as ADMIN
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-light text-dark p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-primary mb-4">Account Info</h2>
            <p><strong>Username:</strong> {user.username || "N/A"}</p>
            <p><strong>Email:</strong> {user.email || "N/A"}</p>
            <p><strong>AFM:</strong> {user.afm || "N/A"}</p>
            <p><strong>Phone:</strong> {user.phonenumber || "N/A"}</p>
          </div>

          <div className="bg-light text-dark p-6 rounded-lg shadow">
            <h2 className="text-xl font-semibold text-primary mb-4">Personal Info</h2>
            <p><strong>First Name:</strong> {user.firstname || "N/A"}</p>
            <p><strong>Last Name:</strong> {user.lastname || "N/A"}</p>
            <p><strong>Address:</strong> {user.address || "N/A"}</p>
            <p><strong>Geolocation:</strong> {user.geolocation || "N/A"}</p>
          </div>
        </div>

        <div className="bg-light text-dark p-6 rounded-lg shadow mb-8">
          <h2 className="text-xl font-semibold text-primary mb-4">Reputation</h2>
          <div className="flex justify-between">
            <div>
              <p className="font-semibold">Buyer Rating</p>
              <p className="text-2xl text-green-600">
                {typeof user.buyRating === "number" ? `${user.buyRating.toFixed(1)} ⭐` : "—"}
              </p>
            </div>
            <div>
              <p className="font-semibold">Seller Rating</p>
              <p className="text-2xl text-blue-600">
                {typeof user.salesRating === "number" ? `${user.salesRating.toFixed(1)} ⭐` : "—"}
              </p>
              <p className="text-sm text-gray-600 mt-1">
                Sales Count: {typeof user.salesCount === "number" ? user.salesCount : "—"}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-light text-dark p-6 rounded-lg shadow">
          <h2 className="text-xl font-semibold text-primary mb-4">Account Status</h2>
          <p><strong>Role:</strong> {user.role || "USER"}</p>
          <p>
            <strong>Approval:</strong>{" "}
            {user.isApproved ? (
              <span className="text-green-600 font-semibold">Approved</span>
            ) : (
              <span className="text-yellow-600 font-semibold">Pending Approval</span>
            )}
          </p>
          <p>
            <strong>Member Since:</strong>{" "}
            {typeof user.createdAt === "string"
              ? new Date(user.createdAt).toLocaleDateString("en-GB")
              : "N/A"}
          </p>
        </div>

        <div className="mt-8 text-center flex flex-col items-center gap-4">
          {user.id === currentUser.id && (
            <button
              onClick={() => navigate("/profile/edit")}
              className="bg-primary text-dark font-semibold px-6 py-2 rounded hover:bg-teal-400 transition"
            >
              Edit Profile
            </button>
          )}

          {isAdminViewingOther && (
            <button
              onClick={handleApprovalToggle}
              className={`px-6 py-2 rounded font-semibold transition ${
                user.isApproved
                  ? "bg-red-500 text-light hover:bg-red-600"
                  : "bg-green-500 text-light hover:bg-green-600"
              }`}
            >
              {user.isApproved ? "Disapprove User" : "Approve User"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
