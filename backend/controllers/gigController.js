const Gig = require("../models/Gig");

exports.createGig = async (req, res) => {
  const gig = await Gig.create(req.body);
  res.json(gig);
};
