import React from 'react'
import { useState } from 'react'    



const SignUpPage = () => {

    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        firstname: "",
        lastname: "",
        phonenumber: "",
        geolocation: "",
        address: "",
        afm: ""
    });

    const [message, setMessage] = useState("");

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        try {
        const res = await fetch("http://localhost:4000/api/auth/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(form),
        });
        const data = await res.json();
        if (res.ok) {
            setMessage("Registration successful! You can now log in.");
            setForm({
            username: "",
            email: "",
            password: "",
            firstname: "",
            lastname: "",
            phonenumber: "",
            geolocation: "",
            address: "",
            afm: ""
            });
        } else {
            setMessage(`${data.error || "Something went wrong"}`);
        }
        } catch (err) {
        console.error(err);
        setMessage(" Server error. Please try again later.");
        }
  };

    return (
    <div className="min-h-screen bg-dark flex items-center justify-center">
      <div className="bg-graydark p-8 rounded-lg shadow-lg w-full max-w-lg">
        <h1 className="text-3xl font-bold text-primary mb-6 text-center">
          Create an Account
        </h1>
        <form onSubmit={handleSubmit} className="space-y-4">
          {[
            { name: "username", type: "text", placeholder: "Username" },
            { name: "email", type: "email", placeholder: "Email" },
            { name: "password", type: "password", placeholder: "Password" },
            { name: "firstname", type: "text", placeholder: "First Name" },
            { name: "lastname", type: "text", placeholder: "Last Name" },
            { name: "phonenumber", type: "text", placeholder: "Phone Number" },
            { name: "geolocation", type: "text", placeholder: "Geolocation (optional)" },
            { name: "address", type: "text", placeholder: "Address (optional)" },
            { name: "afm", type: "text", placeholder: "AFM" },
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
            Sign Up
          </button>
        </form>

        {message && (
          <p className="mt-4 text-center text-light">{message}</p>
        )}
      </div>
    
    </div>
    )
}

export default SignUpPage