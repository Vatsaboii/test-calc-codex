const { validateRequest } = require("../utils/validator");
const { calculate } = require("../services/calcService");

/**
 * Handle POST /calculate requests.
 */
async function handleCalculate(req, res) {
  try {
    const validation = validateRequest(req.body);

    if (!validation.valid) {
      return res.status(400).json({ error: validation.error });
    }

    const { num1, num2, operation } = req.body;
    const result = calculate(num1, num2, operation);

    return res.status(200).json({ result });
  } catch (err) {
    console.error("[Calculator] Error:", err.message);
    return res.status(500).json({ error: "Internal server error" });
  }
}

module.exports = { handleCalculate };
