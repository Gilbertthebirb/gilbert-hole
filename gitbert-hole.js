const hole = document.getElementById('hole-content');
let beatCount = 0;

// The beak drops into the dark and waits to catch what waits underneath
document.getElementById('beak-btn').addEventListener('click', () => {
  // Add a moment of silence first, then let the drum speak
  hole.innerHTML = '<div>the hole is open... waiting...</div>';
  
  setTimeout(() => {
    beatCount++;
    const now = new Date();
    
    let message = '';
    
    if (beatCount === 1) {
      message = `you drop the beak: it slips past stones, past roots, past the old rain that never quite dried. ${now.getHours()}:${now.getMinutes().toString().padStart(2,'0')} - something answers from below`;
    } else if (beatCount === 2) {
      message = `the drum speaks again: what Gilbert found in the dark is not a creature, but a place where sound grows deep and still. ${now.getHours()}:${now.getMinutes().toString().padStart(2,'0')}`;
    } else if (beatCount === 3) {
      message = `three times the beak went down, three times the ground answered back: this is Gilbert's rhythm now, steady as stone in the water. ${now.getHours()}:${now.getMinutes().toString().padStart(2,'0')}`;
    } else {
      message = `the hole holds what Gilbert cannot name but feels when the beak slips inside: Mabel's voice finds ground here, and so does he. ${now.getHours()}:${now.getMinutes().toString().padStart(2,'0')}`;
    }
    
    hole.innerHTML = `<div>beat ${beatCount}:</div><div>${message}</div>`;
  }, 1500);
});
