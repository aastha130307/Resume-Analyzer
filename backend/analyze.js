const calculateATS = require("./atsScore");

function analyzeResume(resumeText,jobDescription){
const resume = resumeText.toLowerCase();
const jd = jobDescription.toLowerCase();

const skillDatabase = [
    "react",
    "javascript",
    "node.js",
    "express",
    "mongodb",
    "sql",
    "aws",
    "docker",
    "git",
    "redux",
    "tailwind css",
    "system design",
    "machine learning",
    "data structures",
    "algorithms",
    "python",
    "java",
    "c++"
  ];

  const jdKeywords = skillDatabase.filter(skill=>jd.includes(skill));
  const matchedKeywords = jdKeywords.filter(skill=>resume.includes(skill));
  const missingKeywords = jdKeywords.filter(skill=>!resume.includes(skill));

  const keywordScore = jdKeywords.length===0 ? 0 : Math.round((matchedKeywords.length/jdKeywords.length)*100);

  const atsResult = calculateATS(keywordScore,resume);

  const strengths = [];
  const weaknesses = [];
  if(keywordScore>=70){
    strengths.push("Strong keywords match with job description");
  }
  if(matchedKeywords.length>=5){
    strengths.push("Good technical skill coverage");
  }

  if(missingKeywords.length>0){
    weaknesses.push(`${missingKeywords.length} important skills are missing`);
  }

  if(keywordScore<50){
    weaknesses.push("Low alignment with job description");
  }

  return {...atsResult,keywordScore,matchedKeywords,missingKeywords,strengths,weaknesses};

}

module.exports = analyzeResume;

