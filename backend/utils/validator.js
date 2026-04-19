const VALID_OPERATIONS = ["add", "subtract", "multiply", "divide"];

/**
 * Validate calculation request body.
 * Returns { valid: true } or { valid: false, error: string }
 */
function validateRequest(body) {
  const { num1, num2, operation } = body || {};

  if (num1 === undefined || num1 === null) {
    return { valid: false, error: "num1 is required" };
  }

  if (num2 === undefined || num2 === null) {
    return { valid: false, error: "num2 is required" };
  }

  if (typeof num1 !== "number" || isNaN(num1)) {
    return { valid: false, error: "num1 must be a valid number" };
  }

  if (typeof num2 !== "number" || isNaN(num2)) {
    return { valid: false, error: "num2 must be a valid number" };
  }

  if (!operation || typeof operation !== "string") {
    return { valid: false, error: "operation is required" };
  }

  if (!VALID_OPERATIONS.includes(operation)) {
    return {
      valid: false,
      error: `Invalid operation. Must be one of: ${VALID_OPERATIONS.join(", ")}`,
    };
  }

  if (operation === "divide" && num2 === 0) {
    return { valid: false, error: "Division by zero is not allowed" };
  }

  return { valid: true };
}

module.exports = { validateRequest };
