document.addEventListener("DOMContentLoaded", () => {
  const inputField = document.getElementById("userInput");
  const btnProcess = document.getElementById("btnProcess");
  const displayOutput = document.getElementById("displayText");
  const operation = document.getElementById("operation");

  const handleProcess = () => {
    const value = inputField.value.trim();
    const op = operation.value;

    if (value === "") {
      displayOutput.innerText = "Input tidak boleh kosong!";
      return;
    }

    let result = "";

    if (op === "prima") {
      const num = parseInt(value);
      if (isNaN(num)) result = "Masukkan angka yang valid!";
      else
        result = isPrime(num)
          ? `${num} adalah Bilangan Prima`
          : `${num} BUKAN Bilangan Prima`;
    } else if (op === "palindrom") {
      result = isPalindrom(value)
        ? `"${value}" adalah Palindrom`
        : `"${value}" BUKAN Palindrom`;
    } else if (op === "faktorial") {
      const num = parseInt(value);
      if (isNaN(num) || num < 0) result = "Masukkan angka positif!";
      else result = `Faktorial dari ${num} adalah ${getFactorial(num)}`;
    }

    displayOutput.innerText = result;
  };

  // Fungsi Logika Matematika
  function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function isPalindrom(str) {
    const cleanStr = str.toLowerCase().replace(/[^a-zA-Z0-9]/g, "");
    return cleanStr === cleanStr.split("").reverse().join("");
  }

  function getFactorial(n) {
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
  }

  btnProcess.addEventListener("click", handleProcess);
});
