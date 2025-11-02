document.addEventListener("DOMContentLoaded", () => {
  let productos = [];
  let producto = {};
  let cantidad = 0;
  let vefClickCantidad = false;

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

  function agregarCarrito(
    i,
    btnClase,
    capaCantidad,
    inpCantidad,
    elemento,
    nombreInput,
    cardBodyEle,
    cardGeneral
  ) {
    // EVENTOS
    let btn = document.querySelectorAll("." + btnClase);

    // TODO Intento de deshabilitar todos los botones
    //  let btnGeneral = document.querySelectorAll(".btn");

    //  btnGeneral[i].addEventListener("click", (e) => {
    //       btnGeneral.forEach((b, e) => {
    //         if (btnGeneral[i] != i) {
    //           b.disabled = true;
    //         }
    //       });
    //  })
    btn[i].addEventListener("click", (e) => {
      e.preventDefault();

      let capaInput = document.querySelector("#" + capaCantidad + elemento.id);

      if (
        document.querySelector("#" + capaCantidad + elemento.id) &&
        document.querySelector("#" + inpCantidad + elemento.id)
      ) {
        let input = document.querySelector("#" + inpCantidad + elemento.id);
        cantidad = parseInt(input.value);
        capaInput.innerHTML = "";
      }
      // let atributo = btn[i].getAttribute("id");
      let input = crearInput("Cantidad", nombreInput + elemento.id, capaInput);

      if (cantidad > 0 && vefClickCantidad) {
        vefClickCantidad = false;
        let cardBody = document.querySelectorAll("." + cardBodyEle);
        cardGeneral.classList.add("border", "border-success", "border-5");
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

        
        // AGREGAR AL CARRITO
          producto = {
            id: elemento.id,
            nombre: elemento.nombre,
            precio: elemento.precio,
            cantidad: cantidad,
          };
          productos.push(producto);
          btn[i].disabled = true;
          console.log(productos);
          cantidad = 0; 
          return;
        
      }else if(vefClickCantidad && isNaN(cantidad)){
        Swal.fire({
          title: "¡ERROR!",
          text: "Por favor ingrese una cantidad valida",
          icon: "error"
        })
      }

      if(!vefClickCantidad){
        vefClickCantidad = true;
      }
    });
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

  // ! CAPA CONTENEDORA
  const main = document.querySelector("#contenedorMain");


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

  // ! LIQUIDAR PEDIDO
  let btnLiquidar = document.querySelector("#btnLiquidar");
  btnLiquidar.addEventListener("click", (e) => {
    e.preventDefault();
    if(productos.length === 0){
      Swal.fire({
          title: "¡ERROR!",
          text: "Agregue por lo menos un producto",
          icon: "error"
      })
      return;
    }
    localStorage.setItem("productos",JSON.stringify(productos))
    window.location.href = "./carrito.html";
   
  })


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

        agregarCarrito(
          i,
          "pizza",
          "Capapizza",
          "InpPizza",
          pizza,
          "InpPizza",
          "cardpizza",
          cardPizza
        );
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

        agregarCarrito(
          i,
          "refrescos",
          "Caparefrescos",
          "InpRefresco",
          refresco,
          "InpRefresco",
          "cardrefrescos",
          cardRefrescos
        );
      });

      result.postres.forEach((postre, i) => {
        let cardPostres = crearCard(
          postre.id,
          "postres",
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

         agregarCarrito(
           i,
           "postres",
           "Capapostres",
           "InpPostre",
           postre,
           "InpPostre",
           "cardpostres",
           cardPostres
         );
      });
    });
});
