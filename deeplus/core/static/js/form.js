document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("approachForm");
  const popup = document.getElementById("popup");
  const uniqueCodeEl = document.getElementById("uniqueCode");

  function generateCode(length = 25) {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let result = "";
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get field values
    let fname = document.getElementById("id_first_name").value.trim();
    let lname = document.getElementById("id_last_name").value.trim();
    let mobile = document.getElementById("id_mobile").value.trim();
    let email = document.getElementById("id_email").value.trim();

    // Regex
    let nameRegex = /^[A-Za-z\s]+$/;
    let mobileRegex = /^[0-9]{10}$/;
    let emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

    // ✅ Validations
    if (!nameRegex.test(fname) || !nameRegex.test(lname)) {
      alert("Name should only contain letters");
      return;
    }
    if (!mobileRegex.test(mobile)) {
      alert("Enter valid 10 digit mobile number");
      return;
    }
    if (!emailRegex.test(email) || !email.endsWith(".com")) {
      alert("Enter valid email ending with .com");
      return;
    }

    // ✅ Submit via AJAX
    const formData = new FormData(form);

    fetch("", {
      method: "POST",
      body: formData,
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          // Generate & show unique code
          let code = generateCode(25);
          uniqueCodeEl.textContent = code;

          popup.style.display = "flex"; // Show popup
        } else {
          alert("Form error: " + JSON.stringify(data.errors));
        }
      })
      .catch((err) => console.error("Error:", err));
  });
});
