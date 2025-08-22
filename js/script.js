// Utility: simulate sending OTP and storing it in localStorage
function sendOTP(phoneNumber) {
    const otp = Math.floor(1000 + Math.random() * 9000); // 4-digit OTP
    localStorage.setItem("otp", otp);
    localStorage.setItem("phone", phoneNumber);
    alert(`OTP sent to ${phoneNumber}: ${otp}`);
  }
  
  // Signup - Next Button Handler
  function handleSignupNext() {
    const phone = document.querySelector('input[type="tel"]').value;
    if (!phone) {
      alert("Please enter your phone number.");
      return;
    }
    sendOTP(phone);
    window.location.href = "otp.html";
  }
  
  // OTP Verification Handler
  function handleOTPVerify() {
    const userOtp = document.querySelector('input[type="text"]').value;
    const realOtp = localStorage.getItem("otp");
  
    if (userOtp === realOtp) {
      alert("OTP verified successfully!");
      window.location.href = "signup-success.html";
    } else {
      alert("Invalid OTP. Please try again.");
    }
  }
  
  // Resend OTP Handler
  function handleResendOTP() {
    const phone = localStorage.getItem("phone");
    if (phone) {
      sendOTP(phone);
    } else {
      alert("Phone number not found. Please start from the signup page.");
      window.location.href = "signup.html";
    }
  }
  
  // Password Reset - OTP Verify
  function handlePasswordOtpVerify() {
    const userOtp = document.querySelector('input[type="text"]').value;
    const realOtp = localStorage.getItem("otp");
  
    if (userOtp === realOtp) {
      window.location.href = "reset-password.html";
    } else {
      alert("Invalid OTP. Try again.");
    }
  }
  
  // Password Reset - Update Password
  function handleUpdatePassword() {
    const pass1 = document.querySelector('input[placeholder=\"New Password\"]').value;
    const pass2 = document.querySelector('input[placeholder=\"Confirm Password\"]').value;
  
    if (pass1 === pass2 && pass1.length >= 6) {
      alert("Password updated successfully!");
      window.location.href = "index.html";
    } else {
      alert("Passwords do not match or are too short.");
    }
  }
  
  // Attach event listeners
  document.addEventListener("DOMContentLoaded", () => {
    // For all forms, prevent default submission
    document.querySelectorAll("form").forEach(form => {
      form.addEventListener("submit", e => e.preventDefault());
    });
  
    // Add event listeners to buttons (based on current page)
    const page = window.location.pathname;
  
    if (page.includes("signup.html")) {
      document.querySelector(".button[href='otp.html']")?.addEventListener("click", handleSignupNext);
    }
  
    if (page.includes("otp.html")) {
      document.querySelector("button[type='submit']")?.addEventListener("click", handleOTPVerify);
      document.querySelector("button[type='button']")?.addEventListener("click", handleResendOTP);
    }
  
    if (page.includes("forgot-password.html")) {
      document.querySelector(".button[href='otp.html']")?.addEventListener("click", () => {
        const phone = document.querySelector('input[type=\"tel\"]').value;
        if (phone) {
          sendOTP(phone);
        }
      });
    }
  
    if (page.includes("reset-password.html")) {
      document.querySelector("button[type='submit']")?.addEventListener("click", handleUpdatePassword);
    }
  });

function goBack() {
    window.history.back();
  }
  

// recently added
