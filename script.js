function upDate(previewPic) {
  console.log("Mouseover triggered on:", previewPic.alt);
  
  const displayDiv = document.getElementById("image");

  // Change the background image
  displayDiv.style.backgroundImage = `url('${previewPic.src}')`;

  // Change the text
  displayDiv.textContent = previewPic.alt;
}

function undo() {
  const displayDiv = document.getElementById("image");

  // Reset background and text
  displayDiv.style.backgroundImage = "url('')";
  displayDiv.textContent = "Hover over an image below to display here.";
}