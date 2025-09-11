const express = require("express");
const History = require("../models/History");
const auth = require("../middleware/auth");

const router = express.Router();

// GET /api/history -> user sees their history; admin sees all
router.get("/", auth, async (req, res) => {
  try {
    const user = req.user;
    if (!user) return res.status(401).json({ msg: "Unauthorized" });

    let histories;
    if (user.role === "user") {
      histories = await History.find({ userId: user.id })
        .sort({ createdAt: -1 })
        .populate("userId", "name"); // populate name
    } else {
      histories = await History.find()
        .sort({ createdAt: -1 })
        .populate("userId", "name");
    }

    res.json(histories);
  } catch (err) {
    console.error("History fetch error:", err);
    res.status(500).json({ msg: "Failed to fetch history", error: err.message });
  }
});

module.exports = router;
