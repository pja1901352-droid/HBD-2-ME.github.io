// ⏳ CONTADOR
const fechaEvento = new Date("January 23, 2026 20:00:00").getTime();

setInterval(() => {
  const ahora = new Date().getTime();
  const diferencia = fechaEvento - ahora;
  if (diferencia < 0) return;

  document.getElementById("dias").innerText =
    Math.floor(diferencia / (1000 * 60 * 60 * 24));
  document.getElementById("horas").innerText =
    Math.floor((diferencia / (1000 * 60 * 60)) % 24);
  document.getElementById("minutos").innerText =
    Math.floor((diferencia / (1000 * 60)) % 60);
  document.getElementById("segundos").innerText =
    Math.floor((diferencia / 1000) % 60);
}, 1000);

// 📲 CONFIRMAR
function enviarWhats() {
  const nombre = document.getElementById("nombre").value.trim();
  const respuesta = document.getElementById("respuesta").value;

  if (nombre === "") {
    alert("Escribe tu nombre 😅");
    return;
  }

  if (respuesta === "") {
    alert("Elige una opción 👀");
    return;
  }

  if (respuesta === "si") {
    lanzarConfeti();
  } else {
    corazonesTristes();
  }

  const texto =
    respuesta === "si"
      ? "¡ahí te veo! 🥳"
      : "no podré ir 😢";

  const mensaje = `Hola! Soy ${nombre} y ${texto} a tu cumple 🎂`;
  const url =
    "https://wa.me/5215575357485?text=" +
    encodeURIComponent(mensaje);

  setTimeout(() => {
    window.location.href = url;
  }, 1200);
}

// 🎉 CONFETI
function lanzarConfeti() {
  for (let i = 0; i < 100; i++) {
    const confeti = document.createElement("div");
    confeti.className = "confeti";
    confeti.style.left = Math.random() * 100 + "vw";
    confeti.style.backgroundColor =
      `hsl(${Math.random() * 360}, 80%, 60%)`;
    confeti.style.animationDuration =
      Math.random() * 2 + 2 + "s";

    document.body.appendChild(confeti);
    setTimeout(() => confeti.remove(), 4000);
  }
}

// 💔 CORAZONES
function corazonesTristes() {
  for (let i = 0; i < 20; i++) {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.innerText = "💔";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.top = "-20px"
    heart.style.animationDuration =
      Math.random() * 1 + 1.5 + "s";

    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 2000);
  }
}
