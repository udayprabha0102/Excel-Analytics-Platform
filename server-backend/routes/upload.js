const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const File = require("../models/File");
const History = require("../models/History");
const authMiddleware = require("../middleware/auth");

const router = express.Router();
const upload = multer({ dest: "uploads/" });

// Upload file
router.post("/", authMiddleware, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: "No file uploaded" });

    const file = new File({
      filename: req.file.originalname,
      path: req.file.path,
      mimetype: req.file.mimetype,
      size: req.file.size,
    });
    await file.save();

    const history = new History({
      userId: req.user.id,
      fileId: file._id,
      fileName: file.filename,
      chartType: req.body.chartType || "N/A",
      summary: req.user.id, // store uploader ID
      action: "upload",
    });
    await history.save();

    res.json({ msg: "✅ Upload success", file, history });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Preview file inline (no download)
router.get("/preview/:id", async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ msg: "File not found" });

    const filePath = path.resolve(file.path); // full path on server

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ msg: "File missing on server" });
    }

    res.setHeader("Content-Disposition", `inline; filename="${file.filename}"`);
    res.setHeader("Content-Type", file.mimetype);

    const fileStream = fs.createReadStream(filePath);
    fileStream.pipe(res);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// Delete file
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const file = await File.findById(req.params.id);
    if (!file) return res.status(404).json({ msg: "File not found" });

    const filePath = path.resolve(file.path);
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);

    await File.findByIdAndDelete(req.params.id);
    await History.deleteOne({ fileId: req.params.id });

    res.json({ msg: "🗑️ File & history deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

module.exports = router;
