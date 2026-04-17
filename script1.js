console.log("FC listo 💖");

// ===============================
// 🌟 DATOS
// ===============================
const palabras = ["Te quiero", "Eres especial", "Un añito mas, yupiiii", "Vampira xd", "Gracias por todo", "<3", "Presiona la pantalla" ];
const mensajesExplosion = [" Feliz cumpleaños yeeii ✨", " Un añito más, yupiii 🌟 ", " Te deseo lo mejorcito 😊", " Gracias por estar aqui 💖"];

let lluviaActiva = null;
let escribiendo = null;
let index = 0;

// ===============================
// 🌧️ LLUVIA
// ===============================
function crearPalabra() {
  const contenedor = document.getElementById("lluvia");
  if (!contenedor) return;

  const palabra = document.createElement("div");

  palabra.textContent = palabras[Math.floor(Math.random() * palabras.length)];
  palabra.style.position = "absolute";
  palabra.style.left = Math.random() * window.innerWidth + "px";
  palabra.style.top = "-50px";
  palabra.style.fontSize = (18 + Math.random() * 12) + "px";
  palabra.style.color = ["#ff80ab","#d81b60","#f50057","#8e24aa"][Math.floor(Math.random()*4)];
  palabra.style.fontWeight = "bold";
  palabra.style.animation = `caer ${3 + Math.random() * 3}s linear forwards`;

  contenedor.appendChild(palabra);

  setTimeout(() => palabra.remove(), 6000);
}

// ===============================
// 💥 EXPLOSIONES (SOLO EN LLUVIA CLICK)
// ===============================
function crearExplosion(x, y) {
  const contenedor = document.getElementById("lluvia");
  if (!contenedor) return;

  const explosion = document.createElement("div");
  explosion.className = "explosion";
  explosion.textContent =
    mensajesExplosion[Math.floor(Math.random() * mensajesExplosion.length)];

  explosion.style.left = x + "px";
  explosion.style.top = y + "px";

  contenedor.appendChild(explosion);

  setTimeout(() => explosion.remove(), 1000);
}

// CLICK SOLO EN LLUVIA
const apartadoLluvia = document.getElementById("apartado-lluvia");

if (apartadoLluvia) {
  apartadoLluvia.addEventListener("click", (e) => {
    if (e.target.id !== "btn-atras") {
      const rect = apartadoLluvia.getBoundingClientRect();
      crearExplosion(e.clientX - rect.left, e.clientY - rect.top);
    }
  });
}

// ===============================
// 💌 MOSTRAR TEXTO
// ===============================
function mostrarResultado(texto) {
  const r = document.getElementById("resultado");
  if (r) r.innerHTML = texto;
}

// ===============================
// 🧹 OCULTAR TODO
// ===============================
function ocultarTodo() {
  const ids = [
    "principal",
    "apartado-lluvia",
    "apartado-pregunta",
    "apartado-carta"
  ];

  ids.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.style.display = "none";
  });
}

// ===============================
// 🌹 OPCIÓN 1 = LLUVIA
// ===============================
document.getElementById("opcion1").addEventListener("click", () => {
  ocultarTodo();

  document.getElementById("apartado-lluvia").style.display = "block";

  if (lluviaActiva) clearInterval(lluviaActiva);
  lluviaActiva = setInterval(crearPalabra, 400);
});

// ===============================
// ❓ OPCIÓN 2 = PREGUNTA
// ===============================
document.getElementById("opcion2").addEventListener("click", () => {
  ocultarTodo();

  document.getElementById("apartado-pregunta").style.display = "flex";

  // explosiones de entrada
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      crearExplosion(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight
      );
    }, i * 200);
  }
});

// ===============================
// 💖 OPCIÓN 3 = CARTA
// ===============================
document.getElementById("opcion3").addEventListener("click", () => {
  ocultarTodo();

  document.getElementById("apartado-carta").style.display = "flex";

  setTimeout(() => {
    escribirCarta();
  }, 300);
});

// ===============================
// 🔙 BOTONES ATRÁS
// ===============================
document.getElementById("btn-atras").addEventListener("click", () => {
  ocultarTodo();
  document.getElementById("principal").style.display = "block";

  clearInterval(lluviaActiva);
  lluviaActiva = null;

  document.getElementById("lluvia").innerHTML = "";
});

document.getElementById("btn-atras-pregunta").addEventListener("click", () => {
  ocultarTodo();
  document.getElementById("principal").style.display = "block";
  document.getElementById("resultadoPregunta").innerHTML = "";
});

document.getElementById("btn-atras-carta").addEventListener("click", () => {
  ocultarTodo();
  document.getElementById("principal").style.display = "block";
});

// ===============================
// ❓ RESPUESTAS PREGUNTA
// ===============================
function respuesta1() {
  document.getElementById("resultadoPregunta").innerHTML =
    "Asuuuu no puedes responder una pregunta asi??, muy mal eh";
}

function respuesta2() {
  document.getElementById("resultadoPregunta").innerHTML =
    "Ya no te pases de chistosa, como que amarillo xd";
}

function respuesta3() {
  document.getElementById("resultadoPregunta").innerHTML = `
     Buenaaa si pudiste, estaba dificil que inteligencia la tuya xd 🎁<br><br>
    <button onclick="mostrarRegalo()">Abrir regalo 🎀</button>
  `;
}

// ===============================
// 🎁 REGALO
// ===============================
function mostrarRegalo() {
  document.getElementById("resultadoPregunta").innerHTML = `
    <div class="regalo-final">
      <img src="regalo.jpg" alt="Regalo especial">
      <p> Miraaaa te traje un panda 🐼, todo chiquito todo bonito :b <br>
      Me acuerdo que dijiste que querias uno, pero si no te gusta quizas un pony puede ser ASJKAJK 🙃</p>
    </div>
  `;

  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      crearExplosion(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight
      );
    }, i * 200);
  }
}

// ===============================
// ✍️ CARTA (MÁQUINA DE ESCRIBIR)
// ===============================
const textoCompleto = `
Sisi lo se...

Me tarde un poco mas de lo esperado, espero me puedas perdonar :( 

Solo quiero que sepas que eres muy importante y especial para mi, sabiendo lo que significas pues queria hacer alguito, o bueno almenos este pequeño detalle en un dia tan especial como hoy,
un dia en el que una personita nacio y tiempo despues me daria el gusto de hablar con ella sin imaginar lo valiosa e importante que se volveria.

Te deseo lo mejor y enserio espero que estes muy bien, gracias por dedicarme un poco de tu tiempo, yo en verdad disfruto hablar contigo, más alla de todo eso espero que la hayas con las personas que te quieren.
Gracias por quedarte a ver hasta el final, Feliz Cumpleaños GUTIII <3 🌟
`;

function escribirCarta() {
  const elemento = document.getElementById("texto-carta");
  if (!elemento) return;

  elemento.innerHTML = "";
  index = 0;

  clearInterval(escribiendo);

  escribiendo = setInterval(() => {
    if (index < textoCompleto.length) {
      elemento.innerHTML += textoCompleto.charAt(index);
      index++;
    } else {
      clearInterval(escribiendo);
    }
  }, 40);
}

// ===============================
// 🔐 CONTRASEÑA
// ===============================
const contraseñaCorrecta = "1604";

const pantalla = document.getElementById("pantalla-password");
const input = document.getElementById("inputPassword");
const boton = document.getElementById("btnEntrar");
const error = document.getElementById("errorPassword");

boton.addEventListener("click", verificarPassword);

input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") verificarPassword();
});

function verificarPassword() {
  if (input.value === contraseñaCorrecta) {
    pantalla.style.display = "none";
  } else {
    error.textContent = "❌ Oiga esa no es, ponga la que le dije xd";
    input.value = "";
  }
}