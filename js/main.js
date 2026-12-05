"use strict";
// Keep a single reading annotation expanded, with a fallback for browsers without details[name].
const annotations = [...document.querySelectorAll('.window-body details')];
annotations.forEach(note => note.addEventListener("toggle", () => {
  if (note.open) annotations.forEach(other => { if (other !== note) other.open = false; });
}));
