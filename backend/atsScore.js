function calculateATS(keywordScore,res){
const resume = res.toLowerCase();

let contactScore = 0;
let skillScore = 0;
let projectScore = 0;
let educationScore = 0;
let experienceScore = 0;

if (/\S+@\S+\.\S+/.test(res))
        contactScore += 30;

    if (/(\+91)?[\s-]?\d{10}/.test(res))
        contactScore += 30;

if(resume.includes("linkedin"))
    contactScore+=20;

if(resume.includes("github"))
    contactScore+=20;

if(resume.includes("education") || resume.includes("bachelor") || resume.includes("b.tech.") || resume.includes("degree")){
    educationScore+=100;
}

if(resume.includes("project") || resume.includes("projects")){
    projectScore+=100;
}

if(resume.includes("skill") || resume.includes("technical skills")){
    skillScore = 100;
}

const experienceKeywords = [
    "experience",
    "work experience",
    "intern",
    "internship",
    "software engineer",
    "developer",
    "worked on"
  ];

const foundExperienceKeywords = experienceKeywords.filter(keyword =>resume.includes(keyword));

experienceScore = Math.round((foundExperienceKeywords.length /experienceKeywords.length) * 100);

const atsScore = Math.round(0.35*keywordScore + 0.2*projectScore + 0.15*skillScore + 0.1*contactScore + 0.1*educationScore + 0.1*experienceScore);

return{atsScore,breakdown:{ keywordScore,skillScore,projectScore,experienceScore,educationScore,contactScore}};
}

module.exports = calculateATS;