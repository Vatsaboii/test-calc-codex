const express = require("express");
const { handleCalculate } = require("../controllers/calcController");

const router = express.Router();

router.post("/calculate", handleCalculate);

module.exports = router;
