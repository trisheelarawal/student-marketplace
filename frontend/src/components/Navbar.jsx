import React from "react";

function Navbar() {
  return (
    <div style={styles.navbar}>
      <h2 style={styles.logo}>Student Marketplace </h2>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "center",
    padding: "15px 30px",
    backgroundColor: "#0f172a",
    color: "white",
    position: "sticky",
    top: 0,
  },
  logo: {
    margin: 0,
  },
};

export default Navbar;