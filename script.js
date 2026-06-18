document.querySelectorAll("nav a").forEach(link => {
  if (link.href === location.href) {
    link.style.color = "#38bdf8";
  }
});