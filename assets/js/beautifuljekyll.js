// Dean Attali / Beautiful Jekyll 2023, rewritten without jQuery

document.addEventListener("DOMContentLoaded", function() {
  // Code that scrolls sideways has to be reachable with the keyboard
  document.querySelectorAll("pre").forEach(function(pre) {
    if (pre.scrollWidth > pre.clientWidth) {
      pre.tabIndex = 0;
    }
  });

  // Search is a modal <dialog>, so the browser closes it with Escape, keeps the page behind it out
  // of reach and gives focus back to the button that opened it. search.js finds the posts.
  const search = document.getElementById("beautifuljekyll-search-overlay");
  if (!search) {
    return;
  }

  document.getElementById("nav-search-link").addEventListener("click", function() {
    const input = document.getElementById("nav-search-input");
    search.showModal();
    input.focus();
    input.select();
  });

  document.getElementById("nav-search-exit").addEventListener("click", function() {
    search.close();
  });

  // Clicking the background closes the search
  search.addEventListener("click", function(e) {
    if (e.target === search || e.target.id === "search-panel") {
      search.close();
    }
  });
});
