import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleRegister = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(user),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      alert("Registered successfully 🌸");
      navigate("/");
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Account 🌸</h2>

        <input
          style={styles.input}
          placeholder="Name"
          onChange={(e) => setUser({ ...user, name: e.target.value })}
        />

        <input
          style={styles.input}
          placeholder="Email"
          onChange={(e) => setUser({ ...user, email: e.target.value })}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          onChange={(e) => setUser({ ...user, password: e.target.value })}
        />

        <button style={styles.button} onClick={handleRegister}>
          Register
        </button>

        <p style={styles.switch}>
          Already have an account?{" "}
          <span onClick={() => navigate("/")} style={styles.link}>
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f6efe9",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Playfair Display', serif",
  },

  card: {
    background: "#eadcd4",
    padding: "40px",
    borderRadius: "25px",
    width: "320px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    textAlign: "center",
  },

  title: {
    marginBottom: "20px",
    color: "#3e2f2f",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "12px",
    border: "none",
    outline: "none",
    background: "#f6efe9",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#d6a99d",
    border: "none",
    borderRadius: "20px",
    color: "white",
    cursor: "pointer",
  },

  switch: {
    marginTop: "15px",
    fontSize: "14px",
    color: "#7a6a6a",
  },

  link: {
    color: "#b85c5c",
    cursor: "pointer",
    fontWeight: "500",
  },
};

export default Register;