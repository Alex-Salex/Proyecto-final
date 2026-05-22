console.log("¡El archivo signin.js está vivo y funcionando!");

const url = 'http://localhost:3000';
let headers = {}; 

// Verificamos el token directamente al cargar el archivo
if(localStorage.getItem("token")){
    headers = {
        headers: {
            'Authorization': "bearer " + localStorage.getItem("token")
        }
    }
}

// Esta es la función que se llamará desde el HTML
function signin() {
    console.log("¡Se hizo clic en el botón!"); 
    
    const name = document.getElementById('input-name').value;
    const lastname = document.getElementById('input-lastname').value;
    const number = document.getElementById('input-number').value;
    const mail = document.getElementById('input-mail').value;
    const pass = document.getElementById('input-password').value; 
    const address = document.getElementById('input-address').value;

    console.log("Enviando datos al servidor..."); //Para ver si el codigo llego a este punto

    axios.post(url + "/empleado/register", {
        employee_name: name,
        employee_lastname: lastname,
        employee_number: number,
        employee_mail: mail, 
        employee_password: pass,
        employee_address: address
    }, headers)
    .then(function(res) {
        console.log("¡Éxito! Respuesta del servidor:", res);
        alert("Empleado registrado exitosamente");
        window.location.href = "admin.html"; 
    }).catch(function(err){
        console.log("Error del servidor:", err);
        alert("Ocurrió un error al intentar registrar el empleado. Revisa la consola.");
    });
}

// Función del botón de cancelar
function regresar() {
    window.location.href = "admin.html";
}