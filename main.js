(function () {
  function reveal() {
    document.body.classList.add("is-loaded");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      requestAnimationFrame(reveal);
    });
  } else {
    requestAnimationFrame(reveal);
  }
})();
