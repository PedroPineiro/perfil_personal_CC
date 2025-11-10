// Parte 1: Selección de elementos
const nombre = document.getElementById("nombre");
const profesion = document.getElementById("profesion");
const descripcion = document.getElementById("descripcion");
const email = document.getElementById("email");
const telefono = document.getElementById("telefono");
const ciudad = document.getElementById("ciudad");
const infoExtra = document.getElementById("info-extra");
const mensajeFooter = document.getElementById("mensaje-footer");

const container = document.querySelector(".container");
const btnOcultarHabilidades = document.getElementById(
  "btn-ocultar-habilidades"
);
const btnTema = document.getElementById("btn-tema");
const btnMostrarInfoExtra = document.getElementById("btn-mostrar-info");
const habilidades = document.querySelectorAll(".habilidad");
const habilidad = document.querySelector(".habilidad");
const listaHabilidades = document.getElementById("lista-habilidades");
const footer = document.querySelector("footer");

// Parte 2: Cambiar textos
container.addEventListener("click", (e) => {
  const target = e.target;

  if (target.id === "btn-cambiar-nombre") {
    let valorNombre = prompt("Escribe tu nombre: ");
    nombre.textContent = valorNombre;
    // Parte 6: Modificar estilos y contenido
    footer.innerHTML = `<span>Perfil actualizado para ${valorNombre}</span>`;
    nombre.setAttribute("data-usuario", `${valorNombre}`);
    console.log(nombre.getAttribute("data-usuario"));
  }

  if (target.id === "btn-cambiar-profesion") {
    let valorProfesion = prompt("Escribe tu profesion: ");
    profesion.textContent = valorProfesion;
  }

  if (target.id === "btn-editar-desc") {
    let valorDescripcion = prompt("Escribe tu descripcion: ");
    descripcion.textContent = valorDescripcion;
  }

  if (target.id === "btn-cambiar-email") {
    let valorEmail = prompt("Escribe tu email: ");
    email.textContent = valorEmail;
  }

  // Parte 3: Añadir elementos
  if (target.id === "btn-añadir-habilidad") {
    const nuevaHabilidad = document.createElement("div");
    nuevaHabilidad.classList.add("habilidad");
    nuevaHabilidad.textContent = prompt(
      "Introduce el texto para la habilidad: "
    );
    listaHabilidades.appendChild(nuevaHabilidad);
  }

  // Parte 4: Mostrar/Ocultar elementos
  if (target.id === "btn-ocultar-habilidades") {
    listaHabilidades.classList.toggle("oculto");
    if (listaHabilidades.classList.contains("oculto")) {
      btnOcultarHabilidades.textContent = "Mostrar Habilidades";
    } else {
      btnOcultarHabilidades.textContent = "Ocultar Habilidades";
    }
  }
  if (target.id === "btn-mostrar-info") {
    infoExtra.classList.toggle("oculto");
    if (infoExtra.classList.contains("oculto")) {
      btnMostrarInfoExtra.textContent = "Mostrar Informacion Extra";
    } else {
      btnMostrarInfoExtra.textContent = "Ocultar Informacion Extra";
    }
  }

  // Parte 5: Cambiar tema
  if (target.id === "btn-tema") {
    document.body.classList.toggle("tema-oscuro");
    if (document.body.classList.contains("tema-oscuro")) {
      btnTema.textContent = "Modo Claro";
    } else {
      btnTema.textContent = "Modo Oscuro";
    }
  }
});

// Parte 7: Eliminar elementos
listaHabilidades.addEventListener("click", function (event) {
  const target = event.target;

  console.log("Eliminando: " + target.textContent);
  target.remove();
});

// Parte 8: Navegación DOM
function parte8(){
    const primeraHabilidad = listaHabilidades.firstElementChild;
    console.log(primeraHabilidad.textContent)
    console.log(primeraHabilidad.parentElement.textContent);
    console.log(listaHabilidades.children.length);
}
parte8()

