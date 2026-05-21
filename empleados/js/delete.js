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
    //Entrar
    document.querySelector('.btn-primary').addEventListener('click', borrar);
    
}

function borrar(){
    var id = document.getElementById('input-id').value;

    axios({
        method: 'delete',
        // Asegúrate de que esta URL coincida con lo que revisaste en el Paso 2
        url: url + '/empleado/delete/' + id, 
        // El token de seguridad DEBE ir aquí adentro
        headers: headers.headers 
    }).then(function(res) {
        console.log(res);
        alert("Empleado eliminado correctamente");
        window.location.href = "admin.html"; // Para que te regrese al menú automáticamente
    }).catch(function(err){
        console.log(err);
        alert("Ocurrió un error al eliminar. Revisa la consola.");
    });
}