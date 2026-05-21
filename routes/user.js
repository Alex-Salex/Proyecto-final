const express = require('express');
const jwt = require('jsonwebtoken');
const user = express.Router();
const db = require('../config/database'); // Ahora importa nuestras funciones de Excel

// Autenticación (Login)
user.post("/login", (req, res, next) => {
    const { user_mail, user_password } = req.body;

    if (user_mail && user_password) {
        // Leemos la hoja 'Users' del Excel
        const users = db.readData('Users');
        
// Buscamos si existe un usuario asegurándonos de convertir todo a texto 
        // y quitar espacios en blanco accidentales (.trim())
        const foundUser = users.find(u => 
            String(u.user_mail).trim() === String(user_mail).trim() && 
            String(u.user_password).trim() === String(user_password).trim()
        );

        if (foundUser) {
            const token = jwt.sign({
                user_id: foundUser.user_id,
                user_mail: foundUser.user_mail
            }, "debugkey");
            return res.status(200).json({ code: 200, message: token });
        } else {
            return res.status(200).json({ code: 401, message: "Usuario y/o contraseña incorrectos." });
        }
    }
    return res.status(500).json({ code: 500, message: "Campos incompletos." });
});

module.exports = user;