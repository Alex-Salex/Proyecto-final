const express = require('express');
const employee = express.Router();
const db = require('../config/database')

// Agregado de empleados
employee.post("/register", async(req, res, next) => {
    const { employee_name, employee_lastname, employee_number, employee_mail, employee_password, employee_address } = req.body;
    
    if (employee_name && employee_lastname && employee_number && employee_mail && employee_address) {
        let empleados = db.readData('Empleados');
        
        // Autoincrementar ID
        let newId = 1;
        if (empleados.length > 0) {
            const maxId = Math.max(...empleados.map(e => e.employee_id || 0));
            newId = maxId + 1;
        }

        const newEmployee = {
            employee_id: newId,
            employee_name,
            employee_lastname,
            employee_number,
            employee_mail,
            employee_password: employee_password || "",
            employee_address
        };

        empleados.push(newEmployee);
        db.writeData('Empleados', empleados); // Guardar en Excel

        return res.status(201).json({ code: 200, message: "Empleado agregado correctamente" });
    }
    return res.status(500).json({ code: 500, message: "Campos incompletos"});
});

// Eliminar empleados
employee.delete("/delete/:id", (req, res, next) => {
    const id = parseInt(req.params.id);
    let empleados = db.readData('Empleados');
    
    const initialLength = empleados.length;
    // Filtramos para quedarnos con todos menos con el que queremos borrar
    empleados = empleados.filter(e => e.employee_id !== id);

    if (empleados.length < initialLength) {
        db.writeData('Empleados', empleados); // Guardar cambios
        return res.status(200).json({ code: 200, message: "Empleado borrado correctamente"});
    }
    return res.status(404).json({ code: 404, message: "Empleado no encontrado."});
});

// Modificar
employee.put("/put/:id", (req, res, next) => {
    const id = parseInt(req.params.id);
    const { employee_name, employee_lastname, employee_number, employee_mail, employee_password, employee_address } = req.body;

    if (employee_name && employee_lastname && employee_number && employee_mail && employee_address) {
        let empleados = db.readData('Empleados');
        let index = empleados.findIndex(e => e.employee_id === id);

        if (index !== -1) {
            empleados[index] = {
                employee_id: id,
                employee_name,
                employee_lastname,
                employee_number,
                employee_mail,
                employee_password: employee_password || empleados[index].employee_password,
                employee_address
            };
            db.writeData('Empleados', empleados); // Guardar cambios
            return res.status(200).json({ code: 200, message: "Empleado actualizado correctamente" });
        }
        return res.status(404).json({ code: 404, message: "Empleado no encontrado."});
    }
    return res.status(500).json({ code: 500, message: "Campos incompletos"});
});

// Obtener todos los empleados
employee.get("/", (req, res, next) => {
    const empleados = db.readData('Empleados');
    return res.status(200).json({ code: 1, message: empleados});
});

// Obtener algun empleado con el nombre 
employee.get('/:name', (req, res, next) => {
    const name = req.params.name.toLowerCase();
    const empleados = db.readData('Empleados');
    
    const empd = empleados.filter(e => e.employee_name && e.employee_name.toLowerCase().includes(name));
    
    if (empd.length > 0) {
        return res.status(200).json({ code: 200, message: empd });
    }
    return res.status(404).send({ code: 404, message: "Empleado no encontrado" });
});

module.exports = employee;