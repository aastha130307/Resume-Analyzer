const JobDescription = ({jobDescription,setJobDescription}) => {
    return(
    <div className="w-full max-w-4xl mx-auto">
        <div className="bg-white/10 border border-gray-100 rounded-3xl p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)] transition-all duration-300  hover:-translate-y-1
          hover:shadow-[0_25px_70px_rgba(124,58,237,0.15)]">
        <h2 className="font-extrabold  bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 mb-3 text-transparent bg-clip-text">Job Description</h2>
        <p className="text-gray-600 text-base mb-6">Paste the complete job description to generate ATS compatibility analysis.</p>
        <textarea placeholder="Enter description" rows={12} value={jobDescription} onChange={(e) => setJobDescription(e.target.value)} className="w-full rounded-2xl bg-gray-50 border border-gray-200 p-5 text-gray-800 placeholder-gray-400 resize-none shadow-inner transition-all duration-300 shadow-lg focus:outline-none focus:ring-4 focus:ring-violet-500/20 focus:border-violet-500 focus:bg-white" required></textarea>
        <div className="flex justify-between items-center mt-4">
          <span className="text-sm text-gray-500">
            Paste a full job posting for best results
          </span>

          <div className=" px-4 py-2 rounded-full bg-violet-100 text-violet-700 text-sm font-medium">
            ATS Ready
          </div>
        </div>
        </div>
    </div>
    )
}

export default JobDescription;