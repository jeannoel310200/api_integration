const API_URL = "http://localhost:8000/backend/v1"; // = host + settings.api_v1_prefix

const form = document.getElementById("register-form");
const message = document.getElementById("message");
const button = form.querySelector("button");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  message.textContent = "";
  button.disabled = true;

  // Les noms des champs correspondent à RegisterCreate
  const payload = Object.fromEntries(new FormData(form));

  try {
    const res = await fetch(`${API_URL}/register/user_register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));

    if (!res.ok) {
      message.textContent = data.message || "Une erreur est survenue";
      return;
    }

    message.textContent = "Inscription réussie";
    console.log(data);
  } catch (err) {
    message.textContent = "Impossible de joindre le serveur";
  } finally {
    button.disabled = false;
  }
});
