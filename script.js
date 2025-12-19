const steps = document.querySelectorAll(".step-content");
const stepIcons = document.querySelectorAll(".step");
const progress = document.getElementById("progressLine");

const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const sendBtn = document.getElementById("send");

const resumen = document.getElementById("resumen");
const modal = document.getElementById("modal");

let current = 0;

function updateUI() {
    steps.forEach((s, i) => s.classList.toggle("active", i === current));
    stepIcons.forEach((s, i) => s.classList.toggle("active", i <= current));

    progress.style.width = `${(current / (steps.length - 1)) * 100}%`;

    prevBtn.style.display = current === 0 ? "none" : "inline-block";
    nextBtn.style.display = current === steps.length - 1 ? "none" : "inline-block";
    sendBtn.style.display = current === steps.length - 1 ? "inline-block" : "none";

    if (current === 3) cargarResumen();
}

function cargarResumen() {
    resumen.innerHTML = `
        <p><b>Nombre:</b> ${nombre.value} ${apellido.value}</p>
        <p><b>Email:</b> ${email.value}</p>
        <p><b>Ciudad:</b> ${ciudad.value}</p>
    `;
}

nextBtn.onclick = () => current < steps.length - 1 && (current++, updateUI());
prevBtn.onclick = () => current > 0 && (current--, updateUI());

document.getElementById("wizardForm").onsubmit = e => {
    e.preventDefault();
    modal.style.display = "grid";
};

updateUI();
