const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

//  MIDDLEWARE
app.use(cors());
app.use(express.json());

// SERVE UPLOADED IMAGES
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

//  ROUTES
const gigRoutes = require("./routes/gigRoutes");
const authRoutes = require("./routes/authRoutes"); // 👈 add back auth

app.use("/api/gigs", gigRoutes);
app.use("/api/auth", authRoutes);

//  MONGO DB CONNECT (ATLAS)
mongoose
  .connect("mongodb://test:test123@ac-7iombuj-shard-00-00.cbo0vby.mongodb.net:27017,ac-7iombuj-shard-00-01.cbo0vby.mongodb.net:27017,ac-7iombuj-shard-00-02.cbo0vby.mongodb.net:27017/student-marketplace?ssl=true&replicaSet=atlas-ccirwp-shard-0&authSource=admin&retryWrites=true&w=majority")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log("DB Error:", err));
//  START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});