// ============================
//  1) FUNCIÓN: displayGalleria
// ============================

// Muestra en pantalla la galería de imágenes y la información del producto
function displayGalleria() {
  // ────────────────────────────────────────────────────────────────
  //  Recuperamos el producto seleccionado desde sessionStorage
  //  (viene de otra página o paso previo de tu app)
  // ────────────────────────────────────────────────────────────────
  const sesionProducto = JSON.parse(sessionStorage.getItem('selectedProduct'));

  // ────────────────────────────────────────────────────────────────
  //  Cacheamos en variables los nodos del DOM que vamos a modificar
  // ────────────────────────────────────────────────────────────────
  const tituloIndex         = document.querySelector('.title');            // <h1> del título
  const precioIndex         = document.querySelector('.price');            // <span> del precio
  const descriptionIndex    = document.querySelector('.description');      // <p> de descripción
  const imagenPrincipalIndx = document.querySelector('.imagen_grande');    // div de la imagen grande
  const miniaturaIndex      = document.querySelector('.miniaturas');       // contenedor de miniaturas
  const agregarProducto     = document.querySelector('#añadir');           // botón “Añadir”
  const seleccionDiIndex    = document.querySelector('.diseno_optiones');  // contenedor de diseños

  // El primer diseño disponible será el seleccionado por defecto
  let seleccionDiseno = sesionProducto.diseno[0];

  // ────────────────────────────────────────────────────────────────
  //  Función interna que actualiza toda la UI
  //  cada vez que el usuario cambia de diseño o miniatura
  // ────────────────────────────────────────────────────────────────
  function actualizarProducto(seleccion) {
    // ---------- Galería ----------
    // 1. Imagen principal
    imagenPrincipalIndx.innerHTML = `<img src="${seleccion.imagenGrande}" alt="">`;

    // 2. Miniaturas: limpiamos contenedor antes de volver a pintar
    miniaturaIndex.innerHTML = '';

    // 3. Array con la imagen grande + las tres primeras miniaturas
    const miniaturas = [seleccion.imagenGrande].concat(seleccion.miniatura.slice(0, 3));

    // 4. Pintamos cada miniatura y añadimos su evento de clic
    miniaturas.forEach(img => {
      const imagen = document.createElement('img'); // creamos <img>
      imagen.src = img;                             // asignamos src
      miniaturaIndex.appendChild(imagen);           // agregamos al DOM

      // Al hacer clic sobre la miniatura, actualizamos la imagen grande
      imagen.addEventListener('click', () => {
        imagenPrincipalIndx.innerHTML = `<img src="${img}" alt="">`;
      });
    });

    // ---------- Diseños ----------
    // Limpiamos el contenedor antes de pintar los diseños disponibles
    seleccionDiIndex.innerHTML = '';

    // Recorremos todos los diseños del producto
    sesionProducto.diseno.forEach(disen => {
      const imagen = document.createElement('img');
      imagen.src = disen.imagenGrande;

      // Resaltamos el diseño que está actualmente seleccionado
      if (disen.name === seleccion.name) imagen.classList.add('selected');

      seleccionDiIndex.appendChild(imagen);

      // Al hacer clic sobre un diseño, lo marcamos como nuevo seleccionado
      imagen.addEventListener('click', () => {
        seleccionDiseno = disen;        // actualizamos variable global
        actualizarProducto(disen);      // refrescamos la UI
      });
    });
  }

  // ---------- Texto estático del producto ----------
  tituloIndex.textContent      = sesionProducto.title;       // título
  precioIndex.textContent      = sesionProducto.price;       // precio
  descriptionIndex.textContent = sesionProducto.description; // descripción

  // Pintamos la galería por primera vez
  actualizarProducto(seleccionDiseno);

  // ---------- Botón “Añadir al carrito” ----------
  agregarProducto.addEventListener('click', () => {
    // Llamamos a la función que guarda el producto en el carrito
    agregando(sesionProducto, seleccionDiseno);
  });
}

// ============================
//  2) FUNCIÓN: agregando
// ============================

// Añade (o actualiza) un producto en el carrito guardado en sessionStorage
function agregando(producto, diseno) {
  // Recuperamos el carrito existente o arrancamos con un array vacío
  let sesionProducto = JSON.parse(sessionStorage.getItem('sesionProducto')) || [];

  // Buscamos si ya existe en el carrito el mismo producto con el mismo diseño
  const existingItem = sesionProducto.find(
    item => item.id === producto.id && item.disen === producto.name
  );

  if (existingItem) {
    // Si existe, simplemente incrementamos la cantidad
    existingItem.quantity += 1;
  } else {
    // Si no existe, lo agregamos como nuevo elemento
    sesionProducto.push({
      id: producto.id,               // identificador único
      title: producto.title,         // nombre / título
      price: producto.price,         // precio unitario (string con $)
      imagen: diseno.imagenGrande,   // imagen que se mostrará en el carrito
      quantity: 1                    // cantidad inicial
      // Opcional: podrías guardar también el nombre del diseño (`disen`)
    });
  }

  // Persistimos el carrito actualizado en sessionStorage
  sessionStorage.setItem('sesionProducto', JSON.stringify(sesionProducto));
}




//-----------------------------------------------------------------------
function displayCarrito() {
  // Obtenemos los productos guardados en el carrito
  let productos = JSON.parse(sessionStorage.getItem('sesionProducto')) || [];

  // Seleccionamos elementos del DOM donde vamos a mostrar los productos
  const lista_item = document.querySelector('.lista_item');      // contenedor de los productos
  const subtotal = document.querySelector('.subtotal');          // elemento para mostrar el subtotal
  const grand_total = document.querySelector('.grand-total');    // elemento para mostrar el total final

  // Limpiamos el contenido actual del carrito (por si ya hay algo mostrado)
  lista_item.innerHTML = '';

  // Si no hay productos en el carrito, mostramos mensaje y salimos
  if (productos.length === 0) {
    lista_item.innerHTML = '<p>Carro vacío</p>';
    subtotal.textContent = '$0';
    grand_total.textContent = '$0';
    return;
  }

  // Variable para acumular el subtotal total
  let subtotal_mostrar = 0;

  // Recorremos cada producto del carrito
  productos.forEach((item, index) => {
    // Obtenemos el precio numérico (quitamos el símbolo $) y lo multiplicamos por la cantidad
    const itemTotal = parseFloat(item.price.replace('$', '')) * item.quantity;

    // Sumamos al subtotal general
    subtotal_mostrar += itemTotal;

    // Creamos el contenedor de cada producto individual
    const img = document.createElement('div');
    img.classList.add('lista_imagen');

    // Insertamos el contenido HTML de ese producto
    img.innerHTML = `
      <img src="${item.imagen}" alt="">
      <p class="title">${item.title}</p>
      <div class="precios">
          <span class="price">${item.price}</span>
      </div>
      <div class="quantity">
          <input type="number" value="${item.quantity}" min="1" data-index="${index}">
      </div>
      <span class="total-price">${itemTotal}</span>
      <button class="remove" data-index="${index}">
        <i class="ri-close-line"></i>
      </button>
    `;

    // Agregamos el producto visualmente a la lista del carrito
    lista_item.appendChild(img);
  });

  // Mostramos el subtotal y total general en la interfaz
  subtotal.textContent = `$${subtotal_mostrar.toFixed(2)}`;
  grand_total.textContent = `$${subtotal_mostrar.toFixed(2)}`;
}

