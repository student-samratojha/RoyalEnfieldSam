const express = require("express");
const Bike = require("../models/bikeModel");
const router = express.Router();
router.get("/", async (req, res) => {
  res.render("index");
});
router.get("/bikes", async (req, res) => {
  try {
    const bikes = await Bike.find();
    res.render("bikes", { bikes });
  } catch (err) {
    res.status(500).send("Error loading bikes");
  }
});

router.get("/bike/:id", async (req, res) => {
  try {
    const bike = await Bike.findById(req.params.id);
    if (!bike) return res.status(404).send("Bike not found");
    res.render("bikeDetails", { bike });
  } catch (err) {
    res.status(500).send("Error loading bike details");
  }
});

router.get("/about", async (req, res) => {
  res.render("about");
});

module.exports = router;
