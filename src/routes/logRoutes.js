const express = require("express");
const router = express.Router();
const { insertLog } = require("../controllers/logController");

// 7. Insert a new log
router.post("/", insertLog);

module.exports = router;
