console.log("JavaScript is working!");
let clickSound = new Audio("sounds/click.wav");

function playClickSound() {
  clickSound.currentTime = 0;
  clickSound.play();
}

function hideText() {
  document.getElementById("family1").classList.add("hide");
  document.getElementById("family2").classList.add("hide");
  document.getElementById("family3").classList.add("hide");
}

function showGlora() {
  playClickSound();
  document.getElementById("reset").classList.add("moved");
  document.getElementById("reset").classList.add("corner");

  document.getElementById("glora").src = "images/Hailey1.png";
  document.getElementById("poster").src = "images/Phil3.png";

  hideText();
  document.getElementById("family1").classList.remove("hide");
}

function showClaire() {
  playClickSound();
  document.getElementById("reset").classList.add("moved");
  document.getElementById("reset").classList.add("corner");

  document.getElementById("claire").src = "images/Camfam.png";
  document.getElementById("poster").src = "images/Lilly.png";

  hideText();
  document.getElementById("family2").classList.remove("hide");
}

function showLili() {
  playClickSound();
  document.getElementById("reset").classList.add("moved");
  document.getElementById("reset").classList.add("corner");

  document.getElementById("lili").src = "images/jay.png";
  document.getElementById("poster").src = "images/Gloria.png";

  hideText();
  document.getElementById("family3").classList.remove("hide");
}

function resetImages() {
  document.getElementById("glora").src = "images/fam1.png";
  document.getElementById("claire").src = "images/fam2.png";
  document.getElementById("lili").src = "images/fam3.png";
  document.getElementById("poster").src = "images/poster copy.png";

  document.getElementById("reset").classList.remove("corner");
  hideText();
}

function hideCenterPicture() {
  const picture = document.getElementById("modernfam");

  if (picture) {
    picture.classList.add("hide");
  }
}
