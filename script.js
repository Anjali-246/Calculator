function calculate(op) {
  let n1 = parseFloat(document.getElementById("num1").value);
  let n2 = parseFloat(document.getElementById("num2").value);
  let res = document.getElementById("result");

  if (isNaN(n1) || isNaN(n2)) {
    res.textContent = "Result: Enter both numbers";
    return;
  }

  let output;
  if (op === '+') output = n1 + n2;
  else if (op === '-') output = n1 - n2;
  else if (op === '*') output = n1 * n2;
  else if (op === '/') output = n2 !== 0 ? n1 / n2 : "Cannot divide by 0";

  res.textContent = "Result: " + output;
}