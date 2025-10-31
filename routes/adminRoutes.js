const { requireAuth, requireAdmin } = require("../middleware/auth");
const express = require("express");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const User = require("../models/userModel");
const router = express.Router();

const JWT_SECRET = process.env.JWT_SECRET; // .env me rakhna better hai

const Booking = require("../models/bookModel");
const bikeModel = require("../models/bikeModel");

router.get("/dashboard", requireAuth, requireAdmin, async (req, res) => {
  try {
    const users = await User.find();
    const bookings = await Booking.find().populate("user").populate("bike"); // saari bookings + user info
    res.render("adminDboard", { admin: req.user, users, bookings });
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});
router.get("/login", (req, res) => {
  res.render("adminLogin"); // EJS view
});

router.post("/login", async (req, res) => {
  console.log("aa fgy");

  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.send("Invalid credentials");
    if (user.role !== "admin")
      return res.send("this will only for admin Login");
    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.send("Invalid credentials");

    // Generate JWT
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1d",
    });

    // Set cookie
    res.cookie("token", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
    res.redirect("/admin/dashboard");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// ✅ Accept booking
router.post("/booking/:id", async (req, res) => {
  await Booking.findByIdAndUpdate(req.params.id, { status: req.body.cStatus });
  res.redirect("/admin/dashboard");
});


// Delete user (admin only)
router.post("/delete-user/:id", requireAuth, requireAdmin, async (req, res) => {
  try {
    const userId = req.params.id;

    // Prevent admin from deleting self (optional)
    if (req.user._id.toString() === userId) {
      return res.status(400).send("You cannot delete yourself!");
    }

    await User.findByIdAndDelete(userId);
    res.redirect("/admin/dashboard"); // redirect back to admin panel
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// 📌 GET: Add Bike Page (Admin only)
router.get("/addBike", requireAuth, requireAdmin, (req, res) => {
  res.render("addBike", { admin: req.user });
});

// 📌 POST: Add Bike (Admin only)
router.post("/addBike", requireAuth, requireAdmin, async (req, res) => {
  try {
    const {
      sName,
      name,
      description,
      price,
      mileage,
      topSpeed,
      fuelType,
      engine,
      transmission,
      weight,
      tankCapacity,
      dimensions,
      features,
      images,
      video,
    } = req.body;

    // Images aur features ko array banate hai
    const newBike = new bikeModel({
      sName,
      name,
      description,
      price,
      mileage,
      topSpeed,
      fuelType,
      engine,
      transmission,
      weight,
      tankCapacity,
      dimensions,
      features: features ? features.split(",").map((f) => f.trim()) : [],
      images: images ? images.split(",").map((img) => img.trim()) : [],
      video,
    });

    await newBike.save();
    res.redirect("/admin/dashboard"); // Add hone ke baad admin dashboard pe bhej do
  } catch (err) {
    console.error(err);
    res.status(500).send("Error adding bike");
  }
});

module.exports = router;
