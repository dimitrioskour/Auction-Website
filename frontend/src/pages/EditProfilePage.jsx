import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { updateProfile } from "../api/userService";

const EditProfilePage = () => {
  const storedUser = JSON.parse(localStorage.getItem("user") || "{}");
  const [form, setForm] = useState({
    username: storedUser.username || "",
    email: storedUser.email || "",
    firstname: storedUser.firstname || "",
    lastname: storedUser.lastname || "",
    phonenumber: storedUser.phonenumber || "",
    geolocation: storedUser.geolocation || "",
    address: storedUser.address || "",
    afm: storedUser.afm || ""
  });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    try {
      const updatedUser = await updateProfile(storedUser.id, form);
      localStorage.setItem("user", JSON.stringify(updatedUser));
      window.dispatchEvent(new Event("authChange"));
      setMessage("Profile updated successfully!");
      setTimeout(() => navigate("/profile"), 1000);
    } catch (err) {
      console.error(err);
      setMessage("Update failed. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-dark flex items-center justify-center py-10">
      <div className="bg-graydark p-8 rounded-lg shadow-lg w-full max-w-2xl text-light">
        <h1 className="text-3xl font-bold text-primary mb-6 text-center">
          Edit Profile
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: "username", type: "text", placeholder: "Username" },
            { name: "email", type: "email", placeholder: "Email" },
            { name: "firstname", type: "text", placeholder: "First Name" },
            { name: "lastname", type: "text", placeholder: "Last Name" },
            { name: "phonenumber", type: "text", placeholder: "Phone Number" },
            { name: "geolocation", type: "text", placeholder: "Geolocation" },
            { name: "address", type: "text", placeholder: "Address" },
            { name: "afm", type: "text", placeholder: "AFM" }
          ].map((field) => (
            <input
              key={field.name}
              type={field.type}
              name={field.name}
              placeholder={field.placeholder}
              value={form[field.name]}
              onChange={handleChange}
              className="w-full p-3 rounded bg-light text-dark focus:outline-none focus:ring-2 focus:ring-primary"
              required={field.name !== "geolocation" && field.name !== "address"}
            />
          ))}
          <button
            type="submit"
            className="w-full bg-primary text-dark font-semibold py-3 rounded hover:bg-teal-400 transition"
          >
            Save Changes
          </button>
        </form>
        {message && <p className="mt-4 text-center text-light">{message}</p>}
      </div>
    </div>
  );
};

export default EditProfilePage;
