const xlsx = require('xlsx');
const path = require('path');

// Ruta de archivo de Excel
const excelPath = path.join(__dirname, '../database.xlsx');

function readData(sheetName) {
    try {
        const workbook = xlsx.readFile(excelPath);
        const sheet = workbook.Sheets[sheetName];
        // Convierte la hoja de Excel a un arreglo de objetos JSON
        return xlsx.utils.sheet_to_json(sheet);
    } catch (error) {
        console.error(`Error leyendo la hoja ${sheetName}:`, error);
        return [];
    }
}

function writeData(sheetName, data) {
    try {
        const workbook = xlsx.readFile(excelPath);
        // Convierte el arreglo de objetos JSON de vuelta a formato de hoja
        const newSheet = xlsx.utils.json_to_sheet(data);
        workbook.Sheets[sheetName] = newSheet;
        // Sobrescribe el archivo Excel
        xlsx.writeFile(workbook, excelPath);
    } catch (error) {
        console.error(`Error escribiendo en la hoja ${sheetName}:`, error);
    }
}

module.exports = { readData, writeData };