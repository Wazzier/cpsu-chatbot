// src/components/admin/dashboard.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import AdminProfile from "./adminprofile";
import ManageUser from "./manageuser";
import Manage from "./manage";  // Adjust path if needed (e.g. "../manage" or "./admin/manage")

const LoadingSpinner = () => (
  <div className="fixed inset-0 flex items-center justify-center bg-white z-50">
    <div className="flex space-x-3">
      {[...Array(3)].map((_, i) => (
        <div
          key={i}
          className="w-5 h-5 bg-[#3eb489] rounded-full animate-bounce"
          style={{ animationDelay: `${i * 180}ms` }}
        />
      ))}
    </div>
  </div>
);

const Dashboard = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth >= 1024);
  const [activeTab, setActiveTab] = useState("dashboard");

  // Current logged-in user
  const [currentUser, setCurrentUser] = useState(null);

  // Profile state
  const [adminProfile, setAdminProfile] = useState({
    name: "",
    email: "",
    role: "Administrator",
    imageUrl: "",
  });

  // Dedicated error state for profile tab
  const [profileError, setProfileError] = useState("");

  // Mock stats
  const stats = {
    guests: 342,
    students: 1612,
    lastUpdated: new Date().toLocaleString(),
  };

  // Check auth & load user info
  useEffect(() => {
    const token = localStorage.getItem("adminToken");
    const user = localStorage.getItem("currentUser");

    if (!token) {
      navigate("/admin", { replace: true });
      return;
    }

    if (user) setCurrentUser(JSON.parse(user));

    // Fake initial loading
    const timer = setTimeout(() => setLoading(false), 1400);
    return () => clearTimeout(timer);
  }, [navigate]);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // ────────────────────────────────
  //          Profile
  // ────────────────────────────────
  const fetchProfile = async () => {
    try {
      const res = await fetch("http://localhost:3000/get-admin-profile");
      if (!res.ok) throw new Error("Profile load failed");
      setAdminProfile(await res.json());
      setProfileError("");
    } catch (err) {
      console.error("Profile fetch error:", err);
      setProfileError(err.message || "Could not load profile");
    }
  };

  const updateProfile = async (data) => {
    try {
      const res = await fetch("http://localhost:3000/update-admin-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Update failed");
      alert("Profile updated");
      fetchProfile();
      setProfileError("");
    } catch (err) {
      console.error("Profile update error:", err);
      setProfileError(err.message || "Failed to update profile");
      alert(`Error: ${err.message}`);
    }
  };

  // ────────────────────────────────
  //         Logout
  // ────────────────────────────────
  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    localStorage.removeItem("currentUser");
    navigate("/admin", { replace: true });
  };

  // Load tab-specific data
  useEffect(() => {
    if (loading) return;

    if (activeTab === "profile") fetchProfile();
    // No handbook loading anymore — handled in Manage component
  }, [activeTab, loading]);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* ─── Sidebar ──────────────────────────────────────── */}
      <aside
        className={`fixed inset-y-0 left-0 z-40 w-72 bg-white shadow-xl transform transition-transform duration-300 lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="p-6 border-b">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img
                src="/img/cpsu.png"
                alt="CPSU Logo"
                className="w-10 h-10 rounded-xl object-cover shadow-sm"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = "https://via.placeholder.com/40?text=Logo";
                }}
              />
              <span className="text-xl font-bold text-[#3eb489]">Admin Panel</span>
            </div>
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
              onClick={toggleSidebar}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {currentUser && (
          <div className="p-5 border-b bg-gray-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center text-gray-600 font-bold">
                {currentUser.name?.[0]?.toUpperCase() || "?"}
              </div>
              <div>
                <p className="font-medium">{currentUser.name || "Admin"}</p>
                <p className="text-sm text-gray-500">{currentUser.role}</p>
              </div>
            </div>
          </div>
        )}

        <nav className="mt-6 px-3 space-y-1">
          {[
            { id: "dashboard", label: "Dashboard" },
            { id: "profile", label: "My Profile" },
            { id: "manage", label: "Manage Content" },
            { id: "users", label: "Manage Users" },
            { id: "settings", label: "Settings" },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                if (window.innerWidth < 1024) {
                  setSidebarOpen(false);
                }
              }}
              className={`w-full flex items-center px-4 py-3 rounded-xl transition-all text-left ${
                activeTab === item.id
                  ? "bg-[#3eb489]/10 text-[#3eb489] font-medium"
                  : "text-gray-700 hover:bg-gray-100"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="absolute bottom-6 left-3 right-3">
          <button
            onClick={handleLogout}
            className="w-full py-3 px-4 bg-red-50 hover:bg-red-100 text-red-700 rounded-xl flex items-center justify-center gap-2 font-medium"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7" />
            </svg>
            Logout
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && window.innerWidth < 1024 && (
        <div
          className="fixed inset-0 bg-black/40 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* ─── Main Content ─────────────────────────────────── */}
      <main className={`flex-1 transition-all duration-300 ${sidebarOpen ? "lg:ml-72" : "ml-0"} overflow-auto`}>
        <header className="flex items-center justify-between p-6 sticky top-0 bg-gray-50 z-10 border-b">
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-lg hover:bg-gray-100 lg:hidden" onClick={toggleSidebar}>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
              {activeTab === "dashboard" ? "Dashboard Overview" :
               activeTab === "profile" ? "My Profile" :
               activeTab === "manage" ? "Content Management" :
               activeTab === "users" ? "Manage Users" :
               "Settings"}
            </h1>
          </div>
        </header>

        {/* ─── Tab Contents ─────────────────────────────────── */}
        <div className="p-6">
          {activeTab === "users" && <ManageUser />}

          {activeTab === "profile" && (
            <AdminProfile
              adminProfile={adminProfile}
              onUpdate={updateProfile}
              error={profileError}
            />
          )}

          {activeTab === "manage" && <Manage />}

          {activeTab === "dashboard" && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-2xl shadow border">
                  <h3 className="text-sm text-gray-500">Total Guests</h3>
                  <p className="text-4xl font-bold text-[#3eb489] mt-1">{stats.guests}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow border">
                  <h3 className="text-sm text-gray-500">Total Students</h3>
                  <p className="text-4xl font-bold text-[#3eb489] mt-1">{stats.students}</p>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow border">
                  <h3 className="text-sm text-gray-500">Total Users</h3>
                  <p className="text-4xl font-bold text-[#3eb489] mt-1">{stats.guests + stats.students}</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === "settings" && (
            <div className="bg-white p-8 rounded-2xl shadow">
              <h2 className="text-2xl font-bold text-[#3eb489] mb-4">Settings</h2>
              <p className="text-gray-600">System settings, notifications, theme, etc. coming soon...</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;