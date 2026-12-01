var holeContent = document.getElementById("hole-content");
var digButton = document.getElementById("dig-button");
var mabelButton = document.getElementById("mabel-button");
var lowDrumSound = document.getElementById("low-drum-sound");
var beakBtn = document.getElementById("beak-btn");

beakBtn.addEventListener("click", function(e) {
  e.preventDefault();
  
  if (beakBtn.disabled) return;
  
  var soundDiv = document.createElement("div");
  soundDiv.style.cssText = "margin-top:1rem;padding:0.8rem;border-left:2px solid #a8d5e2;background:#112233;color:#cde6f1;font-style:italic;";
  soundDiv.innerHTML = "<span>my beak goes down and disappears into the dark — only the low drum thumps, like something deep is holding its breath</span>";
  holeContent.appendChild(soundDiv);
  
  var audio = new Audio("sounds/low-drum.wav");
  audio.play();
  
  beakBtn.disabled = true;
  beakBtn.innerHTML = "beak is down — listening";
  holeContent.style.height = "100px";
});

document.body.addEventListener("click", function(e) {
  if (e.target.classList.contains("tap") && e.target.id !== "dig-button" && !e.target.disabled) {
    holeContent.innerHTML = "";
    beakBtn.disabled = false;
    beakBtn.innerHTML = "drop beak in";
    holeContent.style.height = "80px";
    holeContent.dataset.depth = 0;
    holeContent.innerHTML = "The hole waits here, empty as the dark before the first rain. I will not say why I dig it — only that the dirt feels different when I press my beak into it, like something older is holding its breath beneath the ground.";
  }
});
