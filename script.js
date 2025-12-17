const form = document.getElementById("registrationForm");
const submitBtn = document.getElementById("submitBtn");
const summary = document.getElementById("formSummary");

const fields = {
    username: v => v.length >= 3 || "Mínimo 3 caracteres",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || "Email inválido",
    password: v => 
        v.length >= 8 && /[A-Z]/.test(v) && /\d/.test(v) || 
        "Contraseña insegura",
    confirmPassword: v => 
        v === password.value || "No coinciden",
    age: v => v >= 18 || "Debes ser mayor de 18"
};

document.querySelectorAll("input").forEach(input => {
    input.addEventListener("input", () => validate(input));
});

terms.addEventListener("change", checkForm);

function validate(input) {
    const field = input.parentElement;
    const rule = fields[input.id];
    if (!rule) return;

    const result = rule(input.value);
    if (result === true) {
        field.classList.add("valid");
        field.classList.remove("invalid");
        field.querySelector(".msg").textContent = "";
    } else {
        field.classList.add("invalid");
        field.classList.remove("valid");
        field.querySelector(".msg").textContent = result;
    }
    checkForm();
}

function checkForm() {
    const valid =
        [...document.querySelectorAll(".field")]
            .every(f => f.classList.contains("valid")) &&
        terms.checked;

    submitBtn.disabled = !valid;
}

form.addEventListener("submit", e => {
    e.preventDefault();

    summary.innerHTML = `
        <h3>✔ Registro completado</h3>
        <p>Bienvenido <strong>${username.value}</strong></p>
        <p>${email.value}</p>
    `;
    summary.classList.add("show");

    setTimeout(() => location.reload(), 3000);
});
