const ResumeUpload = ({setResumeFile,resumeFile}) => {
    return(
    <div className="w-full max-w-4xl mx-auto">
    <div className="border-2 border-dashed border-violet-300 rounded-3xl p-10 text-center bg-gradient-to-br from-violet-50 to-blue-50 transition-all duration-300 hover:shadow-xl hover:border-violet-500 mb-10 cursor-pointer">
        <input type="file" accept=".pdf" id="resume-upload" className="hidden" onChange={(e)=>setResumeFile(e.target.files[0])}/>
        <label htmlFor="resume-upload" className="cursor-pointer">
            <div className="text-6xl mb-4">📄</div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Upload resume
            </h2>
            <p className="text-gray-600 mb-4">
            Drag & drop your resume here or click to browse
            </p>
            
            <div className="inline-block bg-gradient-to-r from-violet-600 to-blue-600 font-semibold text-white transition-all duration-300 px-6 py-3 rounded-xl shadow-lg shadow-violet-500/30 hover:scale-105">
            Choose File
            </div>
            {resumeFile && (<p className="mt-4 text-green-600 font-medium">  Selected: {resumeFile.name}</p>)}
            <p className="text-sm text-gray-500 mt-4">
            Supports PDF
            </p>
        </label>
    </div>       
    </div>
    )
}

export default ResumeUpload;