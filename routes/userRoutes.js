const express = require("express");
const { requireAuth } = require("../middleware/auth");
const Booking = require("../models/bookModel"); // maan lo booking model hai
const bikeModel = require("../models/bikeModel");

const router = express.Router();

// 🟡 Dashboard with Bookings (Protected)
router.get("/dashboard", requireAuth, async (req, res) => {
  try {
    // user ki sabhi bookings fetch + bike details populate
    const bookings = await Booking.find({ user: req.user._id }).populate("bike");
    const bikes = await bikeModel.find();
    res.render("userDboard", { user: req.user, bikes, bookings });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// Delete Booking
router.post("/booking/delete/:id", requireAuth, async (req, res) => {
  try {
    await Booking.findOneAndDelete({ _id: req.params.id, user: req.user._id });
    res.redirect("/user/dashboard"); // delete ke baad user ko bookings list pe bhej do
  } catch (err) {
    console.error("Delete error:", err.message);
    res.status(500).send("Unable to delete booking");
  }
});
router.post("/booking", requireAuth, async (req, res) => {
  try {
    const { bikeName, date } = req.body;
    const bike = await bikeModel.findOne({ name: bikeName });

    if (!bike) return res.status(404).send("Bike not found");

    await Booking.create({
      bike: bike._id,
      user: req.user._id,
      date,
      status: "pending", // default
    });

    res.redirect("/user/dashboard");
  } catch (err) {
    console.error(err);
    res.status(500).send("Error while booking");
  }
});

module.exports = router;
