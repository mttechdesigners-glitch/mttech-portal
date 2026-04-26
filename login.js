document.addEventListener("DOMContentLoaded", () => {
  // Tab switching
  window.showTab = function(tabId) {
    document.querySelectorAll(".tab-content").forEach(form => form.style.display = "none");
    document.getElementById(tabId + "-form").style.display = "block";
  };

  // Handle Login
  function handleLogin(event) {
    event.preventDefault();
    const usernameInput = document.getElementById("login-username");
    const passwordInput = document.getElementById("login-password");

    if (usernameInput.value === "admin" && passwordInput.value === "1234") {
      alert("Login successful!");
      window.location.href = "services.html";
    } else {
      alert("Invalid credentials!");
    }

    usernameInput.value = "";
    passwordInput.value = "";
  }

  // Handle Register
  function handleRegister(event) {
    event.preventDefault();
    const regUser = document.getElementById("register-username");
    const regEmail = document.getElementById("register-email");
    const regPass = document.getElementById("register-password");

    alert("Registration submitted!");
    regUser.value = "";
    regEmail.value = "";
    regPass.value = "";
  }

  // Handle Reset Password
  function handleReset(event) {
    event.preventDefault();
    const resetEmail = document.getElementById("reset-email");

    alert("Password reset link sent!");
    resetEmail.value = "";
  }

  // Handle Verification
  function handleVerify(event) {
    event.preventDefault();
    const verifyCode = document.getElementById("verify-code");

    alert("Verification submitted!");
    verifyCode.value = "";
  }

  // Attach event listeners
  document.getElementById("login-form").addEventListener("submit", handleLogin);
  document.getElementById("register-form").addEventListener("submit", handleRegister);
  document.getElementById("reset-form").addEventListener("submit", handleReset);
  document.getElementById("verify-form").addEventListener("submit", handleVerify);
});
