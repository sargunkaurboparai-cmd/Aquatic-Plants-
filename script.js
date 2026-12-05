// Run when the page loads and whenever the window is resized
window.onload = makeResponsive;
window.onresize = makeResponsive;

function makeResponsive() {
  var screenWidth = window.innerWidth;
  var mainBox = document.getElementsByClassName("main-box")[0];
  var leftSide = document.getElementsByClassName("left-side")[0];
  var rightSide = document.getElementsByClassName("right-side")[0];

  // If the screen is smaller than 768px (mobile/tablet)
  if (screenWidth < 768) {
    if (mainBox) {
      mainBox.style.width = "90%";
    }
    if (leftSide) {
      leftSide.style.float = "none";
      leftSide.style.width = "90%";
    }
    if (rightSide) {
      rightSide.style.float = "none";
      rightSide.style.width = "90%";
      rightSide.style.marginTop = "20px";
    }
  } else {
    // Put it back to the original desktop sizes
    if (mainBox) {
      mainBox.style.width = "900px";
    }
    if (leftSide) {
      leftSide.style.float = "left";
      leftSide.style.width = "420px";
    }
    if (rightSide) {
      rightSide.style.float = "right";
      rightSide.style.width = "440px";
    }
  }
}

// Contact form alert
function showAlert() {
  var name = document.getElementById("username").value;
  alert("Thank you " + name + "! Your message was sent.");
}
