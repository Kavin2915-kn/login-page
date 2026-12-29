(function () {
  "use strict";

  const API_URL = (window.AUTHFLOW_CONFIG?.API_URL ?? "").replace(/\/+$/, "");

  const EYE_ICON = `
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  `;

  const EYE_OFF_ICON = `
    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49" />
      <path d="M14.084 14.158a3 3 0 0 1-4.242-4.242" />
      <path d="M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143" />
      <path d="m2 2 20 20" />
    </svg>
  `;

  const form = document.getElementById("user-form");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const toggleBtn = document.getElementById("toggle-password");
  const messageEl = document.getElementById("form-message");
  const submitBtn = document.getElementById("submit-btn");

  function setMessage(text, type = "") {
    if (!text) {
      messageEl.textContent = "";
      messageEl.hidden = true;
      messageEl.className = "auth-message";
      return;
    }

    messageEl.textContent = text;
    messageEl.className = type ? `auth-message is-${type}` : "auth-message";
    messageEl.hidden = false;
  }

  function setLoading(loading) {
    submitBtn.disabled = loading;
    submitBtn.querySelector(".btn-label").textContent = loading ? "Saving..." : "Submit";
    submitBtn.querySelector(".btn-icon").style.display = loading ? "none" : "";
  }

  toggleBtn.innerHTML = EYE_ICON;
  toggleBtn.addEventListener("click", () => {
    const show = passwordInput.type === "password";
    passwordInput.type = show ? "text" : "password";
    toggleBtn.innerHTML = show ? EYE_OFF_ICON : EYE_ICON;
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setMessage("");

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
      setMessage("Please enter your email and password.", "error");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must contain at least 6 characters.", "error");
      return;
    }

    if (!API_URL) {
      setMessage("Backend API URL is not configured in frontend/config.js.", "error");
      return;
    }

    setLoading(true);

    try {
      const response = await fetch(`${API_URL}/submit`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        const detail =
          typeof data.detail === "string"
            ? data.detail
            : Array.isArray(data.detail)
              ? data.detail[0]?.msg || "Invalid input."
              : "Unable to save data. Please try again.";
        throw new Error(detail);
      }

      form.reset();
      passwordInput.type = "password";
      toggleBtn.innerHTML = EYE_ICON;
      setMessage(data.message || "Saved successfully.", "success");
    } catch (error) {
      const msg =
        error instanceof TypeError
          ? "Unable to connect to server. Please try again."
          : error.message;
      setMessage(msg, "error");
    } finally {
      setLoading(false);
    }
  });
})();
