const express = require("express");
const Bid = require("../models/Bid");
const Gig = require("../models/Gig");

const router = express.Router();

/**
 * PLACE A BID
 */
router.post("/", async (req, res) => {
  try {
    const { gigId, price, message } = req.body;

    const bid = await Bid.create({
      gigId,
      price,
      message
    });

    res.status(201).json(bid);
  } catch (error) {
    console.error(error); // 🔴 ADD THIS
    res.status(500).json({ message: "Bid failed" });
  }
});

/**
 * GET ALL BIDS FOR A GIG
 */
router.get("/:gigId", async (req, res) => {
  try {
    const bids = await Bid.find({ gigId: req.params.gigId });
    res.json(bids);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch bids" });
  }
});

/**
 * HIRE A FREELANCER
 */
router.patch("/:bidId/hire", async (req, res) => {
  try {
    const bid = await Bid.findById(req.params.bidId).populate("gigId");

    if (!bid) {
      return res.status(404).json({ message: "Bid not found" });
    }

    bid.status = "hired";
    await bid.save();

    await Bid.updateMany(
      { gigId: bid.gigId._id, _id: { $ne: bid._id } },
      { status: "rejected" }
    );

    bid.gigId.status = "assigned";
    await bid.gigId.save();

    res.json({ message: "Freelancer hired successfully" });
  } catch (error) {
    res.status(500).json({ message: "Hiring failed" });
  }
});

module.exports = router;
