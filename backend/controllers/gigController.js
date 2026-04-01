const Gig = require("../models/Gig");

// CREATE GIG
const createGig = async (req, res) => {
  try {
    const { title, description, price } = req.body;

    const gig = await Gig.create({
      title,
      description,
      price,
      user: req.user.id, // 🔥 link to user
    });

    res.status(201).json(gig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL GIGS
const getGigs = async (req, res) => {
  try {
    const gigs = await Gig.find();
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET SINGLE GIG
const getGigById = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    res.json(gig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE GIG
const updateGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    // 🔐 check owner
    if (gig.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    const updatedGig = await Gig.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedGig);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE GIG
const deleteGig = async (req, res) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return res.status(404).json({ message: "Gig not found" });
    }

    // 🔐 check owner
    if (gig.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await gig.deleteOne();

    res.json({ message: "Gig deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createGig,
  getGigs,
  getGigById,
  updateGig,
  deleteGig,
};