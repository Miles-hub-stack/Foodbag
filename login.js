const eyeIcon = document.querySelector('.eye');
const passwordInput = document.querySelector('.pass');

eyeIcon.addEventListener('click', function() {
  // Toggle between password and text input type
  if (passwordInput.type === 'password') {
    passwordInput.type = 'text';
    // Change eye icon to show it's now visible
  } else {
    passwordInput.type = 'password';
    // Change eye icon back to eye-off
  }
});

// Make eye icon look clickable
eyeIcon.style.cursor = 'pointer';
