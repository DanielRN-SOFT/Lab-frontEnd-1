document.addEventListener("DOMContentLoaded", () => {
  // ? FUNCION CREAR CAMPO DE FORMULARIO
  function crearCampo(contLabel, IDinput, capa) {
    // Contenedor del input
    let div = document.createElement("div");
    div.classList.add("mb-3");

    // LABEL del form
    let label = document.createElement("label");
    label.classList.add("form-label");
    label.setAttribute("for", IDinput);
    label.textContent = contLabel;

    // INPUT del form
    let input = document.createElement("input");
    input.classList.add("form-control");
    input.setAttribute("id", IDinput);

    // Agregar al document
    div.appendChild(label);
    div.appendChild(input);
    capa.appendChild(div);

    return input;
  }

  function crearCard() {
    // ! CARD
    const card = document.createElement("div");
    card.classList.add("card", "shadow");
    return card;
  }

  function crearCardBody() {
    // ! CARD BODY
    const bodyMapa = document.createElement("div");
    bodyMapa.classList.add("card-body");
    return bodyMapa;
  }

  function asignarColor(
    header_color,
    colMapa_color,
    colPasajeros_color,
    colRuleta_color
  ) {
    header.style.background = header_color;
    colMapa.style.background = colMapa_color;
    colPasajeros.style.background = colPasajeros_color;
    colRuleta.style.background = colRuleta_color;
  }

  function asignarBordeError(inp) {
    inp.classList.remove();
    inp.classList.add("border", "border-danger");
  }

  function asignarBordeSuccess(inp) {
    inp.classList.remove("border-danger");
    inp.classList.add("border-success");
  }

  function crearBtn() {
    const btnLiquidar = document.createElement("button");
    btnLiquidar.classList.add("btn", "btn-primary", "mt-2", "w-100", "fw-bold");
    btnLiquidar.setAttribute("id", "btnLiquidar");
    btnLiquidar.textContent = "Liquidar tiquete";
    bodyPasajeros.appendChild(btnLiquidar);
    return btnLiquidar;
  }

  function crearSelect(contLabel, optiones, IDselect, capa) {
    const label = document.createElement("label");
    label.classList.add("form-label");
    label.textContent = contLabel;
    const selectSillas = document.createElement("select");
    selectSillas.classList.add("form-select");
    selectSillas.setAttribute("name", IDselect);
    selectSillas.setAttribute("id", IDselect);
    optiones.forEach((opcion) => {
      let opcionSelect = document.createElement("option");
      opcionSelect.setAttribute("value", opcion);
      opcionSelect.textContent = opcion;
      selectSillas.appendChild(opcionSelect);
    });

    capa.appendChild(label);
    capa.appendChild(selectSillas);

    return selectSillas;
  }

  function alertaError(mensaje) {
    Swal.fire({
      title: "Error",
      text: mensaje,
      icon: "error",
    });
  }

  function crearElementoLista(titulo, textContent, capa) {
    const li = document.createElement("li");
    li.classList.add("list-group-item");
    li.textContent = titulo + textContent;
    capa.appendChild(li);
  }

  // VARIABLES DE CONTABILIDAD
  let valorDestino = 0;
  let valorPesoAdicional = 0;
  let valorSilla = 0;
  let valorTotal = 0;
  let valorExceso = 0;

  // ! HEADER
  const header = document.createElement("header");
  header.classList.add("bg-primary", "container-fluid", "shadow");

  // ! ROW HEADER
  const rowHeader = document.createElement("div");
  rowHeader.classList.add(
    "row",
    "d-flex",
    "justify-content-center",
    "align-items-center"
  );
  header.appendChild(rowHeader);

  // ! COL IMG
  const colImg = document.createElement("div");
  colImg.classList.add("col-4", "p-3");
  rowHeader.appendChild(colImg);

  // !IMG HEADER
  const img = document.createElement("img");
  img.classList.add("img-fluid", "rounded");
  img.setAttribute("src", "./assets/img/logo.png");
  colImg.appendChild(img);

  //   ! COL NOMBRE
  const colNombre = document.createElement("col-6");
  colNombre.classList.add("col-6", "p-3");
  rowHeader.appendChild(colNombre);

  //   ! NOMBRE HEADER
  const nombre = document.createElement("h1");
  nombre.classList.add(
    "fw-bold",
    "text-light",
    "border-5",
    "border-bottom",
    "text-center",
    "display-4"
  );
  nombre.textContent = "SUPERFLIGHT";
  colNombre.appendChild(nombre);

  // ? AGREGAR EL HEADER
  document.body.appendChild(header);

  //   !CONTENEDOR GLOBAL
  const contenedor = document.createElement("div");
  contenedor.classList.add("container-fluid");

  // ! ROW GLOBAL
  const rowGlobal = document.createElement("div");
  rowGlobal.classList.add("row");
  contenedor.appendChild(rowGlobal);

  // ======================================================

  // ! COL MAPA
  const colMapa = document.createElement("div");
  colMapa.setAttribute("id", "colMapa");
  colMapa.classList.add("col-sm-4", "p-4");
  rowGlobal.appendChild(colMapa);

  // ! CARD MAPA
  const cardMapa = crearCard();
  colMapa.appendChild(cardMapa);

  // ! IMG MAPA
  const imgMapa = document.createElement("img");
  imgMapa.classList.add("card-img-top", "img-fluid");
  imgMapa.setAttribute("src", "./assets/img/mapa.avif");
  cardMapa.appendChild(imgMapa);

  // ! CARD BODY
  const bodyMapa = crearCardBody();
  cardMapa.appendChild(bodyMapa);

  // ! SELECT de opciones
  const selectDestino = document.createElement("select");
  selectDestino.classList.add("form-select");
  selectDestino.setAttribute("name", "destino");
  selectDestino.setAttribute("id", "destino");
  bodyMapa.appendChild(selectDestino);

  // ! OPCION DEFAULT
  const opcionDefault = document.createElement("option");
  opcionDefault.textContent = "Seleccione una ciudad";
  opcionDefault.setAttribute("value", "");
  opcionDefault.disabled = true;
  opcionDefault.selected = true;
  selectDestino.appendChild(opcionDefault);

  // ! CIUDADES DEL SELECT
  fetch("../../vuelos_colombia.json")
    .then((respuesta) => {
      return respuesta.json();
    })
    .then((datos) => {
      datos.forEach((dato) => {
        let opcion = document.createElement("option");
        opcion.setAttribute("value", dato.ciudad_destino);
        opcion.textContent = dato.ciudad_destino;
        selectDestino.appendChild(opcion);
      });
    });

  // ? EVENTO PARA CAMBIAR LA PALETA DE COLORES
  selectDestino.addEventListener("change", () => {
    // Obtener el valor de la opcion escogida
    const valorSeleccionado = selectDestino.value;

    // Eliminar la clase del header
    header.classList.remove("bg-primary");

    if (valorSeleccionado === "Medellin") {
      asignarColor("#293c3c", "#23bbbb", "#339191", "#356666");
      valorDestino = 100000;
    }

    if (valorSeleccionado === "Cali") {
      asignarColor("#2E5C49", "#01db81", "#1eb375", "#2E8A63");
      valorDestino = 90000;
    }

    if (valorSeleccionado === "Barranquilla") {
      asignarColor("#5C5A2E", "#DBD201", "#B3AE1E", "#8A872E");
      valorDestino = 150000;
    }

    if (valorSeleccionado === "San Andres") {
      asignarColor("#0098DB", "#1E86B3", "#2E6E8A", "#2E4E5C");
      valorDestino = 300000;
    }

    if (valorSeleccionado === "Cartagena") {
      asignarColor("#DB3C00", "#B3451E", "#8A462D", "#5C3A2E");
      valorDestino = 200000;
    }
  });

  // ======================================================

  // ! COL CANTIDAD PASAJEROS
  const colPasajeros = document.createElement("div");
  colPasajeros.classList.add("col-sm-4", "p-4");
  rowGlobal.appendChild(colPasajeros);

  // ! CARD CANTIDAD PASAJEROS
  const cardPasajeros = crearCard();
  colPasajeros.appendChild(cardPasajeros);

  // ! CARD-BODY PASAJEROS
  const bodyPasajeros = crearCardBody();
  cardPasajeros.appendChild(bodyPasajeros);

  // ! CREAR INPUT de CANTIDAD DE PASAJEROS
  const inpCantidadPasajeros = crearCampo(
    "Cantidad de pasajeros",
    "cantidadPasajeros",
    bodyPasajeros
  );

  //   ! CAPA PARA INPUTS GENERADOS
  const capaInputs = document.createElement("div");
  bodyPasajeros.appendChild(capaInputs);

  // ! BOTON DE LIQUIDAR PASAJE
  const btnLiquidar = crearBtn();

  // ! EVENTO DEL BOTON
  llamarEventoBtn(btnLiquidar);

  function llamarEventoBtn(btn) {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      // VALOR DEL SELECT DESTINO
      const selectDestino = document.querySelector("#destino");
      const textoDestino = selectDestino.value;

      // CANTIDAD DE PASAJEROS
      let cantidadPasajeros =
        document.querySelector("#cantidadPasajeros").value;

      // VALIDAR QUE LOS CAMPOS CONTENGAN DATOS
      if (valorDestino.length === 0 || cantidadPasajeros.length === 0) {
        alertaError("Todos los campos son obligatorios");
        return;
      }

      if (
        document.querySelector("#peso") &&
        document.querySelector("#sillas")
      ) {
        // PESO DE LAS MALETAS
        let InpPesoMaletas = document.querySelector("#peso");
        let pesoMaletas = parseInt(InpPesoMaletas.value);

        // SELECT DE SILLAS
        let selectSillas = document.querySelector("#sillas");
        let silla = selectSillas.value;

        if (
          textoDestino.length === 0 ||
          cantidadPasajeros.length === 0 ||
          pesoMaletas.length === 0 ||
          silla.length === 0
        ) {
          if (textoDestino.length === 0) {
            asignarBordeError(selectDestino);
          }

          if (cantidadPasajeros.length === 0) {
            asignarBordeError(inpCantidadPasajeros);
          }

          if (pesoMaletas.length === 0) {
            asignarBordeError(InpPesoMaletas);
          }

          if (silla.length === 0) {
            asignarBordeError(selectSillas);
          }
          alertaError("Todos los campos son obligatorios");
          return;
        } else {
          // VALIDACION NUMERICA
          if (isNaN(cantidadPasajeros)) {
            alertaError(
              "Ingrese un valor numerico en la cantidad de pasajeros"
            );
            return;
          }

          if (isNaN(pesoMaletas)) {
            alertaError("Ingrese un valor numerico en el peso de las maletas");
            return;
          }

          // ESTILOS DE LOS INPUT
          asignarBordeSuccess(selectDestino);
          asignarBordeSuccess(inpCantidadPasajeros);
          asignarBordeSuccess(InpPesoMaletas);
          asignarBordeSuccess(selectSillas);

          // EVITAR REPETIR LA CREACION DE LA MISMA CAPA
          if (document.querySelector("#capaTiquete")) {
            const capaTiquete = document.querySelector("#capaTiquete");
            capaTiquete.remove();
          }

          if (pesoMaletas > 50) {
            valorExceso = pesoMaletas - 50;
            valorPesoAdicional = 15000 * valorExceso;
          } else {
            valorPesoAdicional = 0;
          }

          if (silla === "Ejecutiva") {
            valorSilla = cantidadPasajeros * 20000;
          }

          if (silla === "VIP") {
            valorSilla = cantidadPasajeros * 40000;
          }

          valorTotal = valorDestino + valorPesoAdicional + valorSilla;

          // CREAR CAPA PARA EL TIQUETE
          const capaTiquete = document.createElement("div");
          capaTiquete.setAttribute("id", "capaTiquete");
          capaTiquete.classList.add("container");

          // CREAR IMG DEL TIQUETE
          const imgTiquete = document.createElement("img");
          imgTiquete.setAttribute("src", "./assets/img/tiquete.png");
          imgTiquete.classList.add("img-fluid", "rounded");
          capaTiquete.appendChild(imgTiquete);
          colPasajeros.appendChild(capaTiquete);

          // CREAR LISTA
          const lista = document.createElement("ul");
          lista.classList.add("list-group");
          capaTiquete.appendChild(lista);

          // ELEMENTOS DE LA LISTA
          crearElementoLista("Valor del destino: ", valorDestino, lista);
          crearElementoLista(
            "Valor del peso adicional: ",
            valorPesoAdicional,
            lista
          );
          crearElementoLista("Valor de la silla: ", valorSilla, lista);
          crearElementoLista("Valor total: ", valorTotal, lista);

          //
        }
      }
    });
  }

  // ? EVENTO PARA AGREGAR LOS CAMPOS FALTANTES
  inpCantidadPasajeros.addEventListener("blur", () => {
    if (inpCantidadPasajeros.value.length === 0) {
      capaInputs.innerHTML = "";
    } else {
      capaInputs.innerHTML = "";
      // ELIMINAR EL BOTON
      let btnLiquidar = document.querySelector("#btnLiquidar");
      btnLiquidar.remove();

      // CREAR LOS NUEVOS INPUTS
      const inpPeso = crearCampo("Peso de las maletas", "peso", capaInputs);
      // const pesoMaletas = inpPeso.value;

      // OPCIONES DEL SELECT
      const opciones = ["Normal", "Ejecutiva", "VIP"];
      const selectSillas = crearSelect(
        "Tipo de silla",
        opciones,
        "sillas",
        capaInputs
      );
      // const silla = selectSillas.value;

      // VOLVER A CREAR EL BOTON
      btnLiquidar = crearBtn();

      // VOLVER A LLAMAR EL EVENTO
      if (document.querySelector("#btnLiquidar")) {
        llamarEventoBtn(btnLiquidar);
      }
    }
  });

  // ======================================================
  // ! COL RULETA
  const colRuleta = document.createElement("div");
  colRuleta.classList.add("col-sm-4", "p-4");
  rowGlobal.appendChild(colRuleta);

  // ! CARD RULETA
  const cardRuleta = crearCard();
  colRuleta.appendChild(cardRuleta);

  // ! CARD BODY
  const bodyRuleta = crearCardBody();
  cardRuleta.appendChild(bodyRuleta);

  // ! TITULO DE RULETA
  const tituloRuleta = document.createElement("h2");
  tituloRuleta.classList.add("text-center", "fw-bold");
  tituloRuleta.textContent = "Prueba tu suerte";
  bodyRuleta.appendChild(tituloRuleta);

  // ! IMG DE LA RULETA
  const imgRuleta = document.createElement("img");
  imgRuleta.classList.add("img-fluid", "shadow");
  imgRuleta.setAttribute("src", "./assets/img/ruleta.jpg");
  bodyRuleta.appendChild(imgRuleta);

  document.body.appendChild(contenedor);

  //==========================================

  // ! FOOTER
  const footer = document.createElement("footer");
  footer.classList.add("bg-dark", "p-4");
  document.body.appendChild(footer);

  // ! CONTENIDO DEL FOOTER
  const tituloFooter = document.createElement("h4");
  tituloFooter.classList.add("text-light", "fw-bold", "text-center");
  tituloFooter.textContent = "Todos los derechos reservados";
  footer.appendChild(tituloFooter);
});
