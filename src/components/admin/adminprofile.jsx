import React from 'react';

const AdminProfile = ({ adminProfile, onUpdate, error }) => {
  const [formData, setFormData] = React.useState(adminProfile);

  const handleSubmit = (e) => {
    e.preventDefault();
    onUpdate(formData);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <h2 className="text-2xl font-bold mb-6 text-[#3eb489]">Admin Profile</h2>
      {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-lg">{error}</div>}
      
      <div className="flex items-center gap-4 mb-6">
        <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
          <span className="text-xl font-bold text-[#3eb489]">
            {adminProfile.name.charAt(0)}
          </span>
        </div>
        <div>
          <h3 className="text-lg font-semibold">{adminProfile.name}</h3>
          <p className="text-gray-600">{adminProfile.email}</p>
          <p className="text-sm text-gray-500">{adminProfile.role}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({...formData, name: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3eb489] focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input
            type="email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#3eb489] focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-[#3eb489] text-white py-3 rounded-lg hover:bg-[#2d8b6d] transition-colors font-medium"
        >
          Update Profile
        </button>
      </form>
    </div>
  );
};

export default AdminProfile;