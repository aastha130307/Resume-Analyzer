require ("dotenv").config();
const cors = require("cors");
const express = require("express");
const multer = require("multer");
const extractText = require("./extract");
const analyzeResume = require("./analyze");
const generateReport = require("./generateReport");
const generatePDF = require("./generatePDF");
const path = require("path");


const app = express();
app.use(cors({
  origin:[
    "https://resume-analyzer-ecru-rho.vercel.app/",
    "http://localhost:5173/"
  ]
}));

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024, 
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, true);
    } else {
      cb(new Error("Only PDF files are allowed"));
    }
  }
});

app.get("/",(req,res)=>{
    res.send("Resume Analyzer API running!");
});

app.post("/analyze",upload.single("resume"),async(req,res)=>{
    try{
    if (!req.file) {
    return res.status(400).json({
        error: "Please upload a resume"
    });
    }
    const text = await extractText(req.file.buffer);
    const jobDescription = req.body.jobDescription;
    if (!jobDescription) {
    return res.status(400).json({
    error: "Job description is required"
    });
    }
    console.log("FILE:", req.file);
    console.log("BODY:", req.body);
    const result = analyzeResume(text,jobDescription);
    const pdfPath = await generatePDF(result);
    res.json({
      ...result,
      pdfPath
    });
    }catch(err){
         console.error("🔥 SERVER ERROR:", err);
         res.status(500).json({ 
          error: err.message,
          stack: err.stack
        });
    }
});

app.get("/download-report", (req, res) => {
    const pdfPath = req.query.path;

    res.download(pdfPath, "Resume-Analysis-Report.pdf", (err) => {

        if (err) {
            console.error(err);
        }

        fs.unlink(pdfPath, (unlinkErr) => {
            if (unlinkErr) {
                console.error("Failed to delete PDF:", unlinkErr);
            }
        });

    });
});

app.use((err, req, res, next) => {
  console.error("🔥 MULTER/EXPRESS ERROR:", err);
    res.status(500).json({
        error: err.message || "Something went wrong"
    });
});

const PORT = process.env.PORT || 8000;

app.listen(PORT,()=>{
    console.log(`App is listening on PORT ${PORT}`);
})