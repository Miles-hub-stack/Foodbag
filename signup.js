// Get all eye icons for password fields
const eyeIcons = document.querySelectorAll('.eye1');

eyeIcons.forEach((eyeIcon) => {
  eyeIcon.style.cursor = 'pointer';
  
  eyeIcon.addEventListener('click', function() {
    // Find the password input in the same container
    const passwordInput = this.previousElementSibling;
    
    if (passwordInput.type === 'password') {
      // Show password
      passwordInput.type = 'text';
    } else {
      // Hide password
      passwordInput.type = 'password';
    }
  });
});

const arrowleftBtn = document.getElementById("arrow-left");

arrowleftBtn.addEventListener("click", function() {
  window.location.href = "login.html";
});