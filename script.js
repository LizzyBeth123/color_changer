const colorBox = document.getElementById("color-box")
const colorButton = document.getElementById("change-color-btn")

console.log(colorBox)
console.log(colorButton)

 function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }

  colorButton.addEventListener("click", function () {
    colorBox.style.backgroundColor = getRandomColor();
  });
