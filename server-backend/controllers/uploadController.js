// controllers/uploadController.js
const XLSX = require('xlsx');
const DataRow = require('../models/DataRow');

exports.uploadExcel = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });

    const workbook = XLSX.read(req.file.buffer, { type: 'buffer' });
    const docs = [];

    workbook.SheetNames.forEach(sheetName => {
      const worksheet = workbook.Sheets[sheetName];
      const rows = XLSX.utils.sheet_to_json(worksheet, { defval: null }); // array of objects
      rows.forEach(row => {
        docs.push({
          data: row,
          sheetName,
          uploadedBy: req.user?.id,
          uploadedAt: new Date()
        });
      });
    });

    if (docs.length === 0) return res.status(400).json({ msg: 'No rows found in spreadsheet' });

    const inserted = await DataRow.insertMany(docs);
    res.json({ insertedCount: inserted.length, message: 'Upload successful' });
  } catch (err) {
    console.error('Upload parse error:', err);
    res.status(500).json({ msg: 'Error parsing/storing file' });
  }
};

exports.getData = async (req, res) => {
  try {
    const { sheet, page = 1, limit = 50 } = req.query;
    const filter = {};
    if (sheet) filter.sheetName = sheet;
    const docs = await DataRow.find(filter)
      .sort({ uploadedAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit));
    res.json({ docs });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: 'Server error' });
  }
};
