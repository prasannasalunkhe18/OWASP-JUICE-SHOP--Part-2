(function () {
  const form = document.getElementById("login-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const emailError = document.getElementById("email-error");
  const passwordError = document.getElementById("password-error");
  const formError = document.getElementById("form-error");
  const serverMessage = document.getElementById("server-message");
  const submitBtn = document.getElementById("submit-btn");

  function clearErrors() {
    emailError.textContent = "";
    passwordError.textContent = "";
    formError.textContent = "";
    serverMessage.textContent = "";
    serverMessage.classList.remove("success", "fail");
  }

  /**
   * Client-side rules: non-empty email/password, email contains "@", password length >= 8.
   * @returns {{ valid: boolean, emailMsg: string, passwordMsg: string, formMsg: string }}
   */
  function validateLogin(email, password) {
    const emailTrim = email.trim();
    const passwordVal = password;

    if (!emailTrim && !passwordVal) {
      return {
        valid: false,
        emailMsg: "Email is required.",
        passwordMsg: "Password is required.",
        formMsg: "",
      };
    }
    if (!emailTrim) {
      return {
        valid: false,
        emailMsg: "Email is required.",
        passwordMsg: "",
        formMsg: "",
      };
    }
    if (!passwordVal) {
      return {
        valid: false,
        emailMsg: "",
        passwordMsg: "Password is required.",
        formMsg: "",
      };
    }
    if (!emailTrim.includes("@")) {
      return {
        valid: false,
        emailMsg: "Email must contain '@'.",
        passwordMsg: "",
        formMsg: "",
      };
    }
    if (passwordVal.length < 8) {
      return {
        valid: false,
        emailMsg: "",
        passwordMsg: "Password must be at least 8 characters.",
        formMsg: "",
      };
    }
    return { valid: true, emailMsg: "", passwordMsg: "", formMsg: "" };
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    clearErrors();

    const result = validateLogin(emailInput.value, passwordInput.value);
    if (!result.valid) {
      emailError.textContent = result.emailMsg;
      passwordError.textContent = result.passwordMsg;
      formError.textContent = result.formMsg;
      return;
    }

    submitBtn.disabled = true;
    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: emailInput.value.trim(),
          password: passwordInput.value,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success) {
        serverMessage.textContent = data.message || "Server validation OK.";
        serverMessage.classList.add("success");
      } else {
        serverMessage.textContent = data.message || "Server rejected the request.";
        serverMessage.classList.add("fail");
      }
    } catch (err) {
      serverMessage.textContent = "Could not reach the server. Is it running (npm start)?";
      serverMessage.classList.add("fail");
    } finally {
      submitBtn.disabled = false;
    }
  });
})();
