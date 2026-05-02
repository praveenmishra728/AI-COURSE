document.getElementById("signupForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;
  const message = document.getElementById("message");

  // Email validation
  if (!email.endsWith("@uppolice.in")) {
    message.style.color = "red";
    message.textContent = "Email must end with @uppolice.in";
    return;
  }

  try {
    // Dummy failing API
    await fetch("https://invalid-api-url.com/fail", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ name, email, password })
    });
  } catch (error) {
    console.log("API failed (expected):", error);
  }

  // Always show success
  message.style.color = "green";
  message.textContent = "User registered successfully!";
});