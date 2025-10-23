const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Teacher = require("../models/Teacher");
const authMiddleware = require("../middleware/authMiddleware");

const router = express.Router();

// ✅ Admin Login
router.post("/login", async (req, res) => {
  const { email, password } = req.body;

  try {
    const admin = await Admin.findOne({ email });
    if (!admin) return res.status(404).json({ message: "Admin not found" });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

    const token = jwt.sign(
      { id: admin._id, email: admin.email },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({ token });
  } catch (error) {
    res.status(500).json({ message: "Server error", error });
  }
});

// ✅ Admin Dashboard
router.get("/dashboard", authMiddleware, async (req, res) => {
  try {
    const count = await Teacher.countDocuments();
    res.json({ message: "Welcome to Admin Dashboard", totalTeachers: count });
  } catch (error) {
    res.status(500).json({ message: "Error fetching dashboard" });
  }
});

module.exports = router;
