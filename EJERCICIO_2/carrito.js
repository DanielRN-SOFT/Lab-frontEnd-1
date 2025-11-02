// ! Funcion de crear card
function crearCard(nombre, imagen, precio, cantidad, total) {
  // CARD GENERAL
  let card = document.createElement("div");
  // card.setAttribute("id", titulo + id);
  card.classList.add(
    "card",
    "h-100",
    "shadow",
    "border",
    "border-2",
    "border-danger",
    "rounded-5"
  );

  // CARD BODY
  const cardBody = document.createElement("div");
  cardBody.classList.add(
    "card-body",
    "d-flex",
    "mx-auto",
    "justify-content-center",
    "align-items-center",
    "text-center"
  );
  card.appendChild(cardBody);

  // IMAGEN
  const img = document.createElement("img");
  img.classList.add("img-fluid", "w-75", "mx-4", "rounded");
  img.setAttribute("src", imagen);
  cardBody.appendChild(img);

  // CAPA TITLE
  const capaTitle = document.createElement("div");
  capaTitle.classList.add("row", "mx-1");

  // CARD TITLE
  const title = document.createElement("h6");
  title.classList.add("card-title", "fw-bold");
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

// Captura de los productos
const productosGuardados = JSON.parse(localStorage.getItem("productos"));
// Contenedor
const contenedorMain = document.querySelector("#contenedorMain");
// FILA
const rowPizzas = document.createElement("div");
rowPizzas.classList.add("row");

productosGuardados.forEach((prod) => {
  let ID = prod.id;
  let nombre = prod.nombre;
  let cantidad = prod.cantidad;
  

  fetch("menu.json")
    .then((response) => response.json())
    .then((result) => {
      result.pizzas.forEach((pizza, i) => {
        if (pizza.id == ID && pizza.nombre == nombre) {
          let total = pizza.precio * cantidad;
          let col = document.createElement("div");
          col.classList.add("col-sm-6", "m-2", "d-flex", "mx-auto");
          rowPizzas.appendChild(col);

          let card = crearCard(
            pizza.nombre,
            pizza.imagen,
            pizza.precio,
            cantidad,
            total
          );
          col.appendChild(card);
          contenedorMain.appendChild(rowPizzas);
        }
      });
    });

  fetch("menu.json")
    .then((response) => response.json())
    .then((result) => {
      result.refrescos.forEach((refresco, i) => {
        if (refresco.id == ID && refresco.nombre == nombre) {
          let total = refresco.precio * cantidad;
          let col = document.createElement("div");
          col.classList.add("col-sm-6", "m-2", "d-flex", "mx-auto");
          rowPizzas.appendChild(col);

          let card = crearCard(
            refresco.nombre,
            refresco.imagen,
            refresco.precio,
            cantidad,
            total
          );
          col.appendChild(card);
          contenedorMain.appendChild(rowPizzas);
        }
      });
    });
});
