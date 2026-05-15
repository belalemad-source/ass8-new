const Log = require("../models/Log");

// 7. Insert a new log into logs collection
const insertLog = async (req, res) => {
  try {
    const log = await Log.create(req.body);
    res.json({ acknowledged: true, insertedId: log._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { insertLog };
