// import { useEffect, useRef, useState, useCallback } from "react";
// import { useNavigate, useParams } from "react-router-dom";
// import { getInterviewQuestions } from "../../services/interviewService";
// import { submitAnswers } from "../../services/answerService";
// import { showErrorToast, showSuccessToast } from "../../utils/toast";
// import InterviewTimer from "./InterviewTimer";
// import type { Question } from "../../types/question";

// const styles = {
//   layoutWrapper:
//     "min-h-screen bg-[#040815] text-slate-100 flex flex-col justify-between items-center px-3 py-4 sm:px-4 sm:py-12 select-none relative overflow-x-hidden",
//   glowLeft:
//     "absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-[550px] h-[550px] rounded-full bg-violet-600/5 blur-[140px] pointer-events-none -z-10",
//   glowRight:
//     "absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[550px] h-[550px] rounded-full bg-fuchsia-600/5 blur-[140px] pointer-events-none -z-10",
//   container:
//     "w-full max-w-4xl relative z-10 flex-1 flex flex-col justify-center",
//   workspaceCard:
//     "bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[24px] p-4 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden mt-3 sm:mt-6",
//   textarea:
//     "w-full rounded-2xl bg-slate-950/60 border border-white/[0.08] p-4 sm:p-5 text-slate-100 placeholder-slate-600 outline-none resize-none transition-all duration-300 font-medium leading-relaxed focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 min-h-[160px] sm:min-h-[220px]",
//   btnSecondary:
//     "flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-xl font-bold bg-white/[0.02] border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.05] disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.98] text-xs sm:text-sm",
//   btnPrimary:
//     "flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-xl shadow-purple-500/10 active:scale-[0.98] text-xs sm:text-sm",
// };

// const InterviewSession = () => {
//   const navigate = useNavigate();
//   const { id } = useParams();

//   const [questions, setQuestions] = useState<Question[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [submitting, setSubmitting] = useState(false);
//   const [showQuitModal, setShowQuitModal] = useState(false);

//   const hasSubmittedRef = useRef(false);
//   const isFetchingRef = useRef(false);

//   // Persistence: Hydrate current question index from sessionStorage safely
//   const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(
//     () => {
//       const savedIndex = sessionStorage.getItem("currentQuestionIndex");
//       return savedIndex ? parseInt(savedIndex, 10) : 0;
//     },
//   );

//   // Persistence: Hydrate structural text answers from sessionStorage safely
//   const [answers, setAnswers] = useState<string[]>(() => {
//     const savedAnswers = sessionStorage.getItem("interviewAnswers");
//     return savedAnswers ? JSON.parse(savedAnswers) : [];
//   });

//   const currentAnswer = answers[currentQuestionIndex] || "";

//   // Keep internal state and cached sessionStorage layers in sync
//   useEffect(() => {
//     sessionStorage.setItem(
//       "currentQuestionIndex",
//       currentQuestionIndex.toString(),
//     );
//   }, [currentQuestionIndex]);

//   useEffect(() => {
//     sessionStorage.setItem("interviewAnswers", JSON.stringify(answers));
//   }, [answers]);

//   // Handle assessment timer setup constraints
//   useEffect(() => {
//     const existingEndTime = localStorage.getItem("interviewEndTime");
//     if (!existingEndTime) {
//       const endTime = Date.now() + 15 * 60 * 1000;
//       localStorage.setItem("interviewEndTime", endTime.toString());
//     }
//   }, []);

//   // Core execution block for handling final standard or automated data submission layers
//   const executeSubmission = useCallback(
//     async (finalAnswers: string[], targetQuestions: Question[]) => {
//       if (hasSubmittedRef.current) return;
//       hasSubmittedRef.current = true;

//       try {
//         setSubmitting(true);
//         if (!id) return;

//         const formattedAnswers = targetQuestions.map((question, index) => ({
//           questionId: question._id,
//           answer: finalAnswers[index] || "",
//         }));

//         await submitAnswers(id, formattedAnswers);

//         localStorage.removeItem("interviewEndTime");
//         sessionStorage.removeItem("currentQuestionIndex");
//         sessionStorage.removeItem("interviewAnswers");

//         showSuccessToast("Interview submitted successfully 🎉");
//         navigate(`/interview/result/${id}`, { replace: true });
//       } catch (error) {
//         console.error("Submission operational crash:", error);
//         hasSubmittedRef.current = false;
//         showErrorToast("Failed to submit interview");
//       } finally {
//         setSubmitting(false);
//       }
//     },
//     [id, navigate],
//   );

//   // Public submission event handler attached directly to UX execution paths
//   const finishInterview = useCallback(
//     (finalAnswers: string[]) => {
//       executeSubmission(finalAnswers, questions);
//     },
//     [executeSubmission, questions],
//   );

//   // Primary API Data fetch pipeline loop
//   useEffect(() => {
//     if (isFetchingRef.current) return;
//     isFetchingRef.current = true;

//     const fetchQuestions = async () => {
//       try {
//         setLoading(true);
//         if (!id) {
//           setLoading(false);
//           return;
//         }

//         const data = await getInterviewQuestions(id);

//         if (!data || data.length === 0) {
//           setQuestions([]);
//           setLoading(false);
//           return;
//         }

//         setQuestions(data);

//         // Routing interception if returning from code layout environments
//         const savedIndex = sessionStorage.getItem("currentQuestionIndex");
//         const currentIndex = savedIndex ? parseInt(savedIndex, 10) : 0;

//         if (currentIndex >= data.length) {
//           const cachedAnswers = sessionStorage.getItem("interviewAnswers");
//           const finalAnswers = cachedAnswers ? JSON.parse(cachedAnswers) : [];
//           await executeSubmission(finalAnswers, data);
//         }
//       } catch (error) {
//         console.error("Data pipeline load exception:", error);
//         showErrorToast("Failed to fetch evaluation layout");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchQuestions();
//   }, [id, executeSubmission]);

//   const handleTimeUp = () => {
//     if (hasSubmittedRef.current) return;
//     showErrorToast("Time is up. Interview submitted automatically.");
//     executeSubmission(answers, questions);
//   };

//   const handleAnswerChange = (value: string) => {
//     const updatedAnswers = [...answers];
//     updatedAnswers[currentQuestionIndex] = value;
//     setAnswers(updatedAnswers);
//   };

//   const currentQuestion = questions[currentQuestionIndex];

//   const handleNextQuestion = useCallback(() => {
//     if (!currentQuestion) return;
//     const activeAnswer = answers[currentQuestionIndex] || "";

//     if (currentQuestion.type !== "Coding" && !activeAnswer.trim()) {
//       showErrorToast("Please provide an answer before moving forward");
//       return;
//     }

//     if (currentQuestion.type === "Coding") {
//       navigate(
//         `/coding/${currentQuestion._id}?interviewId=${id}&index=${currentQuestionIndex}`,
//       );
//       return;
//     }

//     if (currentQuestionIndex < questions.length - 1) {
//       setCurrentQuestionIndex((prev) => prev + 1);
//     } else {
//       executeSubmission(answers, questions);
//     }
//   }, [
//     currentQuestion,
//     currentQuestionIndex,
//     questions,
//     answers,
//     id,
//     navigate,
//     executeSubmission,
//   ]);

//   const handlePreviousQuestion = () => {
//     if (currentQuestionIndex === 0) {
//       navigate(-1);
//       return;
//     }
//     setCurrentQuestionIndex((prev) => prev - 1);
//   };

//   // Keyboard events tracking loop
//   useEffect(() => {
//     const handleKeyDown = (e: KeyboardEvent) => {
//       if (e.ctrlKey && e.key === "Enter") {
//         e.preventDefault();
//         handleNextQuestion();
//       }
//     };
//     window.addEventListener("keydown", handleKeyDown);
//     return () => window.removeEventListener("keydown", handleKeyDown);
//   }, [handleNextQuestion]);

//   // Guard Clause 1: Loader takes UI layout priority until variables resolve
//   if (loading) {
//     return (
//       <div className="min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-3">
//         <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
//         <span className="text-sm font-medium tracking-wide animate-pulse">
//           Setting up secure assessment link...
//         </span>
//       </div>
//     );
//   }

//   // Guard Clause 2: Check bounds cleanly after full data loads finish
//   if (!questions.length || !currentQuestion) {
//     return (
//       <div className="min-h-screen bg-[#040815] text-slate-400 flex items-center justify-center font-medium">
//         No active evaluation sequences detected.
//       </div>
//     );
//   }

//   const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

//   return (
//     <div className={styles.layoutWrapper}>
//       <div className={styles.glowLeft} />
//       <div className={styles.glowRight} />

//       <div className={styles.container}>
//         <div className="flex items-center justify-between gap-4 mb-3 sm:mb-6">
//           <div>
//             <h1 className="text-lg sm:text-2xl font-black text-white tracking-tight">
//               Active Evaluation Matrix
//             </h1>
//             <p className="text-[11px] sm:text-sm text-slate-500 mt-0.5">
//               Maintain system visibility. Do not refresh window.
//             </p>
//           </div>

//           <button
//             disabled={submitting}
//             onClick={() => setShowQuitModal(true)}
//             className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-bold text-rose-400 hover:text-rose-300 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 hover:border-rose-500/20 rounded-xl transition-all duration-200 disabled:opacity-30"
//           >
//             <svg
//               className="w-3.5 h-3.5"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//               strokeWidth={2.5}
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
//               />
//             </svg>
//             <span>Quit</span>
//           </button>
//         </div>

//         <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 items-stretch">
//           <div className="md:col-span-1 bg-white/[0.01] border border-white/[0.04] backdrop-blur-md rounded-2xl p-3 sm:p-4 flex flex-col justify-center">
//             <div className="flex justify-between items-end text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 sm:mb-2.5">
//               <span>Progress Index</span>
//               <span className="text-slate-300 font-mono text-xs sm:text-sm">
//                 {currentQuestionIndex + 1}/{questions.length}
//               </span>
//             </div>
//             <div className="w-full h-1.5 sm:h-2 bg-slate-900 rounded-full overflow-hidden border border-white/[0.02]">
//               <div
//                 style={{ width: `${progress}%` }}
//                 className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500"
//               />
//             </div>
//           </div>

//           <div className="md:col-span-2">
//             <InterviewTimer onTimeUp={handleTimeUp} />
//           </div>
//         </div>

//         <div className={styles.workspaceCard}>
//           <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/5 blur-2xl pointer-events-none" />

//           <span className="inline-flex items-center text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] text-violet-400 mb-1.5 sm:mb-3">
//             Prompt Objective
//           </span>
//           <h2 className="text-base sm:text-xl md:text-2xl font-bold leading-relaxed text-slate-100 line-clamp-4 sm:line-clamp-none">
//             {currentQuestion.question}
//           </h2>

//           <div className="mt-4 sm:mt-8 border-t border-white/[0.04] pt-4 sm:pt-6">
//             <div className="flex justify-between items-center mb-2">
//               <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500">
//                 Your Response Terminal
//               </label>
//               <span className="text-[11px] text-slate-600 font-mono hidden sm:inline">
//                 UTF-8 Compiler Active
//               </span>
//             </div>

//             <textarea
//               disabled={submitting || currentQuestion.type === "Coding"}
//               value={
//                 currentQuestion.type === "Coding"
//                   ? "Coding Solution under development on Workspace..."
//                   : currentAnswer
//               }
//               onChange={(e) => handleAnswerChange(e.target.value)}
//               placeholder={
//                 currentQuestion.type === "Coding"
//                   ? "Click 'Open Coding Workspace' below to write code..."
//                   : "Structure your solution clearly..."
//               }
//               className={`${styles.textarea} disabled:opacity-40 disabled:cursor-not-allowed`}
//             />

//             <div className="flex justify-between items-center mt-2 sm:mt-3">
//               <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
//                 Shortcuts:{" "}
//                 <kbd className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-400">
//                   Ctrl
//                 </kbd>{" "}
//                 +{" "}
//                 <kbd className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-400">
//                   Enter
//                 </kbd>{" "}
//                 to proceed
//               </p>
//               <span className="text-[11px] sm:text-xs font-mono text-slate-500">
//                 {currentAnswer.length} chars
//               </span>
//             </div>
//           </div>

//           <div className="flex items-center justify-between mt-5 sm:mt-8 border-t border-white/[0.04] pt-4 sm:pt-6">
//             <button
//               onClick={handlePreviousQuestion}
//               disabled={submitting}
//               className={styles.btnSecondary}
//             >
//               <svg
//                 className="w-3.5 h-3.5 sm:w-4 sm:h-4"
//                 fill="none"
//                 viewBox="0 0 24 24"
//                 stroke="currentColor"
//                 strokeWidth={2.5}
//               >
//                 <path
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                   d="M10 19l-7-7m0 0l7-7m-7 7h18"
//                 />
//               </svg>
//               <span>Backtrack</span>
//             </button>

//             <button
//               onClick={handleNextQuestion}
//               disabled={
//                 submitting ||
//                 (currentQuestion.type !== "Coding" && !currentAnswer.trim())
//               }
//               className={styles.btnPrimary}
//             >
//               {submitting ? (
//                 <>
//                   <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
//                   <span>Transmitting...</span>
//                 </>
//               ) : currentQuestion.type === "Coding" ? (
//                 <>
//                   <span>Open Coding Workspace</span>
//                   <svg
//                     className="w-3.5 h-3.5 sm:w-4 sm:h-4"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2.5}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M14 5l7 7m0 0l-7 7m7-7H3"
//                     />
//                   </svg>
//                 </>
//               ) : currentQuestionIndex === questions.length - 1 ? (
//                 <>
//                   <span>
//                     Commit Assignment
//                   </span>
//                   <svg
//                     className="w-3.5 h-3.5 sm:w-4 sm:h-4"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2.5}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 002-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
//                     />
//                   </svg>
//                 </>
//               ) : (
//                 <>
//                   <span>Advance Stream</span>
//                   <svg
//                     className="w-3.5 h-3.5 sm:w-4 sm:h-4"
//                     fill="none"
//                     viewBox="0 0 24 24"
//                     stroke="currentColor"
//                     strokeWidth={2.5}
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       d="M14 5l7 7m0 0l-7 7m7-7H3"
//                     />
//                   </svg>
//                 </>
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {showQuitModal && (
//         <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
//           <div className="bg-[#090f24] border border-white/[0.08] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
//             <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">
//               Abort Active Session?
//             </h3>
//             <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
//               Quitting terminates processing sequences. Progress variables cache
//               drops permanently.
//             </p>
//             <div className="flex gap-3 mt-5 sm:mt-6">
//               <button
//                 onClick={() => setShowQuitModal(false)}
//                 className="flex-1 py-2.5 sm:py-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 rounded-xl font-bold text-slate-300 text-xs sm:text-sm transition"
//               >
//                 Resume
//               </button>
//               <button
//                 onClick={() => {
//                   sessionStorage.clear();
//                   navigate(-1);
//                 }}
//                 className="flex-1 py-2.5 sm:py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs sm:text-sm transition shadow-lg"
//               >
//                 Discard & Exit
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// };

// export default InterviewSession;

//  -------------------------

import { useEffect, useRef, useState, useCallback } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom"; // Added useSearchParams
import { getInterviewQuestions } from "../../services/interviewService";
import { submitAnswers } from "../../services/answerService";
import { showErrorToast, showSuccessToast } from "../../utils/toast";
import InterviewTimer from "./InterviewTimer";
import type { Question } from "../../types/question";

const styles = {
  layoutWrapper:
    "min-h-screen bg-[#040815] text-slate-100 flex flex-col justify-between items-center px-3 py-4 sm:px-4 sm:py-12 select-none relative overflow-x-hidden",
  glowLeft:
    "absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-[550px] h-[550px] rounded-full bg-violet-600/5 blur-[140px] pointer-events-none -z-10",
  glowRight:
    "absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[550px] h-[550px] rounded-full bg-fuchsia-600/5 blur-[140px] pointer-events-none -z-10",
  container:
    "w-full max-w-4xl relative z-10 flex-1 flex flex-col justify-center",
  workspaceCard:
    "bg-gradient-to-br from-[#090f24]/90 via-[#060b1a]/95 to-[#030611] border border-white/[0.06] rounded-[24px] p-4 sm:p-10 shadow-[0_30px_70px_rgba(0,0,0,0.5)] backdrop-blur-2xl relative overflow-hidden mt-3 sm:mt-6",
  textarea:
    "w-full rounded-2xl bg-slate-950/60 border border-white/[0.08] p-4 sm:p-5 text-slate-100 placeholder-slate-600 outline-none resize-none transition-all duration-300 font-medium leading-relaxed focus:border-violet-500/50 focus:ring-4 focus:ring-violet-500/10 min-h-[160px] sm:min-h-[220px]",
  btnSecondary:
    "flex items-center gap-2 px-4 py-2.5 sm:px-5 sm:py-3.5 rounded-xl font-bold bg-white/[0.02] border border-white/10 text-slate-300 hover:text-white hover:bg-white/[0.05] disabled:opacity-20 disabled:cursor-not-allowed transition-all duration-200 active:scale-[0.98] text-xs sm:text-sm",
  btnPrimary:
    "flex items-center gap-2 px-4 py-2.5 sm:px-6 sm:py-3.5 rounded-xl font-bold bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-300 shadow-xl shadow-purple-500/10 active:scale-[0.98] text-xs sm:text-sm",
};

const InterviewSession = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [searchParams] = useSearchParams(); // To safely track indexes if needed

  const [questions, setQuestions] = useState<Question[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showQuitModal, setShowQuitModal] = useState(false);

  const hasSubmittedRef = useRef(false);
  const isFetchingRef = useRef(false);

  // Persistence Hydration Layers
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(() => {
    const savedIndex = sessionStorage.getItem("currentQuestionIndex");
    return savedIndex ? parseInt(savedIndex, 10) : 0;
  });

  const [answers, setAnswers] = useState<string[]>(() => {
    const savedAnswers = sessionStorage.getItem("interviewAnswers");
    return savedAnswers ? JSON.parse(savedAnswers) : [];
  });

  const currentAnswer = answers[currentQuestionIndex] || "";

  // Keep state collections completely synced with sessionStorage
  useEffect(() => {
    sessionStorage.setItem("currentQuestionIndex", currentQuestionIndex.toString());
  }, [currentQuestionIndex]);

  useEffect(() => {
    sessionStorage.setItem("interviewAnswers", JSON.stringify(answers));
  }, [answers]);

  // Handle baseline duration assessment setup
  useEffect(() => {
    const existingEndTime = localStorage.getItem("interviewEndTime");
    if (!existingEndTime) {
      const endTime = Date.now() + 15 * 60 * 1000;
      localStorage.setItem("interviewEndTime", endTime.toString());
    }
  }, []);

  // Central submission handler block
  const executeSubmission = useCallback(
    async (finalAnswers: string[], targetQuestions: Question[]) => {
      if (hasSubmittedRef.current) return;
      hasSubmittedRef.current = true;

      try {
        setSubmitting(true);
        if (!id) return;

        const formattedAnswers = targetQuestions.map((question, index) => ({
          questionId: question._id,
          answer: finalAnswers[index] || "",
        }));

        await submitAnswers(id, formattedAnswers);

        localStorage.removeItem("interviewEndTime");
        sessionStorage.removeItem("currentQuestionIndex");
        sessionStorage.removeItem("interviewAnswers");

        showSuccessToast("Interview submitted successfully 🎉");
        navigate(`/interview/result/${id}`, { replace: true });
      } catch (error) {
        console.error("Submission operational crash:", error);
        hasSubmittedRef.current = false;
        showErrorToast("Failed to submit interview");
      } finally {
        setSubmitting(false);
      }
    },
    [id, navigate]
  );

  // Primary API Data pipeline fetch loop
  useEffect(() => {
    if (isFetchingRef.current) return;
    isFetchingRef.current = true;

    const fetchQuestions = async () => {
      try {
        setLoading(true);
        if (!id) {
          setLoading(false);
          return;
        }

        const data = await getInterviewQuestions(id);
        if (!data || data.length === 0) {
          setQuestions([]);
          return;
        }

        setQuestions(data);

        // Extract fresh references
        const savedIndex = sessionStorage.getItem("currentQuestionIndex");
        let currentIndex = savedIndex ? parseInt(savedIndex, 10) : 0;
        
        const cachedAnswers = sessionStorage.getItem("interviewAnswers");
        const finalAnswers = cachedAnswers ? JSON.parse(cachedAnswers) : [];

        // Check query params if coming back specifically from a coding workspace page save
        const indexFromUrl = searchParams.get("index");
        if (indexFromUrl !== null) {
          currentIndex = parseInt(indexFromUrl, 10);
        }

        // FIX: Only trigger submission if we are completely out of bounds, 
        // OR if we are on the very last question, it's a coding question, and it has an answer saved.
        if (
          currentIndex >= data.length || 
          (currentIndex === data.length - 1 && data[currentIndex]?.type === "Coding" && finalAnswers[currentIndex])
        ) {
          await executeSubmission(finalAnswers, data);
        } else {
          setCurrentQuestionIndex(currentIndex);
        }
      } catch (error) {
        console.error("Data pipeline load exception:", error);
        showErrorToast("Failed to fetch evaluation layout");
      } finally {
        setLoading(false);
      }
    };

    fetchQuestions();
  }, [id, executeSubmission, searchParams]);

  const handleTimeUp = () => {
    if (hasSubmittedRef.current) return;
    showErrorToast("Time is up. Interview submitted automatically.");
    executeSubmission(answers, questions);
  };

  const handleAnswerChange = (value: string) => {
    const updatedAnswers = [...answers];
    updatedAnswers[currentQuestionIndex] = value;
    setAnswers(updatedAnswers);
  };

  const currentQuestion = questions[currentQuestionIndex];

  const handleNextQuestion = useCallback(() => {
    if (!currentQuestion) return;
    const activeAnswer = answers[currentQuestionIndex] || "";

    if (currentQuestion.type !== "Coding" && !activeAnswer.trim()) {
      showErrorToast("Please provide an answer before moving forward");
      return;
    }

    if (currentQuestion.type === "Coding") {
      // FIX: Leave index alone so when they return, it knows which question they finished.
      // If it's NOT the last question, we want them to go to the workspace and come back to this index, 
      // then press next manually or have the workspace handle the index increment step.
      navigate(`/coding/${currentQuestion._id}?interviewId=${id}&index=${currentQuestionIndex}`);
      return;
    }

    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
    } else {
      executeSubmission(answers, questions);
    }
  }, [currentQuestion, currentQuestionIndex, questions, answers, id, navigate, executeSubmission]);

  const handlePreviousQuestion = () => {
    if (currentQuestionIndex === 0) {
      navigate(-1);
      return;
    }
    setCurrentQuestionIndex((prev) => prev - 1);
  };

  // Keyboard shortcut tracking loop
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "Enter") {
        e.preventDefault();
        handleNextQuestion();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleNextQuestion]);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#040815] flex flex-col items-center justify-center text-slate-400 gap-3">
        <div className="w-10 h-10 border-2 border-violet-500 border-t-transparent rounded-full animate-spin" />
        <span className="text-sm font-medium tracking-wide animate-pulse">
          Setting up secure assessment link...
        </span>
      </div>
    );
  }

  if (!questions.length || !currentQuestion) {
    return (
      <div className="min-h-screen bg-[#040815] text-slate-400 flex items-center justify-center font-medium">
        No active evaluation sequences detected.
      </div>
    );
  }

  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <div className={styles.layoutWrapper}>
      <div className={styles.glowLeft} />
      <div className={styles.glowRight} />

      <div className={styles.container}>
        <div className="flex items-center justify-between gap-4 mb-3 sm:mb-6">
          <div>
            <h1 className="text-lg sm:text-2xl font-black text-white tracking-tight">
              Active Evaluation Matrix
            </h1>
            <p className="text-[11px] sm:text-sm text-slate-500 mt-0.5">
              Maintain system visibility. Do not refresh window.
            </p>
          </div>

          <button
            disabled={submitting}
            onClick={() => setShowQuitModal(true)}
            className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-bold text-rose-400 hover:text-rose-300 bg-rose-500/5 hover:bg-rose-500/10 border border-rose-500/10 hover:border-rose-500/20 rounded-xl transition-all duration-200 disabled:opacity-30"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>Quit</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 sm:gap-4 items-stretch">
          <div className="md:col-span-1 bg-white/[0.01] border border-white/[0.04] backdrop-blur-md rounded-2xl p-3 sm:p-4 flex flex-col justify-center">
            <div className="flex justify-between items-end text-[10px] sm:text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 sm:mb-2.5">
              <span>Progress Index</span>
              <span className="text-slate-300 font-mono text-xs sm:text-sm">
                {currentQuestionIndex + 1}/{questions.length}
              </span>
            </div>
            <div className="w-full h-1.5 sm:h-2 bg-slate-900 rounded-full overflow-hidden border border-white/[0.02]">
              <div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-violet-500 to-fuchsia-500 transition-all duration-500"
              />
            </div>
          </div>

          <div className="md:col-span-2">
            <InterviewTimer onTimeUp={handleTimeUp} />
          </div>
        </div>

        <div className={styles.workspaceCard}>
          <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/5 blur-2xl pointer-events-none" />

          <span className="inline-flex items-center text-[10px] sm:text-xs font-bold uppercase tracking-[0.15em] text-violet-400 mb-1.5 sm:mb-3">
            Prompt Objective
          </span>
          <h2 className="text-base sm:text-xl md:text-2xl font-bold leading-relaxed text-slate-100 line-clamp-4 sm:line-clamp-none">
            {currentQuestion.question}
          </h2>

          <div className="mt-4 sm:mt-8 border-t border-white/[0.04] pt-4 sm:pt-6">
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[10px] sm:text-xs font-bold uppercase tracking-wider text-slate-500">
                Your Response Terminal
              </label>
              <span className="text-[11px] text-slate-600 font-mono hidden sm:inline">
                UTF-8 Compiler Active
              </span>
            </div>

            <textarea
              disabled={submitting || currentQuestion.type === "Coding"}
              value={currentQuestion.type === "Coding" ? "Coding Solution under development on Workspace..." : currentAnswer}
              onChange={(e) => handleAnswerChange(e.target.value)}
              placeholder={currentQuestion.type === "Coding" ? "Click 'Open Coding Workspace' below to write code..." : "Structure your solution clearly..."}
              className={`${styles.textarea} disabled:opacity-40 disabled:cursor-not-allowed`}
            />

            <div className="flex justify-between items-center mt-2 sm:mt-3">
              <p className="text-[11px] sm:text-xs text-slate-600 font-medium">
                Shortcuts: <kbd className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-400">Ctrl</kbd> + <kbd className="bg-slate-900 border border-slate-800 px-1.5 py-0.5 rounded font-mono text-slate-400">Enter</kbd> to proceed
              </p>
              <span className="text-[11px] sm:text-xs font-mono text-slate-500">
                {currentAnswer.length} chars
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between mt-5 sm:mt-8 border-t border-white/[0.04] pt-4 sm:pt-6">
            <button onClick={handlePreviousQuestion} disabled={submitting} className={styles.btnSecondary}>
              <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span>Backtrack</span>
            </button>

            <button
              onClick={handleNextQuestion}
              disabled={submitting || (currentQuestion.type !== "Coding" && !currentAnswer.trim())}
              className={styles.btnPrimary}
            >
              {submitting ? (
                <>
                  <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  <span>Transmitting...</span>
                </>
              ) : currentQuestion.type === "Coding" ? (
                <>
                  <span>Open Coding Workspace</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              ) : currentQuestionIndex === questions.length - 1 ? (
                <>
                  <span>Commit Assignment</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 002-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                  </svg>
                </>
              ) : (
                <>
                  <span>Advance Stream</span>
                  <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {showQuitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-xl">
          <div className="bg-[#090f24] border border-white/[0.08] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative overflow-hidden">
            <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight">Abort Active Session?</h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-2 leading-relaxed">
              Quitting terminates processing sequences. Progress variables cache drops permanently.
            </p>
            <div className="flex gap-3 mt-5 sm:mt-6">
              <button onClick={() => setShowQuitModal(false)} className="flex-1 py-2.5 sm:py-3 bg-white/[0.02] hover:bg-white/[0.05] border border-white/10 rounded-xl font-bold text-slate-300 text-xs sm:text-sm transition">
                Resume
              </button>
              <button
                onClick={() => {
                  sessionStorage.clear();
                  navigate(-1);
                }}
                className="flex-1 py-2.5 sm:py-3 bg-rose-600 hover:bg-rose-500 text-white rounded-xl font-bold text-xs sm:text-sm transition shadow-lg"
              >
                Discard & Exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewSession;