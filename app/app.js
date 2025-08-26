const Contenedor = document.querySelector('.Contenedor')
const seleccione_detalle = document.querySelector('.seleccione_detalle')
const lista_producto = document.querySelector('.lista_producto')

if(Contenedor){
    displayProducto();
}else if(seleccione_detalle){
    displayGalleria();
}else if(lista_producto){
    displayCarrito()
}


//producto
function displayProducto(){
    //recorremos el objeto
    producto.forEach(e =>{
        const card = document.createElement('div')
        card.classList.add('card')

        card.innerHTML =  `
         <div class="img-box"> 
          <img src = "${e.diseno[0].imagenGrande}">
          </div>
           <div class="contenido">
             <h2 class="title">${e.title}</h2>
             <p class="price">${e.price}</p>
           </div>
         `;

         Contenedor.appendChild(card)
         //seleccionamo cada imagen 
         const imgBox = card.querySelector('.img-box')
         //evento a cada una
         imgBox.addEventListener('click', ()=>{
            //sessionStrorage asigna un objeto identificador y lo convertimos el JSON
            sessionStorage.setItem('selectedProduct', JSON.stringify(e))
            window.location.href = 'detalle.html'//direccion de cada image
         })
    })
}

// entendiendo la galeria
function displayGalleria(){
  //convertimos el json a un objeto, al sessionStorage.getItem(le pasomos el ide de setItem que le asignmos)
   const sesionProducto =  JSON.parse(sessionStorage.getItem('selectedProduct'))
   //ahora van las variable que contienen el contenido
   const tituloIndex =  document.querySelector('.title')
   const precioIndex = document.querySelector('.price')
   const descriptionIndex = document.querySelector('.description')
   const imagenPrincipalIndx = document.querySelector('.imagen_grande')
   const miniaturaIndex = document.querySelector('.miniaturas')
   const agregarProducto = document.querySelector('#añadir')
   const seleccionDiIndex = document.querySelector('.diseno_optiones')

   //seleccionmos el producto desde la posicion 0
   let seleccionDiseno = sesionProducto.diseno[0];

   //Actualizamos el producto
   function actalizarProducto(seleccion){
    //Galeria
    imagenPrincipalIndx.innerHTML = `<img src="${seleccion.imagenGrande}">`
    miniaturaIndex.innerHTML = ""
    const miniaturaal = [seleccion.imagenGrande].concat(
      seleccion.miniatura.slice(0,3))

      miniaturaal.forEach(img =>{
        const imagen = document.createElement('img')
        imagen.src = img

        miniaturaIndex.appendChild(imagen)
        imagen.addEventListener('click', ()=>{
          imagenPrincipalIndx.innerHTML =  `<img src = "${img}">`
        })
      } )
      
      //Diseño
      seleccionDiIndex.innerHTML = ""
      sesionProducto.diseno.forEach(disen =>{
        const imagen = document.createElement('img')
        imagen.src = disen.imagenGrande
        if(disen.name === seleccion.name) imagen.classList.add('selected')
          seleccionDiIndex.appendChild(imagen);

        imagen.addEventListener('click', ()=>{
          seleccionDiseno = disen
          actalizarProducto(disen)
        })
      })


    }

    //le pasamos el texto, precio y descripsion
    tituloIndex.textContent = sesionProducto.title
    precioIndex.textContent = sesionProducto.price
    descriptionIndex.textContent = sesionProducto.description

    //la funcion le pasamos el selectordeDiseño
    actalizarProducto(seleccionDiseno)
    //agregamos al carrito
    agregarProducto.addEventListener('click',()=>{
      agregando(sesionProducto, seleccionDiseno)
    })
}

function agregando(producto, diseno){
  let sesionProducto = JSON.parse(sessionStorage.getItem('sesionProducto')) || [];

  const existingItem = sesionProducto.find(item => item.id === producto.id
                            && item.disen === producto.name)

  if(existingItem){
    existingItem.quantity +=1//suma 
  }else{
    sesionProducto.push({
      id: producto.id,
      title: producto.title,
      price: producto.price,
      imagen: diseno.imagenGrande,
      quantity: 1
    });
  }

  sessionStorage.setItem('sesionProducto', JSON.stringify(sesionProducto))
}

function displayCarrito(){
    let productos = JSON.parse(sessionStorage.getItem('sesionProducto')) || []

    const lista_item = document.querySelector('.lista_item')
    const subtotal = document.querySelector('.subtotal')
    const grand_total = document.querySelector('.grand-total')

    lista_item.innerHTML = ''

    //valida
    if(productos.length === 0){
      lista_item.innerHTML = '<p>Carro vacio</p>'
      subtotal.textContent = '$0'
      grand_total.textContent = '$0'
      return
    }

    let subtotal_mostrar = 0

    productos.forEach((item, index)=>{
      const itemTotal = parseFloat(item.price.replace('$', ''))* item.quantity
      subtotal_mostrar += itemTotal

      const img = document.createElement('div')
      img.classList.add('lista_imagen')
      img.innerHTML =  `
            <img src="${item.imagen}" alt="">
                <p class="title">${item.title}</p>
                </div>
                <div class="precios">
                    <span class="price">${item.price}</span>
                </div>
                <div class="quantity"><input type="number" value="${item.quantity}" min="1"  data-index = ${index}></div>
                <span class="total-price">${itemTotal}</span>
                <button class="remove" data-index = ${index}><i class="ri-close-line"></i></button>
            `;
            lista_item.appendChild(img)  
            
            const botonEliminar = img.querySelector('.remove')
            botonEliminar.addEventListener('click', ()=>{
              eliminar(index)
            })

    })


     subtotal.textContent = `$${subtotal_mostrar.toFixed(2)}`
     grand_total.textContent = `$${subtotal_mostrar.toFixed(2)}`
}

function eliminar(index){
  // Obtenemos el carrito actual
  let productos = JSON.parse(sessionStorage.getItem('sesionProducto')) || [];
  // Eliminamos el producto en la posición indicada
  productos.splice(index, 1);
  // Guardamos el carrito actualizado
  sessionStorage.setItem('sesionProducto', JSON.stringify(productos));

  // Volvemos a mostrar el carrito
  displayCarrito();

}