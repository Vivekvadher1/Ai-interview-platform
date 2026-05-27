const express = require("express");
const { runCode } = require("../controllers/codeExecutionController");
const router = express.Router();

router.post("/run" , runCode);

module.exports = router;