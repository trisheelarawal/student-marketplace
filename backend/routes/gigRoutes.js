const express = require("express");
const router = express.Router();
const Gig = require("../models/Gig");
const multer = require("multer");

//  MULTER CONFIG
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

//  CREATE GIG (WITH IMAGE)
router.post("/", upload.single("image"), async (req, res) => {
  try {
    const newGig = new Gig({
      title: req.body.title,
      description: req.body.description,
      price: req.body.price,
      image: req.file ? req.file.filename : null,
    });

    await newGig.save();
    res.status(201).json(newGig);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//  GET ALL GIGS
router.get("/", async (req, res) => {
  try {
    const gigs = await Gig.find().sort({ _id: -1 });
    res.json(gigs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;