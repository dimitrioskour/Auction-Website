import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

function Navbar() {
  const [open, setOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");

  useEffect(() => {
    setIsLoggedIn(!!localStorage.getItem("token"));
  }, []);

  useEffect(() => {
    const checkAuth = () => setIsLoggedIn(!!localStorage.getItem("token"));
    window.addEventListener("authChange", checkAuth);
    return () => window.removeEventListener("authChange", checkAuth);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [location]);

  const handleLogout = async () => {
    try {
      const token = localStorage.getItem("token");
      if (token) {
        await fetch("http://localhost:4000/api/auth/logout", {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`,
          },
        });
      }
    } catch (err) {
      console.error("Logout failed:", err);
    } finally {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIsLoggedIn(false);
      window.dispatchEvent(new Event("authChange"));
      navigate("/login");
    }
  };

  return (
    <nav className="bg-dark text-light flex items-center justify-between px-6 py-3 border-b shadow">
      <Link
        to="/"
        className="px-4 py-2 text-2xl text-primary font-semibold hover:text-hover"
      >
        Marketplace
      </Link>

      <div className="relative space-x-4">
        <Link
          to="/browse"
          className="ml-2 border border-graydark px-4 py-2 rounded bg-light text-graydark font-medium hover:bg-primary hover:text-light transition-colors"
        >
          Browse
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="font-semibold text-light hover:text-primary"
        >
          MyMarketplace ▼
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-48 bg-light border rounded shadow-lg z-50">
            {!isLoggedIn && (
              <>
                <Link
                  to="/login"
                  className="block px-4 py-2 text-primary font-semibold hover:text-hover"
                >
                  Sign in
                </Link>
                <Link
                  to="/signup"
                  className="block px-4 py-2 text-primary font-semibold hover:text-hover"
                >
                  Sign up
                </Link>
              </>
            )}
            <Link
              to={isLoggedIn ? "/profile" : "/login?redirect=/profile"}
              className="block px-4 py-2 text-dark hover:text-graydark"
            >
              Profile
            </Link>
            <Link
              to={isLoggedIn ? "/purchases" : "/login?redirect=/purchases"}
              className="block px-4 py-2 text-dark hover:text-graydark"
            >
              Purchase History
            </Link>
            <Link
              to={isLoggedIn ? "/my-listings" : "/login?redirect=/my-listings"}
              className="block px-4 py-2 text-dark hover:text-graydark"
            >
              My Listings
            </Link>
            {isLoggedIn && storedUser?.role === "ADMIN" && (
              <Link
                to="/admin/home"
                className="block px-4 py-2 text-dark hover:text-graydark"
              >
                Admin Panel
              </Link>
            )}
            {isLoggedIn && (
              <>
                <hr />
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-red-500"
                >
                  Sign out
                </button>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;