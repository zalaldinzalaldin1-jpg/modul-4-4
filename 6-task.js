const path = require('path');

function getFileInfo(filePath) {
    return{
        FaylNomi: path.basename(filePath),
        NomiExtsiz: path.parse(filePath),
        Kengaytmasi:path.extname(filePath),
        JoylashganpPpka:path.dirname(filePath)
    };
}
const result = getFileInfo("C:/projects/app/index.js");
console.log(result);