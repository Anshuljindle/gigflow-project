const express = require("express");
const Gig = require("../models/Gig");
const auth = require("../middleware/auth");

const router = express.Router();

/**
 * GET ALL OPEN GIGS
 * Optional search by title
 * Public route
 */
router.get("/", async (req, res) => {
  try {
    const query = req.query.search
      ? { 
          title: { $regex: req.query.search, $options: "i" }, 
          status: "open" 
        }
      : { status: "open" };

    const gigs = await Gig.find(query);
    res.json(gigs);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch gigs" });
  }
});

/**
 * CREATE A GIG
 * Protected route (Login required)
 */
router.post("/", async (req, res) => {
  try {
    const gig = await Gig.create({
  ...req.body
});


    res.status(201).json(gig);
  } catch (error) {
    res.status(500).json({ message: "Gig creation failed" });
  }
});

module.exports = router;
