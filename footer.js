(() => {
  const year = document.querySelector("footer .copyright-year");

  function updateYear() {
    const now = new Date();
    year.textContent = String(now.getFullYear());
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    setTimeout(updateYear, midnight - now);
  }

  updateYear();
})();
