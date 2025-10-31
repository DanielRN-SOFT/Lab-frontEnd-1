document.addEventListener("DOMContentLoaded", () => {
  let productos = [];
  let producto = {};
  let cantidad = 0;

  // ! CAPA CONTENEDORA
  const main = document.querySelector("#contenedorMain");

  // ! Funcion de crear card
  function crearCard(id, titulo, nombre, descripcion, precio, imagen) {
    // CARD GENERAL
    let card = document.createElement("div");
    card.setAttribute("id", titulo + id);
    card.classList.add("card", "h-100");

    // IMAGEN
    const img = document.createElement("img");
    img.classList.add("card-img-top", "img-fluid");
    img.setAttribute("src", imagen);
    card.appendChild(img);

    // CARD BODY
    const cardBody = document.createElement("div");
    cardBody.classList.add("card-body", "shadow", "card" + titulo);
    card.appendChild(cardBody);

    // CARD TITLE
    const title = document.createElement("h5");
    title.classList.add("card-title", "fw-bold");
    title.textContent = nombre;
    cardBody.appendChild(title);

    // CARD PARRAFO DESCRIPCION
    const parrafoDesc = document.createElement("p");
    parrafoDesc.classList.add("card-text");
    parrafoDesc.textContent = descripcion;
    cardBody.appendChild(parrafoDesc);

    // SPAN DEL PRECIO
    const spanPrecio = document.createElement("span");
    spanPrecio.classList.add("fw-bold");
    spanPrecio.textContent = precio;

    // PARRAFO DEL PRECIO
    const parrafoPrecio = document.createElement("p");
    parrafoPrecio.classList.add("card-text");
    parrafoPrecio.textContent = "Precio: ";
    parrafoPrecio.appendChild(spanPrecio);
    cardBody.appendChild(parrafoPrecio);

    // DIV de cantidad
    const capaCantidad = document.createElement("div");
    capaCantidad.classList.add("my-3");
    capaCantidad.setAttribute("id", "Capa" + titulo + id);
    cardBody.appendChild(capaCantidad);

    // BOTON DE AGREGAR
    const btnAgregar = document.createElement("button");
    btnAgregar.classList.add("btn", "btn-primary", titulo);
    btnAgregar.setAttribute("id", id);
    btnAgregar.textContent = "Agregar";
    cardBody.appendChild(btnAgregar);

    return card;
  }

  function crearInput(textContent, id, capa) {
    const label = document.createElement("label");
    label.textContent = textContent;
    label.classList.add("form-label");
    capa.appendChild(label);
    const input = document.createElement("input");
    input.classList.add("form-control");
    input.setAttribute("id", id);
    capa.appendChild(input);
    return input;
  }

  function crearTitulo(textContent) {
    // Titulo de los refrescos
    const titulo = document.createElement("h2");
    titulo.classList.add("fw-bold", "mt-4");
    titulo.textContent = textContent;
    return titulo;
  }

  // ! Peticion
  fetch("menu.json")
    .then((response) => response.json())
    .then((result) => {
      result.pizzas.forEach((pizza, i) => {
        let cardPizza = crearCard(
          pizza.id,
          "pizza",
          pizza.nombre,
          pizza.descripcion,
          pizza.precio,
          pizza.imagen
        );
        let col = document.createElement("div");
        col.classList.add(
          "col-sm-4",
          "d-flex",
          "align-items-stretch",
          "m-4",
          "mx-auto"
        );
        rowPizzas.appendChild(col);

        col.appendChild(cardPizza);

        // EVENTOS
        let btnPizza = document.querySelectorAll(".pizza");
        btnPizza[i].addEventListener("click", (e) => {
          e.preventDefault();

          let capaInput = document.querySelector("#Capapizza" + pizza.id);

          if (
            document.querySelector("#Capapizza" + pizza.id) &&
            document.querySelector("#InpPizza" + pizza.id)
          ) {
            let inputPizza = document.querySelector("#InpPizza" + pizza.id);
            cantidad = parseInt(inputPizza.value);
            capaInput.innerHTML = "";
          }
          let atributoPizza = btnPizza[i].getAttribute("id");
          let inputPizza = crearInput(
            "Cantidad",
            "InpPizza" + pizza.id,
            capaInput
          );
          console.log(inputPizza);

          if (cantidad > 0) {
            let cardBody = document.querySelectorAll(".cardpizza");
            cardPizza.classList.add("border", "border-success", "border-5");
            // cardBody[i].removeChild(capaInput)

            let nuevaCapa = document.createElement("div");
            nuevaCapa.classList.add("mb-2");

            let span = document.createElement("span");
            span.classList.add("fw-bold");
            span.textContent = cantidad;

            let parrafo = document.createElement("p");
            parrafo.classList.add("card-text");
            parrafo.textContent = "Cantidad: ";
            parrafo.appendChild(span);
            nuevaCapa.appendChild(parrafo);

           cardBody[i].replaceChild(nuevaCapa, capaInput)

            if (pizza.id == atributoPizza) {
              console.log(pizza.id);
              producto = {
                nombre: pizza.nombre,
                precio: pizza.precio,
                cantidad: cantidad,
              };
              productos.push(producto);
              btnPizza[i].disabled = true;
              console.log(productos);
              cantidad = 0;
            }
          }
        });
      });

      result.refrescos.forEach((refresco, i) => {
        let cardRefrescos = crearCard(
          refresco.id,
          "refrescos",
          refresco.nombre,
          refresco.descripcion,
          refresco.precio,
          refresco.imagen
        );

        let col = document.createElement("div");
        col.classList.add(
          "col-sm-3",
          "d-flex",
          "align-items-stretch",
          "mt-3",
          "mx-auto",
          "m-4"
        );
        col.appendChild(cardRefrescos);
        rowRefrescos.appendChild(col);

        // EVENTOS
        let btnRefrescos = document.querySelectorAll(".refrescos");
        btnRefrescos[i].addEventListener("click", (e) => {
          e.preventDefault();

          let capaInput = document.querySelector(
            "#Caparefrescos" + refresco.id
          );
          if (
            document.querySelector("#Caparefrescos" + refresco.id) &&
            document.querySelector("#InpRefresco" + refresco.id)
          ) {
            let inputRefrescos = document.querySelector("#InpRefresco" + refresco.id);
            cantidad = parseInt(inputRefrescos.value);
            capaInput.innerHTML = "";
          }

          let atributoRefrescos = btnRefrescos[i].getAttribute("id");
          let inputRefrescos = crearInput(
            "Cantidad",
            "InpRefresco" + refresco.id,
            capaInput
          );
          console.log(inputRefrescos)
        

          if (cantidad > 0) {
            let cardBody = document.querySelectorAll(".cardrefrescos");
            console.log(cardBody)
            cardRefrescos.classList.add("border", "border-success", "border-5");
            // cardBody[i].removeChild(capaInput)

            let nuevaCapa = document.createElement("div");
            nuevaCapa.classList.add("mb-2");

            let span = document.createElement("span");
            span.classList.add("fw-bold");
            span.textContent = cantidad;

            let parrafo = document.createElement("p");
            parrafo.classList.add("card-text");
            parrafo.textContent = "Cantidad: ";
            parrafo.appendChild(span);
            nuevaCapa.appendChild(parrafo);

            cardBody[i].replaceChild(nuevaCapa, capaInput);

            if (refresco.id == atributoRefrescos) {
            
              producto = {
                nombre: refresco.nombre,
                precio: refresco.precio,
                cantidad: cantidad,
              };
              productos.push(producto);
              btnRefrescos[i].disabled = true;  
              cantidad = 0;
            }
          }
        });
      });

      result.postres.forEach((postre, i) => {
        if (i === 0) {
        }
        let cardPostres = crearCard(
          postre.id,
          "postre",
          postre.nombre,
          postre.descripcion,
          postre.precio,
          postre.imagen
        );

        let col = document.createElement("div");
        col.classList.add(
          "col-sm-4",
          "d-flex",
          "align-items-stretch",
          "mt-3",
          "mx-auto",
          "m-4"
        );
        col.appendChild(cardPostres);
        rowPostres.appendChild(col);

       
      });
    });

  //=======================================
  // PIZZAS
  // =====================================

  // Row de las pizzas
  const rowPizzas = document.createElement("div");
  rowPizzas.classList.add("row");
  main.appendChild(rowPizzas);

  // Titulo de las PIZZAS
  const titulo = crearTitulo("Pizzas");
  rowPizzas.appendChild(titulo);

  // =========================================
  // REFRESCOS
  // =========================================

  // Row de los refrescos
  let rowRefrescos = document.createElement("div");
  rowRefrescos.classList.add("row");
  main.appendChild(rowRefrescos);

  let tituloRefrescos = crearTitulo("Refrescos");
  rowRefrescos.appendChild(tituloRefrescos);

  // =========================================
  // POSTRES
  // =========================================

  // Row de los postres
  let rowPostres = document.createElement("div");
  rowPostres.classList.add("row");
  main.appendChild(rowPostres);

  let tituloPostres = crearTitulo("Postres");
  rowPostres.appendChild(tituloPostres);
});
