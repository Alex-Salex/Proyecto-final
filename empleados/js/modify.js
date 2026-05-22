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
    document.querySelector('.btn-primary').addEventListener('click', modify);
    
}


function modify(){
    var id = document.getElementById('input-id').value;
    var name = document.getElementById('input-name').value;
    var lastname = document.getElementById('input-lastname').value;
    var number = document.getElementById('input-number').value;
    var mail = document.getElementById('input-mail').value;
    var pass = document.getElementById('input-password').value; 
    var address = document.getElementById('input-address').value;

    axios({
        method: 'put',
        url: url + "/empleado/put/" + id, // Primero cambiamos la ruta a /empleado/put/
        data: {
            employee_name: name,          // Segundo ponemos los nombres que va a usar el backend
            employee_lastname: lastname,
            employee_number: number,
            employee_mail: mail, 
            employee_password: pass,
            employee_address: address
        },
        headers: headers.headers          // Para estar seguros de que el token se envie 
    }).then(function(res) {
        console.log(res);
        alert("Empleado modificado exitosamente");
        window.location.href = "admin.html"; // Para regresar al menú
    }).catch(function(err){
        console.log(err);
        alert("Ocurrió un error al intentar modificar el empleado");    
    })
    
}