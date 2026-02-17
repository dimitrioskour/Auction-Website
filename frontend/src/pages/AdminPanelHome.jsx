import { useEffect, useState } from "react";
import AdminNavBar from "../components/AdminNavBar";
import { getAllUsers } from "../api/adminService";
import { searchListings } from "../api/listingService";
import getTimeStatus from "../utils/getTimeStatus";
import { useAuth } from "../hooks/useAuth";

const AdminPanelHome = () => {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const users = await getAllUsers();
        const listingsResponse = await searchListings();
        const listings = listingsResponse.listings || [];

        const totalUsers = users.length;
        const approvedUsers = users.filter(u => u.isApproved).length;
        const approvalRate = totalUsers > 0 ? Math.round((approvedUsers / totalUsers) * 100) : 0;

        const totalListings = listings.length;

        let active = 0;
        let upcoming = 0;
        let ended = 0;

        listings.forEach(listing => {
          const { status } = getTimeStatus(listing.start, listing.end);
          if (status === "active") active++;
          else if (status === "upcoming") upcoming++;
          else if (status === "ended") ended++;
        });

        setStats({
          totalUsers,
          approvedUsers,
          approvalRate,
          totalListings,
          active,
          upcoming,
          ended,
        });
      } catch (err) {
        console.error("Failed to load admin stats:", err);
      }
    };

    if (user?.role === "ADMIN") fetchStats();
  }, [user]);

  if (user?.role !== "ADMIN") return null;

  return (
    <main className="flex-grow p-6 bg-light">
    <div className="flex flex-col min-h-screen bg-light text-light">
      <AdminNavBar />

      <h1 className="text-3xl font-bold text-primary mb-6">Admin Overview</h1>

      {stats ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <StatCard title="Total Users" value={stats.totalUsers} />
          <StatCard title="Approved Users" value={`${stats.approvedUsers} (${stats.approvalRate}%)`} />
          <StatCard title="Total Listings" value={stats.totalListings} />
          <StatCard title="Active Listings" value={`${stats.active} (${Math.round((stats.active / stats.totalListings) * 100)}%)`} />
          <StatCard title="Upcoming Listings" value={`${stats.upcoming} (${Math.round((stats.upcoming / stats.totalListings) * 100)}%)`} />
          <StatCard title="Ended Listings" value={`${stats.ended} (${Math.round((stats.ended / stats.totalListings) * 100)}%)`} />
        </div>
      ) : (
        <p className="text-gray-400">Φόρτωση στατιστικών...</p>
      )}
    </div>
    </main>
  ); 
};

const StatCard = ({ title, value }) => (
  <div className="bg-graydark p-6 rounded shadow text-center">
    <h2 className="text-xl font-semibold text-primary mb-2">{title}</h2>
    <p className="text-2xl font-bold text-light">{value}</p>
  </div>
);

export default AdminPanelHome;
