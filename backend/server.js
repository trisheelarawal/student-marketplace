const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config(); // 

const connectDB = require("./config/db.js");

const app = express();

// CONNECT DATABASE
connectDB();

// MIDDLEWARE
app.use(cors());
app.use(express.json());

// SERVE UPLOADED IMAGES
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ROUTES
const gigRoutes = require("./routes/gigRoutes");
const authRoutes = require("./routes/authRoutes");

app.use("/api/gigs", gigRoutes);
app.use("/api/auth", authRoutes);

// START SERVER
const PORT = process.env.PORT || 5000; // 

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});