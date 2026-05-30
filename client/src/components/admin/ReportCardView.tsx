// import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
// import type { CandidateReport } from "../../services/adminService";

// type Props = {
//     reportData: CandidateReport;
//     onBack: () => void;
// };

// const ScoreDonut = ({ name, score, color }: { name: string; score: number; color: string }) => {
//     const data = [{ value: score }, { value: Math.max(0, 10 - score) }];

//     return (
//         <div className="flex flex-col items-center justify-center text-center p-4 bg-slate-950/30 rounded-xl border border-white/[0.02] h-full">
//             <div className="w-20 h-20 sm:w-24 sm:h-24 relative">
//                 <ResponsiveContainer width="100%" height="100%">
//                     <PieChart>
//                         <Pie
//                             data={data}
//                             dataKey="value"
//                             innerRadius="75%"
//                             outerRadius="90%"
//                             startAngle={90}
//                             endAngle={-270}
//                             stroke="none"
//                         >
//                             <Cell fill={color} />
//                             <Cell fill="rgba(255, 255, 255, 0.05)" />
//                         </Pie>
//                     </PieChart>
//                 </ResponsiveContainer>
//                 <div className="absolute inset-0 flex items-center justify-center flex-col">
//                     <span className="text-xs sm:text-sm font-black font-mono text-white leading-none">
//                         {score}
//                     </span>
//                     <span className="text-[9px] text-slate-500 font-mono mt-0.5 scale-90">
//                         /10
//                     </span>
//                 </div>
//             </div>
//             <span className="text-[10px] sm:text-xs text-slate-400 font-semibold mt-2 tracking-tight line-clamp-1 w-full px-1">
//                 {name}
//             </span>
//         </div>
//     );
// };

// export const ReportCardView = ({ reportData, onBack }: Props) => {
//     const skills = reportData?.skillBreakdown || {
//         technicalKnowledge: 0,
//         problemSolving: 0,
//         communication: 0,
//         confidence: 0,
//     };

//     const metrics = [
//         { name: "Technical Mastery", score: skills.technicalKnowledge, color: "#a855f7" },
//         { name: "Problem Solving", score: skills.problemSolving, color: "#d946ef" },
//         { name: "Communication", score: skills.communication, color: "#3b82f6" },
//         { name: "Confidence Vector", score: skills.confidence, color: "#6366f1" },
//     ];

//     const isExcellent = reportData.performanceLevel === "Excellent";

//     return (
//         <div className="bg-[#090f24]/90 border border-white/[0.06] rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-2xl animate-fadeIn space-y-6">

//             {/* Header / Top Navigation Layer */}
//             <div className="flex flex-row items-center justify-between border-b border-white/[0.06] pb-4 gap-2">
//                 <button
//                     onClick={onBack}
//                     className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/10 transition shrink-0"
//                 >
//                     ← Queue
//                 </button>
//                 <span className={`px-2.5 py-1 text-[10px] sm:text-xs font-black uppercase tracking-wider rounded-lg border truncate
//                     ${isExcellent
//                         ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
//                         : "bg-violet-500/10 text-violet-400 border-violet-500/20"
//                     }`}
//                 >
//                     Tier: {reportData.performanceLevel || "Pending"}
//                 </span>
//             </div>

//             {/* Core Layout Content Matrix */}
//             {/* 🌟 FIX: Added items-stretch to align left and right panels perfectly on desktop */}
//             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">

//                 {/* Visual Analytics Block - Responsive Donut Grid */}
//                 <div className="w-full flex flex-col justify-between bg-black/20 rounded-2xl border border-white/[0.02] p-4 sm:p-5">
//                     <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-3">
//                         Core Competency Matrix
//                     </h4>

//                     <div className="grid grid-cols-2 gap-3 h-full">
//                         {metrics.map((metric, index) => (
//                             <ScoreDonut
//                                 key={index}
//                                 name={metric.name}
//                                 score={metric.score}
//                                 color={metric.color}
//                             />
//                         ))}
//                     </div>
//                 </div>

//                 {/* Qualitative Feedback Stack */}
//                 {/* 🌟 FIX: Configured as a full height flex column container with balanced spacing */}
//                 <div className="flex flex-col justify-between gap-6 w-full h-full">

//                     {/* Strengths Card */}
//                     <div className="space-y-2.5 flex-1">
//                         <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-400">
//                             Primary Strengths Profile
//                         </h4>
//                         <div className="space-y-2">
//                             {reportData?.strengths && reportData.strengths.length > 0 ? (
//                                 reportData.strengths.map((strength, i) => (
//                                     <span key={i} className="text-xs text-slate-300 bg-emerald-500/[0.02] border border-emerald-500/10 px-3 py-2.5 rounded-lg block w-full leading-normal">
//                                         {strength}
//                                     </span>
//                                 ))
//                             ) : (
//                                 <span className="text-xs text-slate-500 italic block pl-1">No explicit strengths listed.</span>
//                             )}
//                         </div>
//                     </div>

//                     {/* Weaknesses Card */}
//                     <div className="space-y-2.5 flex-1">
//                         <h4 className="text-xs uppercase font-bold tracking-wider text-rose-400">
//                             Identified Weaknesses
//                         </h4>
//                         <div className="space-y-2">
//                             {reportData?.weaknesses && reportData.weaknesses.length > 0 ? (
//                                 reportData.weaknesses.map((weakness, i) => (
//                                     <span key={i} className="text-xs text-slate-400 bg-rose-500/[0.02] border border-rose-500/10 px-3 py-2.5 rounded-lg block w-full leading-normal">
//                                         {weakness}
//                                     </span>
//                                 ))
//                             ) : (
//                                 <span className="text-xs text-slate-500 italic block pl-1">No major improvement vectors detected.</span>
//                             )}
//                         </div>
//                     </div>

//                 </div>
//             </div>

//             {/* Bottom Composite Action Guidance Panel */}
//             <div className="border border-violet-500/20 bg-violet-500/[0.01] rounded-xl p-4">
//                 <h4 className="text-xs uppercase font-bold tracking-wider text-violet-400 mb-1">
//                     AI Evaluator Guidance
//                 </h4>
//                 <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
//                     {reportData.recommendations && reportData.recommendations[0]
//                         ? reportData.recommendations[0]
//                         : "No dynamic evaluations provided for this session context."}
//                 </p>
//             </div>
//         </div>
//     );
// };

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";
import type { CandidateReport } from "../../services/adminService";

type Props = {
    reportData: CandidateReport;
    onBack: () => void;
};

const ScoreDonut = ({ name, score, color }: { name: string; score: number; color: string }) => {
    const validScore = typeof score === "number" ? score : 0;
    const data = [{ value: validScore }, { value: Math.max(0, 10 - validScore) }];

    return (
        <div className="flex flex-col items-center justify-center text-center p-4 bg-slate-950/30 rounded-xl border border-white/[0.02] h-full transition-all duration-200 hover:border-white/5">
            <div className="w-20 h-20 sm:w-24 sm:h-24 relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={data}
                            dataKey="value"
                            innerRadius="75%"
                            outerRadius="90%"
                            startAngle={90}
                            endAngle={-270}
                            stroke="none"
                        >
                            <Cell fill={color} />
                            <Cell fill="rgba(255, 255, 255, 0.05)" />
                        </Pie>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                    <span className="text-xs sm:text-sm font-black font-mono text-white leading-none">
                        {validScore}
                    </span>
                    <span className="text-[9px] text-slate-500 font-mono mt-0.5 scale-90">/10</span>
                </div>
            </div>
            <span className="text-[10px] sm:text-xs text-slate-400 font-semibold mt-2 tracking-tight line-clamp-1 w-full px-1">
                {name}
            </span>
        </div>
    );
};

export const ReportCardView = ({ reportData, onBack }: Props) => {
    const skills = reportData?.skillBreakdown || {
        technicalKnowledge: 0,
        problemSolving: 0,
        communication: 0,
        confidence: 0,
    };

    const metrics = [
        { name: "Technical Mastery", score: skills.technicalKnowledge, color: "#a855f7" },
        { name: "Problem Solving", score: skills.problemSolving, color: "#d946ef" },
        { name: "Communication", score: skills.communication, color: "#3b82f6" },
        { name: "Confidence Vector", score: skills.confidence, color: "#6366f1" },
    ];

    const isExcellent = reportData?.performanceLevel === "Excellent";

    return (
        <div className="bg-[#090f24]/90 border border-white/[0.06] rounded-2xl p-4 sm:p-6 shadow-2xl backdrop-blur-2xl animate-fadeIn space-y-6">
            {/* Header Configuration */}
            <div className="flex flex-row items-center justify-between border-b border-white/[0.06] pb-4 gap-2">
                <button
                    onClick={onBack}
                    className="text-xs text-slate-400 hover:text-white flex items-center gap-1 bg-white/5 px-2.5 py-1.5 rounded-lg border border-white/10 transition shrink-0"
                >
                    ← Queue
                </button>
                <span
                    className={`px-2.5 py-1 text-[10px] sm:text-xs font-black uppercase tracking-wider rounded-lg border truncate ${
                        isExcellent
                            ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                            : "bg-violet-500/10 text-violet-400 border-violet-500/20"
                    }`}
                >
                    Tier: {reportData?.performanceLevel || "Pending"}
                </span>
            </div>

            {/* Core Panels Grid Setup */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
                {/* Left Side: Competency Block */}
                <div className="w-full flex flex-col bg-black/20 rounded-2xl border border-white/[0.02] p-4 sm:p-5">
                    <h4 className="text-xs uppercase font-bold tracking-wider text-slate-400 mb-3">
                        Core Competency Matrix
                    </h4>
                    <div className="grid grid-cols-2 gap-3 flex-1">
                        {metrics.map((metric, index) => (
                            <ScoreDonut
                                key={index}
                                name={metric.name}
                                score={metric.score}
                                color={metric.color}
                            />
                        ))}
                    </div>
                </div>

                {/* Right Side: Qualitative Cards Container */}
                <div className="flex flex-col gap-4 w-full justify-between">
                    {/* Strengths Card */}
                    <div className="space-y-2.5 flex-1 bg-black/10 p-4 rounded-xl border border-white/[0.01]">
                        <h4 className="text-xs uppercase font-bold tracking-wider text-emerald-400">
                            Primary Strengths Profile
                        </h4>
                        <div className="space-y-2">
                            {reportData?.strengths && reportData.strengths.length > 0 ? (
                                reportData.strengths.map((strength, i) => (
                                    <span
                                        key={i}
                                        className="text-xs text-slate-300 bg-emerald-500/[0.01] border border-emerald-500/5 px-3 py-2 rounded-lg block w-full leading-normal"
                                    >
                                        {strength}
                                    </span>
                                ))
                            ) : (
                                <span className="text-xs text-slate-500 italic block pl-1">
                                    No explicit strengths listed.
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Weaknesses Card */}
                    <div className="space-y-2.5 flex-1 bg-black/10 p-4 rounded-xl border border-white/[0.01]">
                        <h4 className="text-xs uppercase font-bold tracking-wider text-rose-400">
                            Identified Weaknesses
                        </h4>
                        <div className="space-y-2">
                            {reportData?.weaknesses && reportData.weaknesses.length > 0 ? (
                                reportData.weaknesses.map((weakness, i) => (
                                    <span
                                        key={i}
                                        className="text-xs text-slate-400 bg-rose-500/[0.01] border border-rose-500/5 px-3 py-2 rounded-lg block w-full leading-normal"
                                    >
                                        {weakness}
                                    </span>
                                ))
                            ) : (
                                <span className="text-xs text-slate-500 italic block pl-1">
                                    No major improvement vectors detected.
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Evaluation Guidance Section */}
            <div className="border border-violet-500/20 bg-violet-500/[0.01] rounded-xl p-4">
                <h4 className="text-xs uppercase font-bold tracking-wider text-violet-400 mb-1">
                    AI Evaluator Guidance
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-medium">
                    {reportData?.recommendations?.[0] ||
                        "No dynamic evaluations provided for this session context."}
                </p>
            </div>
        </div>
    );
};