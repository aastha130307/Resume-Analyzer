const PDFDocument = require("pdfkit");
const fs = require("fs");
const generateReport = require ("./generateReport");


function generatePDF(result){
    return new Promise((resolve,reject)=>{const doc = new PDFDocument();
    const outputPath = `report-${Date.now()}.pdf`;
    const stream = fs.createWriteStream(outputPath)
    doc.pipe(stream);
    doc
    .fontSize(20)
    .text("Resume Analysis Report",{
        align:"center",
    })

    doc.moveDown();

    const reportText = generateReport(result);
    doc
    .fontSize(12)
    .text(reportText,{
        align:"left",
    })

    stream.on("finish", () => resolve(outputPath));
    stream.on("error", reject);
     doc.end();
    })
}

module.exports = generatePDF;