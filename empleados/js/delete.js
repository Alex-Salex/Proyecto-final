window.onload = init;
var url = 'http://localhost:3000';
var headers = {};

function init(){
    if(localStorage.getItem("token")){
        headers = {
            headers: {
                'Authorization': "bearer " + localStorage.getItem("token")
            }
        }
    }
    else{
        window.location.href = "index.html";
    }
    //Botón de entrar 
    document.querySelector('.btn-primary').addEventListener('click', borrar);
    
}

function borrar(){
    var id = document.getElementById('input-id').value;

    axios({
        method: 'delete',
        // Para aegurar que la conexión de la url coincidan
        url: url + '/empleado/delete/' + id, 
        headers: headers.headers 
    }).then(function(res) {
        console.log(res);
        alert("Empleado eliminado correctamente");
        window.location.href = "admin.html"; // Para regresar al menú 
    }).catch(function(err){
        console.log(err);
        alert("Ocurrió un error al eliminar. Revisa la consola.");
    });
}