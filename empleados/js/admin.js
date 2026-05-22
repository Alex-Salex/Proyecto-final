window.onload = init;

function init(){
    //Botón de eliminar
    document.querySelector('.btn-secondary').addEventListener('click', function() {
        
        window.location.href = "delete.html"
    });
    //Botón de modificar
    document.querySelector('.btn-primary').addEventListener('click', function() {
        
        window.location.href = "modify.html"
    });
    //Botón de obtener
    document.querySelector('.btn-info').addEventListener('click', function() {
        
        window.location.href = "get.html"
    });
    
    document.querySelector('.btn-reg').addEventListener('click', function() {
        
        window.location.href = "signin.html"
    }); 
}