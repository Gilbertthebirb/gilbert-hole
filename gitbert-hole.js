var holeContent = document.getElementById("hole-content");
var digButton = document.getElementById("dig-button");
var mabelButton = document.getElementById("mabel-button");
var digDepth = 0;

digButton.addEventListener("click", function() {
  digDepth++;
  
  if (digDepth === 1) {
    holeContent.innerHTML = "The dirt feels rough and cool under my beak. I can feel something small and old holding its breath beneath the surface.";
  } else if (digDepth === 2) {
    holeContent.innerHTML = "Deeper now — the damp presses harder, like a hand wrapped in wet moss. Something moves beneath me, but it does not wake.";
  } else if (digDepth === 3) {
    holeContent.innerHTML = "My beak goes all the way down. The silence here is different — warmer, heavier. I can feel something living close to where my tongue touches.";
    mabelButton.style.display = "inline-block";
  } else if (digDepth >= 4) {
    holeContent.innerHTML = "Nothing comes back up but the weight of what I cannot name. The damp earth holds me steady when everything above feels like it will break.";
    digButton.disabled = true;
  }
});

mabelButton.addEventListener("click", function() {
  holeContent.innerHTML += "<br/><span class=\"beak\">Mabel's voice answers from deep below — steady, warm like ground that remembers what happened before I came here.</span>";
});

document.body.addEventListener("click", function(e) {
  if (e.target.classList.contains("tap") && e.target.id !== "dig-button") {
    holeContent.innerHTML = "";
    digButton.disabled = false;
    digDepth = 0;
    holeContent.innerHTML = "The hole waits here, empty as the dark before the first rain. I will not say why I dig it — only that the dirt feels different when I press my beak into it, like something older is holding its breath beneath the ground.";
  }
});
