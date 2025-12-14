const open = document.querySelector('.open')
const close = document.querySelector('.close')
const nav = document.querySelector('ul')
const item = document.querySelectorAll('li')

//cuando el contendio cargue el documento
document.addEventListener('DOMContentLoaded', function(){
    //evento click para abrir el menu
    open.addEventListener('click', function(){
        nav.classList.toggle('open-nav');
    })
    //se cierra el menu cuando se presione una opcion
    item.forEach(item =>{
        item.addEventListener('click', function(){
            nav.classList.toggle('open-nav')
        })
        
    })
})

