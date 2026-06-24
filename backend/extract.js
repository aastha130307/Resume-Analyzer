const pdf = require("pdf-parse");

async function extractText(buffer) {
    try {
        const data = await pdf(buffer);
        return data.text;
    } catch (err) {
        console.error("PDF extraction error:", err);
        throw err;
    }
}

module.exports = extractText;