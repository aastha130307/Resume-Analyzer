import ResumeUpload from "./ResumeUpload";


const Results = ({result}) => {
    const API_URL=import.meta.env.VITE_API_URL;
    if(!result)return null;
    const handleDownload = () => {
    window.open(
        `${API_URL}/download-report?path=${result.pdfPath}`,
        "_blank"
    );
};

    return(
    <section className="max-w-6xl mx-auto mt-12 px-4">
    <div className="bg-white rounded-3xl shadow-lg p-8">
    <h2 className="font-bold text-3xl text-center mb-8">Resume Analysis Results</h2>
    <div className="md:grid md:grid-cols-2 gap-6 mb-8">
        <div className="bg-green-50 rounded-2xl font-semibold text-center p-6">
           <h3 className="text-lg font-semibold">ATS Score</h3>
           <p className="text-5xl font-bold text-green-600 mt-4">{result.atsScore}%</p>
        </div>
        <div className="bg-blue-50 rounded-2xl text-center p-6">
            <h3 className="text-lg font-semibold">Keyword Score</h3>
            <p className="text-5xl font-bold text-blue-600 mt-4">{result.keywordScore}</p>
        </div>
        </div>
        <div>
            <h3 className="text-xl font-bold text-green-600 mb-4">Matched Keywords</h3>
            <div className="flex flex-wrap gap-2">
                {result.matchedKeywords?.map((mk,index)=>(
                    <span key={index} className="px-3 py-2 bg-green-100 text-green-700 rounded-full">
                        {mk}
                    </span>
                ))}
            </div>
        </div>
        <div className="mt-4">
            <h3 className="font-bold text-xl text-red-600 mb-4">Missed Keyword</h3>
            <div className="flex flex-wrap gap-2">
                {result.missingKeywords?.map((keyword,index)=>(
                    <span key={index} className="px-3 py-2 bg-red-100 text-red-700 rounded-full">
                      {keyword}
                    </span>
                ))}
            </div>
        </div>
    </div>
    <div className="md:grid md:grid-cols-2 gap-6 mt-4">
    <div className="bg-green-50 p-6 rounded-2xl">
        <h3 className="text-xl font-bold text-green-700 mb-4">Strengths</h3>
        <ul className="space-y-2">
         {result.strengths?.map((strength,index)=>(
            <li key={index}>
                 ✅{strength}
            </li>
         ))}
        </ul>
    </div>
    <div className="bg-red-50 p-6 rounded-2xl mt-4">
    <h3 className="text-xl font-bold text-red-700 mb-4">Weaknesses</h3>
    <ul className="space-y-2">
    {result.weaknesses?.map((item,index)=>(
        <li key={index}>
            ❌ {item}
        </li>
    ))}
    </ul>
    </div>
    <div className="flex justify-center mt-8">
    <button onClick={handleDownload} className="px-6 py-3 rounded-xl bg-violet-600 text-white font-semibold shadow-lg hover:bg-violet-700 transition-all duration-300">
    Download PDF Report
    </button>
    </div>
    </div>
    </section>
    )
}

export default Results;