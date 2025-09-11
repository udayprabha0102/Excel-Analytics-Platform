const express = require("express");
const User = require("../models/User"); // your cleaned User schema
const router = express.Router();

// ✅ Get all users
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ msg: "❌ Failed to fetch users" });
  }
});

// ✅ Update user by _id
router.put("/:id", async (req, res) => {
  try {
    const { name, email, role } = req.body;
    const updatedUser = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, role },
      { new: true }
    );
    if (!updatedUser) return res.status(404).json({ msg: "❌ User not found" });
    res.json({ msg: "✅ User updated", user: updatedUser });
  } catch (err) {
    res.status(500).json({ msg: "❌ Update failed" });
  }
});

// ✅ Delete user by _id
router.delete("/:id", async (req, res) => {
  try {
    const deletedUser = await User.findByIdAndDelete(req.params.id);
    if (!deletedUser) return res.status(404).json({ msg: "❌ User not found" });
    res.json({ msg: "🗑️ User deleted" });
  } catch (err) {
    res.status(500).json({ msg: "❌ Delete failed" });
  }
});

module.exports = router;
