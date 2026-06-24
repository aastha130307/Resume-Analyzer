import AnalyzeButton from "../components/AnalyzeButton";
import ResumeUpload from "../components/ResumeUpload";
import Results from "../components/Results";
import JobDescription from "../components/JobDescription";
import React,{useState} from "react";

const Home = ()=>{
    const [loading,setLoading] = useState(false);
    const [result,setResult] = useState(null);
    const [jobDescription,setJobDescription] =useState("");
    const [resumeFile,setResumeFile] = useState(null);

    const handleAnalyze = async()=>{
    try{
    if(!resumeFile){
        alert("Please upload resume file.");
        return;
    }
    if(!jobDescription.trim()){
        alert("Please enter job description");
        return;
    }
    setLoading(true);
    const formData = new FormData();
    formData.append("resume",resumeFile);
    formData.append("jobDescription",jobDescription);
    const response = await fetch(`${import.meta.env.VITE_API_URL}`/analyze,{
        method:"POST",
        body: formData,
    });
    const data = await response.json();
    console.log("Response status:", response.status);
    console.log("Response data:", data);
    setResult(data);
    }catch(err){
    console.error(err);
    alert("Analysis failed!");
    }finally{
        setLoading(false);
    }
    }
    return(
    <div className="min-h-screen p-8">
    <ResumeUpload setResumeFile={setResumeFile} resumeFile={resumeFile}/>
    <JobDescription jobDescription={jobDescription} setJobDescription={setJobDescription}/>
    <AnalyzeButton onClick={handleAnalyze} loading={loading}/>
    {result && (<Results result={result}/>)}   
    </div>   
    )
}
export default Home;