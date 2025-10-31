const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

const requireAuth = async (req, res, next) => {
  const token = req.cookies?.token; // safe optional chaining

  if (!token) return res.redirect("/login");

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET); // must match login secret
    const user = await userModel.findOne({ _id: decoded.id });
    req.user = user;

    next();
  } catch (err) {
    console.error(err.message); // invalid signature, expired, etc.
    res.clearCookie("token"); // remove invalid token
    return res.redirect("/");
  }
};

const requireAdmin = (req, res, next) => {
  if (req.user.role !== "admin") return res.status(403).send("Access denied");
  next();
};

module.exports = { requireAuth, requireAdmin };
