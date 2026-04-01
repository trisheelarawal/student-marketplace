import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreateGig() {
  const navigate = useNavigate();

  const [gig, setGig] = useState({
    title: "",
    description: "",
    price: "",
  });

  const [loading, setLoading] = useState(false);

  const handleCreate = async () => {
    try {
      if (!gig.title || !gig.description || !gig.price) {
        alert("Please fill all fields 🌸");
        return;
      }

      setLoading(true);

      const token = localStorage.getItem("token");

      const res = await fetch("http://localhost:5000/api/gigs", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(gig),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        setLoading(false);
        return;
      }

      alert("Gig created successfully 🌷");
      navigate("/home");
    } catch (err) {
      console.log(err);
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create a New Gig</h2>

        <input
          style={styles.input}
          placeholder="Title"
          onChange={(e) => setGig({ ...gig, title: e.target.value })}
        />

        <textarea
          style={styles.textarea}
          placeholder="Description"
          onChange={(e) =>
            setGig({ ...gig, description: e.target.value })
          }
        />

        <input
          style={styles.input}
          type="number"
          placeholder="Price"
          onChange={(e) => setGig({ ...gig, price: e.target.value })}
        />

        <button
          style={styles.button}
          onClick={handleCreate}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create Gig"}
        </button>

        <button style={styles.back} onClick={() => navigate("/home")}>
          ← Back
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f5eee8", // main beige
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "'Playfair Display', serif",
  },

  card: {
    background: "#ffffff", // clean card like reference
    padding: "40px",
    borderRadius: "18px",
    width: "360px",
    boxShadow: "0 8px 20px rgba(0,0,0,0.04)",
    textAlign: "center",
  },

  title: {
    marginBottom: "25px",
    color: "#3e2f2f",
    fontSize: "22px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #e5d6cd",
    outline: "none",
    background: "#faf7f5",
  },

  textarea: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    borderRadius: "10px",
    border: "1px solid #e5d6cd",
    outline: "none",
    background: "#faf7f5",
    height: "90px",
    resize: "none",
  },

  button: {
    width: "100%",
    padding: "12px",
    background: "#d9b8ab", // dusty blush
    border: "none",
    borderRadius: "25px",
    color: "#fff",
    cursor: "pointer",
    marginTop: "10px",
  },

  back: {
    width: "100%",
    padding: "10px",
    background: "transparent",
    border: "none",
    color: "#8b6f6f",
    cursor: "pointer",
    marginTop: "10px",
  },
};

export default CreateGig;