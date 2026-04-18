"use client";
import { useState, useEffect } from "react";
import { quizData } from "../data/quizData";

export default function Home() {
  const [view, setView] = useState("home"); // home | quiz | result
  const [selectedWeek, setSelectedWeek] = useState(null);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [currentQ, setCurrentQ] = useState(0);
  const [animating, setAnimating] = useState(false);

  const weekData = selectedWeek !== null ? quizData[selectedWeek] : null;

  function startQuiz(weekIndex) {
    setSelectedWeek(weekIndex);
    setAnswers({});
    setSubmitted(false);
    setScore(0);
    setCurrentQ(0);
    setView("quiz");
  }

  function handleSelect(questionId, optionIndex, type) {
    if (submitted) return;
    setAnswers((prev) => {
      if (type === "multi") {
        const current = prev[questionId] || [];
        if (current.includes(optionIndex)) {
          return { ...prev, [questionId]: current.filter((i) => i !== optionIndex) };
        } else {
          return { ...prev, [questionId]: [...current, optionIndex] };
        }
      } else {
        return { ...prev, [questionId]: [optionIndex] };
      }
    });
  }

  function handleSubmit() {
    let total = 0;
    weekData.questions.forEach((q) => {
      const userAns = answers[q.id] || [];
      const correct = q.correct;
      const isCorrect =
        userAns.length === correct.length &&
        correct.every((c) => userAns.includes(c));
      if (isCorrect) total++;
    });
    setScore(total);
    setSubmitted(true);
    setView("result");
  }

  function isSelected(qId, optIdx) {
    return (answers[qId] || []).includes(optIdx);
  }

  function getOptionState(q, optIdx) {
    if (!submitted) return isSelected(q.id, optIdx) ? "selected" : "default";
    const isCorrectOpt = q.correct.includes(optIdx);
    const isUserPick = isSelected(q.id, optIdx);
    if (isCorrectOpt && isUserPick) return "correct";
    if (isUserPick && !isCorrectOpt) return "wrong";
    if (isCorrectOpt && !isUserPick) return "missed";
    return "default";
  }

  const optionLetters = ["A", "B", "C", "D", "E"];

  const totalAnswered = Object.keys(answers).length;
  const totalQ = weekData?.questions.length || 0;
  const pct = totalQ > 0 ? Math.round((totalAnswered / totalQ) * 100) : 0;
  const scorePct = weekData ? Math.round((score / weekData.questions.length) * 100) : 0;

  return (
    <main className="min-h-screen bg-[#0a0a0f] text-white font-body">
      {/* HOME */}
      {view === "home" && (
        <div className="relative overflow-hidden min-h-screen">
          {/* bg grid */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,#1a1040_0%,transparent_60%),radial-gradient(ellipse_at_80%_80%,#0d2040_0%,transparent_60%)]" />
          <div className="absolute inset-0" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />

          <div className="relative z-10 max-w-5xl mx-auto px-6 py-16">
            {/* Header */}
            <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-5 py-2 text-sm text-indigo-300 mb-8 backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse inline-block" />
                NPTEL · IIT Roorkee
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-black tracking-tight leading-none mb-4">
                Innovation in<br />
                <span className="bg-gradient-to-r from-indigo-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent">Marketing</span>
              </h1>
              <p className="text-white/50 text-lg mt-6 max-w-xl mx-auto leading-relaxed">
                Weekly assignment quiz — test your knowledge week by week. Get instant feedback and track your score.
              </p>
            </div>

            {/* Week Grid */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {quizData.map((week, i) => (
                <button
                  key={i}
                  onClick={() => startQuiz(i)}
                  className="group relative bg-white/[0.03] border border-white/10 rounded-2xl p-6 text-left hover:bg-white/[0.08] hover:border-indigo-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-indigo-500/10"
                >
                  <div className="text-xs font-mono text-indigo-400 mb-2 tracking-widest">WEEK {week.week}</div>
                  <div className="text-sm font-semibold text-white/80 leading-snug group-hover:text-white transition-colors">
                    {week.title.replace(`Week ${week.week} – `, "")}
                  </div>
                  <div className="mt-4 text-xs text-white/30">
                    {week.questions.length} questions
                  </div>
                  <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-4 h-4 text-indigo-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </button>
              ))}
            </div>

            <p className="text-center text-white/20 text-sm mt-12">
              Prof. Vinay Sharma · Innovation in Marketing and Marketing of Innovation
            </p>
          </div>
        </div>
      )}

      {/* QUIZ */}
      {view === "quiz" && weekData && (
        <div className="relative min-h-screen">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,#1a1040_0%,transparent_50%)]" />

          <div className="relative z-10 max-w-3xl mx-auto px-4 py-10">
            {/* Top bar */}
            <div className="flex items-center justify-between mb-8">
              <button
                onClick={() => setView("home")}
                className="flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                All Weeks
              </button>
              <div className="text-xs font-mono text-indigo-400 tracking-widest">WEEK {weekData.week}</div>
              <div className="text-sm text-white/40">{totalAnswered}/{totalQ} answered</div>
            </div>

            {/* Progress bar */}
            <div className="h-1 bg-white/10 rounded-full mb-10 overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-violet-500 rounded-full transition-all duration-500"
                style={{ width: `${pct}%` }}
              />
            </div>

            <h2 className="text-xl font-display font-bold text-white/90 mb-8">{weekData.title}</h2>

            {/* Questions */}
            <div className="space-y-8">
              {weekData.questions.map((q, qi) => (
                <div key={q.id} className="bg-white/[0.03] border border-white/10 rounded-2xl p-6">
                  <div className="flex gap-3 mb-5">
                    <span className="flex-shrink-0 w-7 h-7 rounded-lg bg-indigo-500/20 text-indigo-300 text-xs font-bold flex items-center justify-center">
                      {qi + 1}
                    </span>
                    <p className="text-white/90 text-sm leading-relaxed">{q.question}</p>
                  </div>
                  {q.type === "multi" && (
                    <p className="text-xs text-amber-400/70 mb-3 ml-10">Select all that apply</p>
                  )}
                  <div className="space-y-2 ml-10">
                    {q.options.map((opt, oi) => {
                      const state = getOptionState(q, oi);
                      const sel = isSelected(q.id, oi);
                      return (
                        <button
                          key={oi}
                          onClick={() => handleSelect(q.id, oi, q.type)}
                          disabled={submitted}
                          className={`w-full text-left flex items-start gap-3 rounded-xl px-4 py-3 text-sm transition-all duration-200 border
                            ${state === "correct" ? "bg-emerald-500/15 border-emerald-500/50 text-emerald-300" :
                              state === "wrong" ? "bg-red-500/15 border-red-500/50 text-red-300" :
                              state === "missed" ? "bg-amber-500/10 border-amber-500/40 text-amber-300" :
                              sel ? "bg-indigo-500/20 border-indigo-400/60 text-indigo-200" :
                              "bg-white/[0.02] border-white/[0.08] text-white/70 hover:bg-white/[0.06] hover:border-white/20 hover:text-white/90"
                            }
                          `}
                        >
                          <span className={`flex-shrink-0 w-6 h-6 rounded-md text-xs font-bold flex items-center justify-center
                            ${state === "correct" ? "bg-emerald-500/30 text-emerald-300" :
                              state === "wrong" ? "bg-red-500/30 text-red-300" :
                              state === "missed" ? "bg-amber-500/20 text-amber-400" :
                              sel ? "bg-indigo-500/40 text-indigo-200" : "bg-white/10 text-white/40"
                            }
                          `}>
                            {optionLetters[oi]}
                          </span>
                          <span className="leading-relaxed">{opt}</span>
                          {state === "correct" && <span className="ml-auto text-emerald-400 flex-shrink-0">✓</span>}
                          {state === "wrong" && <span className="ml-auto text-red-400 flex-shrink-0">✗</span>}
                          {state === "missed" && <span className="ml-auto text-amber-400 flex-shrink-0 text-xs">correct</span>}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Submit */}
            {!submitted && (
              <div className="mt-10 flex justify-center">
                <button
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold px-10 py-4 rounded-2xl transition-all duration-200 hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/30 text-base"
                >
                  Submit & Check Answers
                </button>
              </div>
            )}

            {/* After submit nav */}
            {submitted && (
              <div className="mt-10 flex justify-center gap-4">
                <button
                  onClick={() => setView("result")}
                  className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold px-8 py-3 rounded-xl transition-all text-sm"
                >
                  View Results
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* RESULT */}
      {view === "result" && weekData && (
        <div className="relative min-h-screen flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,#1a1040_0%,transparent_60%)]" />

          <div className="relative z-10 max-w-xl mx-auto px-6 py-16 text-center w-full">
            {/* Score ring */}
            <div className="relative w-44 h-44 mx-auto mb-8">
              <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
                <circle
                  cx="50" cy="50" r="42" fill="none"
                  stroke={scorePct >= 70 ? "#34d399" : scorePct >= 40 ? "#f59e0b" : "#f87171"}
                  strokeWidth="8"
                  strokeLinecap="round"
                  strokeDasharray={`${2 * Math.PI * 42}`}
                  strokeDashoffset={`${2 * Math.PI * 42 * (1 - scorePct / 100)}`}
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-display font-black">{score}</span>
                <span className="text-white/40 text-sm">/ {weekData.questions.length}</span>
              </div>
            </div>

            <h2 className="text-3xl font-display font-black mb-2">
              {scorePct >= 80 ? "Excellent! 🎉" : scorePct >= 60 ? "Good Work! 👍" : scorePct >= 40 ? "Keep Going 💪" : "Keep Studying 📚"}
            </h2>
            <p className="text-white/50 mb-2">{weekData.title}</p>
            <p className="text-5xl font-black font-display mb-2">
              <span style={{ color: scorePct >= 70 ? "#34d399" : scorePct >= 40 ? "#f59e0b" : "#f87171" }}>
                {scorePct}%
              </span>
            </p>
            <p className="text-white/30 text-sm mb-10">You scored {score} out of {weekData.questions.length} marks</p>

            {/* Per-question summary */}
            <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 mb-8 text-left">
              <h3 className="text-sm font-semibold text-white/60 mb-4 tracking-wider uppercase">Question Breakdown</h3>
              <div className="space-y-2">
                {weekData.questions.map((q, qi) => {
                  const userAns = answers[q.id] || [];
                  const isCorrect = userAns.length === q.correct.length && q.correct.every((c) => userAns.includes(c));
                  return (
                    <div key={q.id} className="flex items-center gap-3 py-2 border-b border-white/5 last:border-0">
                      <span className="w-6 h-6 rounded-md flex items-center justify-center text-xs font-bold flex-shrink-0"
                        style={{ background: isCorrect ? "rgba(52,211,153,0.15)" : "rgba(248,113,113,0.15)", color: isCorrect ? "#34d399" : "#f87171" }}>
                        {isCorrect ? "✓" : "✗"}
                      </span>
                      <span className="text-sm text-white/60 flex-1 truncate">Q{qi + 1}: {q.question.substring(0, 60)}...</span>
                      <span className={`text-xs font-bold ${isCorrect ? "text-emerald-400" : "text-red-400"}`}>
                        {isCorrect ? "+1" : "0"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-3 justify-center flex-wrap">
              <button
                onClick={() => { setView("quiz"); setSubmitted(false); setAnswers({}); setScore(0); }}
                className="bg-white/10 hover:bg-white/15 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm border border-white/10"
              >
                Retry Quiz
              </button>
              <button
                onClick={() => setView("quiz")}
                className="bg-indigo-600/80 hover:bg-indigo-500 text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm"
              >
                Review Answers
              </button>
              <button
                onClick={() => setView("home")}
                className="bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white font-bold px-6 py-3 rounded-xl transition-all text-sm"
              >
                All Weeks
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
