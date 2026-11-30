(function () {
  "use strict";
  // Samsung Tizen remote -> Calm Book keys.
  // D-pad (Left/Right/Up/Down) and OK already arrive as Arrow* / Enter.
  var MAP = {
    403: "a",        // Red    -> reveal answer
    404: "w",        // Green  -> tracking line forward
    405: "r",        // Yellow -> read aloud / narration
    406: "g",        // Blue   -> parent screen
    10252: "p",      // Play/Pause -> autoplay narration
    415: "p",        // Play (some remotes)
    19: "p",         // Pause (some remotes)
    412: "ArrowLeft",   // Rewind  -> previous page
    417: "ArrowRight"   // FF      -> next page
  };
  var NAMES = {
    ColorF0Red: 403, ColorF1Green: 404, ColorF2Yellow: 405, ColorF3Blue: 406,
    MediaPlayPause: 10252, MediaPlay: 415, MediaPause: 19,
    MediaRewind: 412, MediaFastForward: 417
  };
  var BACK_CODES = { 10009: 1, 461: 1 };
  var BACK_NAMES = { Back: 1, XF86Back: 1, BrowserBack: 1 };
  var synthing = false;

  function synth(key) {
    synthing = true;
    try {
      var ev;
      try {
        ev = new KeyboardEvent("keydown", { key: key, bubbles: true, cancelable: true });
      } catch (e) {
        ev = document.createEvent("KeyboardEvent");
        ev.initKeyboardEvent("keydown", true, true, window, key, 0, "", false, "");
      }
      document.dispatchEvent(ev);
    } finally { synthing = false; }
  }

  document.addEventListener("keydown", function (e) {
    if (synthing) return;                    // ignore our own synthetic events
    if (e.keyCode === 10009 || BACK_CODES[e.keyCode] || BACK_NAMES[e.key]) {
      e.preventDefault();                     // Back: story menu, not app exit
      synth("Escape");
      return;
    }
    var target = MAP[e.keyCode] || MAP[NAMES[e.key]];
    if (target) {
      e.preventDefault();
      synth(target);
    }
  }, true);
})();
