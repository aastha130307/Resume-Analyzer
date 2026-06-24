function generateReport(result){
return `
ATS Score :${result.atsScore ?? 0}
Keyword Score :${result.keywordScore ?? 0}
Matched Keywords : ${(result.matchedKeywords??[]).join(",")}
Missing Keywords : ${(result.missingKeywords??[]).join(",")}
Strengths : ${(result.strengths ??[]).join("\n")}
Weaknesses : ${(result.weaknesses ??[]).join("\n")}
Generated On: ${new Date().toLocaleString()}
`;
}

module.exports = generateReport;