// Estado central de la aplicacion
let tarjetas = [];
let idContador = 1;

// Genera un ID unico para cada tarjeta
const generarId = () => idContador++;

// Obtiene el valor de un campo y lo limpia
const leerCampo = (selector) => {
  const campo = document.querySelector(selector);
  const valor = campo.value.trim();
  campo.value = "";
  return valor;
};

// Referencias del DOM
const galeria = document.querySelector("#galeria");
const btnAgregar = document.querySelector("#btn-agregar");
const btnsFiltro = document.querySelectorAll(".btn-filtro");

function crearElementoTarjeta({ id, titulo, descripcion, categoria }) {
  const tarjeta = document.createElement("article");
  tarjeta.classList.add("tarjeta", `categoria-${categoria}`);
  tarjeta.dataset.id = id;

  tarjeta.innerHTML = `
    <span class="badge">${categoria}</span>
    <h3>${titulo}</h3>
    <p>${descripcion}</p>
    <button class="btn-eliminar" data-id="${id}">Eliminar</button>
  `;

  return tarjeta;
}

function actualizarContador() {
  const visibles = galeria.querySelectorAll(".tarjeta:not(.oculta)").length;
  let contador = document.querySelector("#contador");

  if (!contador) {
    contador = document.createElement("p");
    contador.id = "contador";
    document.querySelector("#filtros").insertAdjacentElement("afterend", contador);
  }

  contador.textContent = `Mostrando ${visibles} tarjeta(s)`;

  const sinTarjetas = galeria.querySelectorAll(".tarjeta").length === 0;
  const msgVacio = galeria.querySelector(".mensaje-vacio");

  if (sinTarjetas && !msgVacio) {
    galeria.innerHTML = '<p class="mensaje-vacio">No hay tarjetas. Crea la primera usando el formulario.</p>';
  }

  if (!sinTarjetas && msgVacio) {
    msgVacio.remove();
  }
}

function agregarTarjeta() {
  const titulo = leerCampo("#input-titulo");
  const descripcion = leerCampo("#input-descripcion");
  const categoria = document.querySelector("#select-categoria").value;

  if (!titulo || !descripcion) {
    alert("El titulo y la descripcion son obligatorios.");
    return;
  }

  const nuevaTarjeta = {
    id: generarId(),
    titulo,
    descripcion,
    categoria
  };

  tarjetas.push(nuevaTarjeta);

  const mensajeVacio = galeria.querySelector(".mensaje-vacio");
  if (mensajeVacio) {
    mensajeVacio.remove();
  }

  const elemento = crearElementoTarjeta(nuevaTarjeta);
  galeria.appendChild(elemento);

  actualizarContador();
  console.log(tarjetas);
}

btnAgregar.addEventListener("click", agregarTarjeta);

galeria.addEventListener("click", (e) => {
  if (!e.target.matches(".btn-eliminar")) {
    return;
  }

  const idEliminar = Number(e.target.dataset.id);

  tarjetas = tarjetas.filter((t) => t.id !== idEliminar);

  const elementoTarjeta = galeria.querySelector(`[data-id="${idEliminar}"]`);
  if (elementoTarjeta) {
    elementoTarjeta.remove();
  }

  actualizarContador();
  console.log(tarjetas);
});

btnsFiltro.forEach((btn) => {
  btn.addEventListener("click", () => {
    btnsFiltro.forEach((b) => b.classList.remove("activo"));
    btn.classList.add("activo");

    const categoriaFiltro = btn.dataset.categoria;
    const todasLasTarjetas = galeria.querySelectorAll(".tarjeta");

    todasLasTarjetas.forEach((tarjeta) => {
      if (categoriaFiltro === "todas") {
        tarjeta.classList.remove("oculta");
      } else {
        const coincide = tarjeta.classList.contains(`categoria-${categoriaFiltro}`);
        tarjeta.classList.toggle("oculta", !coincide);
      }
    });

    actualizarContador();
  });
});

actualizarContador();
