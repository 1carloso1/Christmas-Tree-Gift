"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Section, fill } from "./ui";
import { quiz, ui } from "@/content/content";
import { bigBurst, smallBurst } from "@/lib/confetti";

export function Quiz() {
  const questions = quiz.questions;
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = questions[index];
  const answered = selected !== null;
  const isLast = index === questions.length - 1;

  const choose = (i: number) => {
    if (answered) return;
    setSelected(i);
    if (i === q.answer) {
      setScore((s) => s + 1);
      smallBurst();
    }
  };

  const next = () => {
    if (isLast) {
      setFinished(true);
      bigBurst();
    } else {
      setIndex((n) => n + 1);
      setSelected(null);
    }
  };

  const restart = () => {
    setIndex(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  // El resultado con el mayor minScore que el puntaje alcance
  const result = [...quiz.results].reverse().find((r) => score >= r.minScore) ?? quiz.results[0];

  return (
    <Section id="cuestionario" title={quiz.title} subtitle={quiz.subtitle}>
      <div className="mx-auto max-w-xl rounded-3xl border border-gold/25 bg-white/5 p-5 backdrop-blur-sm sm:p-8">
        <AnimatePresence mode="wait">
          {!finished ? (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.35 }}
            >
              <p className="text-xs tracking-widest text-gold/80 uppercase">
                {fill(ui.quizProgress, { n: index + 1, total: questions.length })}
              </p>
              <h3 className="font-display mt-2 text-2xl text-cream sm:text-3xl">{q.question}</h3>

              <div className="mt-6 grid gap-3">
                {q.options.map((opt, i) => {
                  const isRight = answered && i === q.answer;
                  const isWrong = answered && i === selected && i !== q.answer;
                  return (
                    <motion.button
                      key={opt}
                      type="button"
                      onClick={() => choose(i)}
                      disabled={answered}
                      whileTap={answered ? undefined : { scale: 0.98 }}
                      animate={isWrong ? { x: [0, -8, 8, -6, 6, 0] } : { x: 0 }}
                      className={`cursor-pointer rounded-2xl border px-5 py-4 text-left text-lg transition disabled:cursor-default ${
                        isRight
                          ? "border-emerald-400 bg-emerald-500/20 text-cream"
                          : isWrong
                            ? "border-berry bg-berry/20 text-cream"
                            : "border-white/15 bg-white/5 text-cream/90 hover:border-gold/60 hover:bg-white/10"
                      }`}
                    >
                      {opt}
                    </motion.button>
                  );
                })}
              </div>

              <div className="mt-6 min-h-[5.5rem]">
                {answered && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                  >
                    <p className="text-lg text-cream/90">
                      {selected === q.answer ? q.correctMsg : q.wrongMsg}
                    </p>
                    <button
                      type="button"
                      onClick={next}
                      className="cursor-pointer rounded-full bg-gold px-6 py-3 font-semibold text-night transition hover:brightness-110"
                    >
                      {isLast ? ui.quizFinish : ui.quizNext}
                    </button>
                  </motion.div>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="result"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <p className="text-sm tracking-widest text-gold/80 uppercase">
                {score} de {questions.length}
              </p>
              <h3 className="font-display mt-2 text-3xl text-gold text-glow sm:text-4xl">
                {result.title}
              </h3>
              <p className="mt-4 text-lg text-cream/85">{result.text}</p>

              <motion.div
                className="mt-8 rounded-2xl border border-gold/40 bg-gold/10 p-6"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.8 }}
              >
                <p className="font-display text-2xl text-gold">{quiz.finalTitle}</p>
                <p className="font-script mt-3 text-2xl leading-relaxed text-cream sm:text-3xl">
                  {quiz.finalMessage}
                </p>
              </motion.div>

              <button
                type="button"
                onClick={restart}
                className="mt-6 cursor-pointer px-4 py-3 text-sm text-cream/60 underline-offset-4 hover:text-gold hover:underline"
              >
                {ui.quizRestart}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  );
}
