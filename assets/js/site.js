/* FOSSapalooza: sticky header and the pause button for the topic tapes.
   The page still works without this file: the small logo stays in the header
   and the topics show as a still list. */
(function () {
  "use strict";

  // Sticky header: once the big hero logo scrolls out of view, the bar turns solid
  // and shows the small logo (styles in main.css under "Header bar").
  var bar = document.getElementById("site-bar");
  var heroLogo = document.querySelector(".hero-logo");
  if (bar && heroLogo && "IntersectionObserver" in window) {
    new IntersectionObserver(function (entries) {
      bar.classList.toggle("is-stuck", !entries[0].isIntersecting);
    }).observe(heroLogo);
  }

  // Pause button for the moving topic tapes. The choice is remembered on this device.
  // The button and the topics section both get the is-paused class.
  var topics = document.querySelector(".topics");
  var button = document.querySelector(".topics-pause");
  if (!topics || !button) return;
  var key = "fossapalooza-topics-paused";
  var paused = false;
  try { paused = localStorage.getItem(key) === "1"; } catch (e) {}
  function show() {
    topics.classList.toggle("is-paused", paused);
    button.classList.toggle("is-paused", paused);
  }
  show();
  button.hidden = false;
  button.addEventListener("click", function () {
    paused = !paused;
    show();
    try { localStorage.setItem(key, paused ? "1" : "0"); } catch (e) {}
  });
})();

/* Speakers: a new random order on every visit, then only the first two rows until
   "Show all speakers" is pressed. How many cards fit in two rows is set in main.css. */
(function () {
  "use strict";
  var list = document.getElementById("speaker-list");
  if (!list) return;
  var items = Array.prototype.slice.call(list.children);
  for (var i = items.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var swap = items[i]; items[i] = items[j]; items[j] = swap;
  }
  items.forEach(function (li) { list.appendChild(li); });
  list.classList.add("is-ready");

  // Without the .js class (very old browsers) every speaker stays on show, so the button isn't needed.
  var button = document.querySelector(".speakers-more");
  if (!button || !document.documentElement.classList.contains("js")) return;
  var label = button.querySelector("span");
  function show(open) {
    list.classList.toggle("is-open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
    label.textContent = open ? button.getAttribute("data-less") : button.getAttribute("data-more");
  }
  button.hidden = false;
  button.addEventListener("click", function () {
    var open = button.getAttribute("aria-expanded") !== "true";
    show(open);
    // Closing the long list can leave the button far above the window, so bring it back to the middle of it.
    if (!open) button.scrollIntoView({ block: "center" });
  });
})();