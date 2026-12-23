const printButton = document.getElementById("printResume");

if (printButton) {
  printButton.addEventListener("click", () => window.print());
}

document.getElementById("year").textContent = new Date().getFullYear();
