const express = require("express");
const User = require("../models/User");
const router = express.Router();

// ➤ Get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find().select("-password"); // don’t send password
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "Error fetching users" });
  }
});

// ➤ Register new user
router.post("/", async (req, res) => {
  try {
    const { name, email, password, role } = req.body;

    const existing = await User.findOne({ email });
    if (existing) return res.status(400).json({ msg: "User already exists" });

    const newUser = new User({ name, email, password, role });
    await newUser.save();

    res.json(newUser);
  } catch (err) {
    res.status(500).json({ msg: "Error creating user" });
  }
});

module.exports = router;
