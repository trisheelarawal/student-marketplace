import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Home() {
  const [gigs, setGigs] = useState([]);
  const navigate = useNavigate();
  const location = useLocation();

  const fetchGigs = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/gigs");
      const data = await res.json();
      setGigs(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchGigs();
  }, [location]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handleDelete = async (id) => {
    const token = localStorage.getItem("token");

    if (!window.confirm("Delete this gig?")) return;

    await fetch(`http://localhost:5000/api/gigs/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    setGigs(gigs.filter((gig) => gig._id !== id));
  };

  return (
    <div style={styles.container}>
      
      {/* NAVBAR */}
      <div style={styles.navbar}>
        <h2 style={styles.logo}>Trishu Marketplace 🌸</h2>

        <div style={{ display: "flex", gap: "12px" }}>
          <button style={styles.addButton} onClick={() => navigate("/create")}>
            + Add Gig
          </button>

          <button style={styles.logoutButton} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>

      {/* GRID */}
      <div style={styles.grid}>
        {gigs.length === 0 ? (
          <p style={styles.empty}>No gigs yet 🌷</p>
        ) : (
          gigs.map((gig) => (
            <div
              key={gig._id}
              style={styles.card}
              onMouseEnter={(e) =>
                (e.currentTarget.style.transform = "translateY(-5px)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.transform = "translateY(0)")
              }
            >
              <h3 style={styles.title}>{gig.title}</h3>
              <p style={styles.desc}>{gig.description}</p>

              <div style={styles.footer}>
                <span style={styles.price}>₹ {gig.price}</span>

                {/* 🔥 ALWAYS SHOW BUTTONS */}
                <div style={styles.actions}>
                  <button
                    style={styles.edit}
                    onClick={() => navigate(`/edit/${gig._id}`)}
                  >
                    Edit
                  </button>

                  <button
                    style={styles.delete}
                    onClick={() => handleDelete(gig._id)}
                  >
                    Delete
                  </button>
                </div>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#f6efe9",
    padding: "50px",
    fontFamily: "'Playfair Display', serif",
  },

  navbar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "50px",
  },

  logo: {
    fontSize: "26px",
    fontWeight: "600",
    color: "#3e2f2f",
  },

  addButton: {
    padding: "10px 18px",
    background: "#d6a99d",
    border: "none",
    borderRadius: "25px",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
  },

  logoutButton: {
    padding: "10px 18px",
    background: "#b85c5c",
    border: "none",
    borderRadius: "25px",
    color: "white",
    cursor: "pointer",
    fontSize: "14px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "30px",
  },

  card: {
    background: "#eadcd4",
    borderRadius: "22px",
    padding: "22px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.05)",
    transition: "0.3s",
  },

  title: {
    fontSize: "18px",
    fontWeight: "600",
    color: "#3e2f2f",
  },

  desc: {
    fontSize: "14px",
    color: "#7a6a6a",
    marginTop: "6px",
  },

  footer: {
    marginTop: "15px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    fontWeight: "600",
    color: "#b85c5c",
  },

  actions: {
    display: "flex",
    gap: "8px",
  },

  edit: {
    background: "#c08484",
    border: "none",
    padding: "6px 12px",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },

  delete: {
    background: "#a94444",
    border: "none",
    padding: "6px 12px",
    borderRadius: "8px",
    color: "white",
    cursor: "pointer",
  },

  empty: {
    color: "#7a6a6a",
  },
};

export default Home;