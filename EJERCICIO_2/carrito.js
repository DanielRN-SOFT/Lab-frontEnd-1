// ! Funcion de crear card
function crearCard(nombre, imagen, precio, cantidad, total) {
  // CARD GENERAL
  let card = document.createElement("div");
  // card.setAttribute("id", titulo + id);
  card.classList.add("card", "h-100", "shadow");

  // CARD BODY
  const cardBody = document.createElement("div");
  cardBody.classList.add(
    "card-body",
    "d-flex",
    "mx-auto",
    "justify-content-center",
    "align-items-center",
    "text-center",
    "border"
  );
  card.appendChild(cardBody);

  // IMAGEN
  const img = document.createElement("img");
  img.classList.add("img-fluid", "w-100", "rounded");
  img.setAttribute("src", imagen);
  cardBody.appendChild(img);

  // CAPA TITLE
  const capaTitle = document.createElement("div");
  capaTitle.classList.add("row", "mx-1");

  // CARD TITLE
  const title = document.createElement("span");
  title.classList.add("card-title", "text-bg-danger", "fw-bold", "badge", "px-1", "mx-1", "py-1");
  title.textContent = nombre;
  capaTitle.appendChild(title);
  cardBody.appendChild(capaTitle);

  // CAPA PRECIO
  const capaPrecio = document.createElement("div");
  capaPrecio.classList.add("row", "mx-1");

  // PARRAFO PRECIO
  const parrafoPrecio = document.createElement("h6");
  parrafoPrecio.classList.add("card-title", "fw-bold");
  parrafoPrecio.textContent = "Precio: ";
  capaPrecio.appendChild(parrafoPrecio);
  cardBody.appendChild(capaPrecio);

  // SPAN DEL PRECIO
  const spanPrecio = document.createElement("span");
  spanPrecio.classList.add("fw-normal");
  spanPrecio.textContent = precio;
  parrafoPrecio.appendChild(spanPrecio);

  // CAPA CANTIDAD
  const capaCantidad = document.createElement("div");
  capaCantidad.classList.add("row", "mx-1");

  // PARRAFO CANTIDAD
  const parrafoCantidad = document.createElement("h6");
  parrafoCantidad.classList.add("card-title", "fw-bold");
  parrafoCantidad.textContent = "Cantidad: ";
  capaCantidad.appendChild(parrafoCantidad);
  cardBody.appendChild(capaCantidad);

  // SPAN DE LA CANTIDAD
  const spanCantidad = document.createElement("span");
  spanCantidad.classList.add("fw-normal");
  spanCantidad.textContent = cantidad;
  parrafoCantidad.appendChild(spanCantidad);

  // CAPA TOTAL
  const capaTotal = document.createElement("div");
  capaTotal.classList.add("row", "mx-1");

  // PARRAFO TOTAL
  const parrafoTotal = document.createElement("h6");
  parrafoTotal.classList.add("card-title", "fw-bold");
  parrafoTotal.textContent = "Total: ";
  capaTotal.appendChild(parrafoTotal);
  cardBody.appendChild(capaTotal);

  // SPAN DE LA TOTAL
  const spanTotal = document.createElement("span");
  spanTotal.classList.add("fw-normal");
  spanTotal.textContent = total;
  parrafoTotal.appendChild(spanTotal);

  return card;
}

function crearTituloCardGeneral(titulo, total, id) {
  const tituloTotal = document.createElement("h6");
  tituloTotal.classList.add("fw-normal", "mx-2");
  tituloTotal.setAttribute("id", id);
  tituloTotal.textContent = titulo;

  const contenidoTotal = document.createElement("span");
  contenidoTotal.classList.add("fw-bold");
  contenidoTotal.textContent = total;
  tituloTotal.appendChild(contenidoTotal);
  return tituloTotal;
}

// Variables de conteo
let NumPizzas = 0;
let NumRefrescos = 0;
let NumPostres = 0;
let totalGlobal = 0;
const domicilio = 1500;

// Captura de los productos
const productosGuardados = JSON.parse(localStorage.getItem("productos"));
// Contenedor
const contenedorMain = document.querySelector("#contenedorMain");
// FILA
const rowMain = document.createElement("div");
rowMain.classList.add("row");



productosGuardados.forEach((prod) => {
  let ID = prod.id;
  let nombre = prod.nombre;
  let cantidad = prod.cantidad;
  let imagen = prod.imagen;
  let descripcion = prod.descripcion;
  totalGlobal = totalGlobal + (prod.precio * cantidad);

  if (descripcion.includes("Pizza")) {
    NumPizzas = NumPizzas + cantidad;
  }

  if (descripcion.includes("Refresco")) {
    NumRefrescos = NumRefrescos + cantidad;
  }

  if (descripcion.includes("Postre")) {
   
    NumPostres = NumPostres + cantidad;
  }

  fetch("menu.json")
    .then((response) => response.json())
    .then((result) => {
      result.pizzas.forEach((pizza, i) => {
        if (pizza.id == ID && pizza.nombre == nombre) {
          let total = pizza.precio * cantidad;
          let col = document.createElement("div");
          col.classList.add("col-sm-6", "m-1", "mx-auto");
          rowMain.appendChild(col);

          let card = crearCard(
            pizza.nombre,
            pizza.imagen,
            pizza.precio,
            cantidad,
            total
          );
          col.appendChild(card);
          contenedorMain.appendChild(cardGeneral);
        }
      });
    });

  fetch("menu.json")
    .then((response) => response.json())
    .then((result) => {
      result.refrescos.forEach((refresco, i) => {
        if (refresco.id == ID && refresco.nombre == nombre) {
          // Conteo de refrescos
          NumRefrescos++;

          let total = refresco.precio * cantidad;
          let col = document.createElement("div");
          col.classList.add("col-sm-6", "m-1", "mx-auto");
          rowMain.appendChild(col);

          let card = crearCard(
            refresco.nombre,
            refresco.imagen,
            refresco.precio,
            cantidad,
            total
          );
          col.appendChild(card);
          contenedorMain.appendChild(cardGeneral);
        }
      });
    });

  fetch("menu.json")
    .then((response) => response.json())
    .then((result) => {
      result.postres.forEach((postre, i) => {
        if (postre.id == ID && postre.nombre == nombre) {
          // Conteo de refrescos
          NumPostres++;
          let total = postre.precio * cantidad;
          let col = document.createElement("div");
          col.classList.add("col-sm-6", "m-1", "mx-auto");
          rowMain.appendChild(col);

          let card = crearCard(
            postre.nombre,
            postre.imagen,
            postre.precio,
            cantidad,
            total
          );
          col.appendChild(card);
          contenedorMain.appendChild(cardGeneral);
        }
      });
    });
});

// TOTAL FINAL
const totalFinal = totalGlobal + domicilio;

// ! Card general que contiene los productos
const cardGeneral = document.createElement("div");
cardGeneral.classList.add("card", "col-sm-10", "mx-auto", "mt-4" , "mb-3");

// HEADER
let cardHeader = document.createElement("div");
cardHeader.classList.add(
  "card-header",
  "bg-card-carrito",
  "text-white",
  "fw-bold",
  "fs-2",
  "text-center",
);

cardHeader.textContent = "Factura de pago";
cardGeneral.appendChild(cardHeader);


// ====================================
// TOTAL DEL CARRITO DE PRODUCTOS
// ====================================
const capaInfo = document.createElement("div");
capaInfo.classList.add(
  "d-flex",
  "justify-content-center",
  "align-items-center",
  "mt-1"
);

// TOTAL SIN DOMICILIO
const tituloTotal = crearTituloCardGeneral(
  "Total a pagar sin domicilio: $",
  totalGlobal,
  "valor"
);


const tituloDomicilio = crearTituloCardGeneral(
  "Valor estandar del domicilio: $",
  domicilio,
  "valor"
);

const tituloTotalFinal = crearTituloCardGeneral(
  "Total a pagar final: $",
  totalFinal,
  "valor"
);

capaInfo.appendChild(tituloTotal);
capaInfo.appendChild(tituloDomicilio);
capaInfo.appendChild(tituloTotalFinal);
cardHeader.appendChild(capaInfo);

// ====================================================
// CANTIDADES DE PRODUCTOS
// ====================================================

const capaCantidad = document.createElement("div");
capaCantidad.classList.add(
  "d-flex",
  "justify-content-center",
  "align-items-center",
  "mt-1"
);

if (NumPizzas > 0) {
  const tituloPizza = crearTituloCardGeneral(
    "Pizzas: ",
    NumPizzas,
    "tituloCantidadPizza"
  );
  capaCantidad.appendChild(tituloPizza);
  cardHeader.appendChild(capaCantidad);
}

if (NumRefrescos > 0) {
  const tituloRefrescos = crearTituloCardGeneral(
    "Refrescos: ",
    NumRefrescos,
    "tituloCantidad"
  );
  capaCantidad.appendChild(tituloRefrescos);
  cardHeader.appendChild(capaCantidad);
}

if(NumPostres > 0){
const tituloPostres = crearTituloCardGeneral(
  "Postres: ",
  NumPostres,
  "tituloCantidad"
);
capaCantidad.appendChild(tituloPostres);
cardHeader.appendChild(capaCantidad);
}



const cardBody = document.createElement("div");
cardBody.classList.add("card-body");
cardGeneral.appendChild(cardBody);

cardBody.appendChild(rowMain);
