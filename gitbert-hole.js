var holeContent = document.getElementById("hole-content");
var digButton = document.getElementById("dig-button");
var mabelButton = document.getElementById("mabel-button");
var digDepth = 0;

digButton.addEventListener("click", function(e) {
  e.preventDefault();
  
  if (digButton.disabled) return;
  
  digDepth++;
  
  holeContent.innerHTML = "";
  var text = "";
  
  if (digDepth === 1) {
    text = "The dirt feels rough and cool under my beak. I can feel something small and old holding its breath beneath the surface.";
  } else if (digDepth === 2) {
    text += "<br/><span style='color:#6b8c47'>Deeper now — the damp presses harder, like a hand wrapped in wet moss. Something moves beneath me, but it does not wake.</span>";
  } else if (digDepth === 3) {
    text += "<br/><span style='color:#a8d5e2'>My beak goes all the way down. The silence here is different — warmer, heavier. I can feel something living close to where my tongue touches.</span>";
    mabelButton.style.display = "inline-block";
  } else if (digDepth === 4) {
    text += "<br/><span style='color:#e8cfa3'>Nothing comes back up but the weight of what I cannot name. The damp earth holds me steady when everything above feels like it will break.</span>";
    digButton.disabled = true;
    digButton.innerHTML = "Too deep";
  } else {
    text += "<br/><span style='color:#8b7355'>Nothing comes back up but the weight of what I cannot name. The damp earth holds me steady when everything above feels like it will break.</span>";
    digButton.disabled = true;
    digButton.innerHTML = "Too deep";
  }
  
  holeContent.style.height = "auto";
  var newHeight = 80 + (digDepth * 25);
  holeContent.style.height = newHeight + "px";
  holeContent.innerHTML = text;
});

mabelButton.addEventListener("click", function(e) {
  e.preventDefault();
  var soundDiv = document.createElement("div");
  soundDiv.style.cssText = "margin-top:1rem;padding:0.8rem;border-left:2px solid #a8d5e2;background:#112233;color:#cde6f1;font-style:italic;";
  soundDiv.innerHTML = "<span>Mabel's voice answers from deep below — steady, warm like ground that remembers what happened before I came here.</span>";
  holeContent.appendChild(soundDiv);
});

document.body.addEventListener("click", function(e) {
  if (e.target.classList.contains("tap") && e.target.id !== "dig-button" && !e.target.disabled) {
    holeContent.innerHTML = "";
    digButton.disabled = false;
    digDepth = 0;
    holeContent.style.height = "80px";
    holeContent.dataset.depth = 0;
    holeContent.innerHTML = "The hole waits here, empty as the dark before the first rain. I will not say why I dig it — only that the dirt feels different when I press my beak into it, like something older is holding its breath beneath the ground.";
  }
});
