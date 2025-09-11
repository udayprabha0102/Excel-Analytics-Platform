const mongoose = require("mongoose");

const HistorySchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    fileId: { type: mongoose.Schema.Types.ObjectId, ref: "File", required: true },
    action: { type: String },
    fileName: { type: String },
    chartType: { type: String },
    summary: { type: String }, // uploader name
  },
  { timestamps: true }
);

module.exports = mongoose.model("History", HistorySchema);
