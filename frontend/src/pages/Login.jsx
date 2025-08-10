import React, { useState } from "react";

const styles = {
  body: {
    background: "linear-gradient(to right, #e0f7fa, #f9fbe7)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    minHeight: "100vh",
    fontFamily: "'Poppins', sans-serif",
    margin: 0,
    padding: 0,
  },
  container: {
    background: "#fff",
    padding: "40px 30px",
    borderRadius: "20px",
    boxShadow: "0 12px 25px rgba(0, 0, 0, 0.15)",
    width: "100%",
    maxWidth: "420px",
    transition: "0.3s ease-in-out",
  },
  h2: {
    textAlign: "center",
    color: "#1976d2",
    marginBottom: "25px",
    fontSize: "28px",
  },
  formGroup: {
    marginBottom: "18px",
  },
  label: {
    display: "block",
    fontSize: "14px",
    marginBottom: "6px",
    color: "#444",
  },
  input: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    fontSize: "15px",
    transition: "0.2s ease",
    marginBottom: "0",
  },
  select: {
    width: "100%",
    padding: "12px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    fontSize: "15px",
    transition: "0.2s ease",
  },
  button: {
    width: "100%",
    padding: "12px",
    background: "#1976d2",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
    marginTop: "10px",
    transition: "background 0.3s ease",
  },
  loginLink: {
    textAlign: "center",
    marginTop: "20px",
    fontSize: "14px",
  },
  link: {
    color: "#1976d2",
    textDecoration: "none",
  },
};

function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "patient",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("User signed up:", formData);
    alert("✅ Signup successful! Welcome, " + formData.name + " 🎉");
    setFormData({
      name: "",
      email: "",
      password: "",
      role: "patient",
    });
  };

  return (
    <div style={styles.body}>
      <div style={styles.container}>
        <h2 style={styles.h2}>Meekol Sign Up</h2>
        <form onSubmit={handleSubmit}>
          <div style={styles.formGroup}>
            <label htmlFor="name" style={styles.label}>
              Full Name
            </label>
            <input
              style={styles.input}
              type="text"
              name="name"
              id="name"
              placeholder="e.g. Dr. Aayush Verma"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label htmlFor="email" style={styles.label}>
              Email Address
            </label>
            <input
              style={styles.input}
              type="email"
              name="email"
              id="email"
              placeholder="you@example.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label htmlFor="password" style={styles.label}>
              Create Password
            </label>
            <input
              style={styles.input}
              type="password"
              name="password"
              id="password"
              placeholder="Enter a strong password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label htmlFor="role" style={styles.label}>
              I am a:
            </label>
            <select
              style={styles.select}
              name="role"
              id="role"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
            </select>
          </div>
          <button type="submit" style={styles.button}>
            Create Account
          </button>
        </form>
        <div style={styles.loginLink}>
          Already registered?{" "}
          <a href="#" style={styles.link}>
            Log In
          </a>
        </div>
      </div>
    </div>
  );
}

export default App;