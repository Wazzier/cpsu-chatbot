// src/components/admin/manageuser.jsx
import React, { useState, useEffect } from "react";
import { getAuth, onAuthStateChanged } from "firebase/auth";

const LoadingSpinner = () => (
  <div className="flex items-center justify-center py-12">
    <div className="w-10 h-10 border-4 border-[#3eb489]/30 border-t-[#3eb489] rounded-full animate-spin"></div>
  </div>
);

const ManageUser = () => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // The two hardcoded admins (same as in login.jsx)
  const hardcodedAdmins = [
    {
      id: "admin-1",
      name: "System Administrator",
      email: "admin@cpsu.edu.ph",
      role: "Super Admin",
      createdAt: "2025-01-15",
      lastSignIn: "Recent",
      status: "Active",
    },
    {
      id: "admin-2",
      name: "University President",
      email: "president@cpsu.edu.ph",
      role: "Super Admin",
      createdAt: "2025-01-20",
      lastSignIn: "Recent",
      status: "Active",
    },
  ];

  useEffect(() => {
    const auth = getAuth();
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  // Determine role for current logged-in user (header login = Student)
  const getUserRole = (email) => {
    const lowerEmail = email?.toLowerCase() || "";
    if (lowerEmail === "admin@cpsu.edu.ph" || lowerEmail === "president@cpsu.edu.ph") {
      return "Super Admin";
    }
    return "Student";
  };

  if (loading) return <LoadingSpinner />;

  // Build full user list: hardcoded admins + current logged-in user (if Student)
  const userList = [...hardcodedAdmins];

  if (currentUser) {
    const role = getUserRole(currentUser.email);
    if (role === "Student") { // Only add if it's a normal user (not admin)
      userList.push({
        id: currentUser.uid,
        name: currentUser.displayName || currentUser.email.split('@')[0],
        email: currentUser.email,
        role: "Student",
        createdAt: currentUser.metadata?.creationTime
          ? new Date(currentUser.metadata.creationTime).toLocaleDateString()
          : "Unknown",
        lastSignIn: currentUser.metadata?.lastSignInTime
          ? new Date(currentUser.metadata.lastSignInTime).toLocaleString()
          : "Never",
        status: currentUser.emailVerified ? "Active" : "Unverified",
      });
    }
  }

  // Filter users (only Super Admin / Admin / Moderator / Student)
  const filteredUsers = userList.filter(
    (user) =>
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.role?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-12">
      {/* 1. Add New Dashboard User (Coming Soon) + Future Guest List */}
      <div className="bg-white rounded-2xl shadow border p-6 lg:p-8">
        <h3 className="text-xl font-bold text-[#3eb489] mb-6">
          Add New Dashboard User (Coming Soon)
        </h3>

        {/* Placeholder for Guest list */}
        <div className="mt-6">
          <h4 className="text-lg font-semibold text-gray-700 mb-4">Guest Users (Temporary / Anonymous)</h4>
          <p className="text-gray-500 text-center py-8">
            Guest users (from chat "Continue as Guest") will appear here soon.
          </p>
        </div>
      </div>

      {/* 2. Registered Users Table (Admin, Moderator, Student only) */}
      <div className="bg-white rounded-2xl shadow border overflow-hidden">
        <div className="p-6 border-b">
          <h3 className="text-xl font-bold text-[#3eb489]">
            Registered Users (Admin / Moderator / Student)
          </h3>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Name
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Email
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Role
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Sign-in
                </th>
                <th className="px-6 py-4 text-center text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-500">
                    {searchTerm ? "No matching users found" : "No registered users logged in"}
                  </td>
                </tr>
              ) : (
                filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-gray-900">{user.name}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.email}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-2.5 py-1 rounded-full text-xs font-medium ${
                          user.role === "Super Admin"
                            ? "bg-purple-100 text-purple-800"
                            : "bg-green-100 text-green-800"
                        }`}
                      >
                        {user.role}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.createdAt}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {user.lastSignIn}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="px-2.5 py-1 inline-flex text-xs font-semibold rounded-full bg-green-100 text-green-800">
                        {user.status}
                      </span>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Info */}
      <div className="text-sm text-gray-500 text-center">
        Admins: Super Admin only. Students: All other logged-in users from header. Guests coming soon.
      </div>
    </div>
  );
};

export default ManageUser;