const express = require("express");
const router = express.Router();
const User = require("../models/userModel");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Secret key for JWT
const JWT_SECRET = process.env.JWT_SECRET; // .env me rakhna better hai

// -----------------------------
// GET Register
// -----------------------------
router.get("/register", (req, res) => {
  res.render("register"); // EJS view
});

// -----------------------------
// POST Register
// -----------------------------
router.post("/register", async (req, res) => {
  try {
    const { name, email, password, address, image } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.send("User already exists. Please login.");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    const user = new User({
      name,
      email,
      password: hashedPassword,
      address,
      image,
    });

    await user.save();
    res.redirect("/login"); // redirect after register
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// -----------------------------
// GET Login
// -----------------------------
router.get("/login", (req, res) => {
  res.render("login"); // EJS view
});

// -----------------------------
// POST Login
// -----------------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.send("Invalid credentials");
    if (user.role === "admin") return res.send("this will only for user Login");
    // Check password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.send("Invalid credentials");

    // Generate JWT
    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, {
      expiresIn: "1d",
    });

    // Set cookie
    res.cookie("token", token, { httpOnly: true, maxAge: 24 * 60 * 60 * 1000 });
    res.redirect("/user/dashboard"); // redirect after login
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// -----------------------------
// Logout
// -----------------------------
router.get("/logout", (req, res) => {
  res.clearCookie("token");
  res.redirect("/");
});

module.exports = router;
