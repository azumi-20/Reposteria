const contenedor = document.querySelector('.ful_img')
const imagenModal = document.querySelector('.img_show')
const galleria = document.querySelectorAll('.imga  ')

galleria.forEach(imagen=>{
    imagen.addEventListener('click', (e)=>{
        contenedor.style.display = 'flex';
        imagenModal.src = e.target.src
    })
})

//el modal cierr cunado se le hce click a fuera d la imagen
contenedor.addEventListener('click', (e)=>{
    if(e.target === contenedor){
        contenedor.style.display = 'none'
    }
})

