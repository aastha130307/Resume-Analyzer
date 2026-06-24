const AnalyzeButton = ({onClick,loading})=>{
    return(
            <div className="w-full max-w-4xl mx-auto flex justify-center">
            <button onClick={onClick} disabled = {loading}className="cursor-pointer px-8 py-3 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-500 to-violet-600 text-white font-semibold shadow-lg shadow-cyan-500/25 hover:scale-105 hover:shadow-xl hover:shadow-violet-500/30 transition-all duration-300 active:scale-95 mt-8">{loading ? "Analyzing..." : "Analyze"}</button>
            </div>
    )
}

export default AnalyzeButton;