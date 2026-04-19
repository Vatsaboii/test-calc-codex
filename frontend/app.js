const num1Input = document.getElementById("num1");
const num2Input = document.getElementById("num2");
const operationSelect = document.getElementById("operation");
const calculateBtn = document.getElementById("calculateBtn");
const clearBtn = document.getElementById("clearBtn");
const resultDiv = document.getElementById("result");
const errorDiv = document.getElementById("error");

calculateBtn.addEventListener("click", async () => {
  hideMessages();

  const num1 = parseFloat(num1Input.value);
  const num2 = parseFloat(num2Input.value);
  const operation = operationSelect.value;

  if (isNaN(num1) || isNaN(num2)) {
    showError("Please enter valid numbers in both fields.");
    return;
  }

  try {
    const response = await fetch("/calculate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ num1, num2, operation }),
    });

    const data = await response.json();

    if (!response.ok) {
      showError(data.error || "Calculation failed.");
      return;
    }

    showResult(data.result);
  } catch (err) {
    showError("Could not connect to the server.");
  }
});

clearBtn.addEventListener("click", () => {
  num1Input.value = "";
  num2Input.value = "";
  operationSelect.selectedIndex = 0;
  hideMessages();
});

function showResult(value) {
  resultDiv.textContent = `Result: ${value}`;
  resultDiv.classList.remove("hidden");
}

function showError(message) {
  errorDiv.textContent = message;
  errorDiv.classList.remove("hidden");
}

function hideMessages() {
  resultDiv.classList.add("hidden");
  errorDiv.classList.add("hidden");
}
