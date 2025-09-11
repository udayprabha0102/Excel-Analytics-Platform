// models/DataRow.js
const mongoose = require('mongoose');

const DataRowSchema = new mongoose.Schema({
  data: { type: mongoose.Schema.Types.Mixed, required: true }, // {ColName: value}
  sheetName: String,
  uploadedAt: { type: Date, default: Date.now },
  uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
});

module.exports = mongoose.model('DataRow', DataRowSchema);
