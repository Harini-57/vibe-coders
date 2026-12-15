import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Profile() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await axios.get(
          "http://localhost:5000/api/users/profile",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setUser(res.data);
      } catch (err) {
        console.log("Profile fetch error:", err.message);
      }
    };

    fetchProfile();
  }, [token]);

  const logout = () => {
    localStorage.clear();
    navigate("/login");
    window.location.reload();
  };

  if (!user) return <p>Loading...</p>;

  return (
    <div className="page-container">
      <div className="order-card">
        <h1>👤 My Profile</h1>

        <p><strong>Name:</strong> {user.name}</p>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>DOB:</strong> {user.dob}</p>
        <p><strong>Gender:</strong> {user.gender}</p>
        <p><strong>Phone:</strong> {user.phone}</p>
        <p><strong>Alternate Phone:</strong> {user.altPhone}</p>
        <p><strong>District:</strong> {user.district}</p>
        <p><strong>State:</strong> {user.state}</p>
        <p><strong>Pincode:</strong> {user.pincode}</p>

        <button onClick={logout} className="btn danger">
          🚪 Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;