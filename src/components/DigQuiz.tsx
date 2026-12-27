"use client";

import { useActionState, useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { submitDigQuiz, type DigQuizState } from "@/lib/drilldowns/quiz-actions";
import { digSaveMessage } from "@/lib/drilldowns/dig-quiz.mjs";
import type { PublicQuestion } from "@/lib/quiz/public.mjs";
import { unansweredQuestions } from "@/lib/ui/form-flow.mjs";
import { useQuizFocus } from "./useFormFlow";

interface Props {
  lessonId: string;
  /** Question text and options only; answers and explanations stay on the server until grading. */
  questions: PublicQuestion[];
}

/** Quiz on a Dig deeper lesson. Same flow as the lesson quiz, graded by submitDigQuiz. No Dig deeper choices here. */
export default function DigQuiz(props: Props) {
  const [attempt, setAttempt] = useState({ n: 0, retry: false });
  // Same reopen fix as Quiz.tsx: start a fresh attempt when the route is hidden by <Activity>.
  useEffect(() => () => setAttempt((a) => ({ n: a.n + 1, retry: false })), []);
  return (
    <DigQuizAttempt
      key={attempt.n}
      {...props}
      retry={attempt.retry}
      onRetry={() => setAttempt((a) => ({ n: a.n + 1, retry: true }))}
    />
  );
}

function DigQuizAttempt({ lessonId, questions, retry, onRetry }: Props & { retry: boolean; onRetry: () => void }) {
  const [state, dispatch, pending] = useActionState<DigQuizState, unknown>(submitDigQuiz, { status: "idle" });
  const [, startTransition] = useTransition();
  const [unanswered, setUnanswered] = useState<number[]>([]);
  const missing = unanswered.length > 0;
  const { scoreRef, formRef } = useQuizFocus(state.status, retry);
  const [invalidSubmit, setInvalidSubmit] = useState<{ first: number } | null>(null);
  const handledInvalid = useRef<typeof invalidSubmit>(null);

  // Focus after the inline errors render, so the error text is announced with the question.
  useEffect(() => {
    if (!invalidSubmit || handledInvalid.current === invalidSubmit) return;
    handledInvalid.current = invalidSubmit;
    formRef.current?.querySelector<HTMLInputElement>(`input[name="q${invalidSubmit.first}"]`)?.focus();
  }, [invalidSubmit, formRef]);
  const router = useRouter();
  const savedNow = state.status === "graded" && state.save === "saved";

  useEffect(() => {
    if (savedNow) router.refresh();
  }, [savedNow, router]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const gaps = unansweredQuestions(form, questions.length);
    setUnanswered(gaps);
    if (gaps.length > 0) {
      setInvalidSubmit({ first: gaps[0] });
      return;
    }
    const answers = questions.map((_, i) => Number(form.get(`q${i}`)));
    startTransition(() => dispatch({ lessonId, answers }));
  }

  if (state.status === "graded") {
    return (
      <div className="quiz-result">
        <p ref={scoreRef} tabIndex={-1} role="status" className={`score ${state.passed ? "pass" : "fail"}`}>
          <strong>
            {state.score}/{state.total}
          </strong>
          {state.passed ? "Passed." : "Not passed – you need 70% to pass this quiz."}
        </p>
        <p className={`save ${state.save === "failed" ? "error" : "muted"}`}>{digSaveMessage(state.save, state.passed)}</p>
        <ol>
          {state.questions.map((r, i) => (
            <li key={i}>
              <p className="q">
                {i + 1}. {questions[i]?.question}
              </p>
              <p className={r.correct ? "right" : "wrong"}>
                Your answer: {questions[i]?.options[r.chosenIndex]} {r.correct ? "(correct)" : "(incorrect)"}
              </p>
              {!r.correct && <p>Correct answer: {questions[i]?.options[r.correctIndex]}</p>}
              {r.explanation && (
                <p className="explain">
                  <span className="explain-label">Why: </span>
                  {r.explanation}
                </p>
              )}
            </li>
          ))}
        </ol>
        <div className="actions">
          <button type="button" className="btn submit" onClick={onRetry}>
            {state.passed ? "Retake quiz" : "Retry quiz"}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="quiz-form" aria-describedby="dig-quiz-help">
      <p id="dig-quiz-help" className="quiz-help">
        Answer all {questions.length} questions. You need 70% to pass. Dig deeper quizzes count toward your day streak, not
        toward mastery or achievements.
      </p>
      {questions.map((q, i) => (
        <fieldset
          key={i}
          aria-invalid={unanswered.includes(i) ? true : undefined}
          aria-describedby={unanswered.includes(i) ? `dig-quiz-q${i}-error` : undefined}
        >
          <legend tabIndex={i === 0 ? -1 : undefined}>
            <span className="qno">
              Question {i + 1} of {questions.length}
            </span>
            {q.question}
          </legend>
          {unanswered.includes(i) && (
            <p id={`dig-quiz-q${i}-error`} className="error quiz-question-error">
              Not answered
            </p>
          )}
          <div className="opts">
            {q.options.map((option, j) => (
              <label key={j}>
                <input
                  type="radio"
                  name={`q${i}`}
                  value={j}
                  required
                  aria-describedby={unanswered.includes(i) ? `dig-quiz-q${i}-error` : undefined}
                  onChange={() => setUnanswered((prev) => prev.filter((n) => n !== i))}
                /> {option}
              </label>
            ))}
          </div>
        </fieldset>
      ))}
      {(missing || state.status === "error") && (
        <p role="alert" className="error form-error">
          {missing ? "Answer every question before submitting." : state.status === "error" ? state.error : null}
        </p>
      )}
      <div className="actions">
        <button type="submit" className="btn submit" disabled={pending} aria-busy={pending || undefined}>
          Submit
        </button>
      </div>
    </form>
  );
}
