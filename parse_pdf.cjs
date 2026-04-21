const fs = require('fs');
const pdf = require('pdf-parse');

let dataBuffer = fs.readFileSync('d:/Game_Portfolio/Patnaik_Sumit_Siebel_Developer.pdf');

pdf(dataBuffer).then(function(data) {
    console.log(data.text);
}).catch(function(err) {
    console.error("Error formatting PDF:", err);
});
