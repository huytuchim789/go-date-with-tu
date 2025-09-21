const noButton = document.getElementById("no-btn");
const yesButton = document.getElementById("yes-btn");
const popup = document.getElementById("popup");

noButton.addEventListener("mouseover", () => {
  noButton.style.position = "absolute";
  
  // Get button dimensions
  const btnRect = noButton.getBoundingClientRect();
  const btnWidth = btnRect.width;
  const btnHeight = btnRect.height;
  
  // Get viewport dimensions
  const viewportWidth = window.innerWidth;
  const viewportHeight = window.innerHeight;
  
  // Calculate maximum positions to keep button fully visible
  const maxX = viewportWidth - btnWidth - 20; // 20px padding from edge
  const maxY = viewportHeight - btnHeight - 20;
  
  // Generate random position within safe bounds
  const randomX = Math.random() * maxX + 10; // 10px minimum from left
  const randomY = Math.random() * maxY + 10; // 10px minimum from top
  
  noButton.style.left = randomX + "px";
  noButton.style.top = randomY + "px";
});

yesButton.addEventListener("click", () => {
  popup.style.display = "block";
});

popup.addEventListener("click", () => {
  popup.style.display = "none";
});

// Hide the popup initially
popup.style.display = "none";
