// Optional nicety: gently redirect back to the login page after a short delay.
(function () {
  const successMessage = document.getElementById('successMessage');
  const redirectDelayMs = 1800;

  setTimeout(function () {
    if (document.visibilityState === 'visible') {
      successMessage.textContent = 'All set. Taking you to your dashboard…';
    }
  }, 700);

  // After a short pause, keep the demo loop by returning to login
  setTimeout(function () {
    // Comment the next line out if you prefer to remain on this page
    // window.location.href = 'index.html';
  }, redirectDelayMs);
})();


