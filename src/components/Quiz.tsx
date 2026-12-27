"use client";

import { useActionState, useEffect, useRef, useState, useTransition, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { submitQuiz, type QuizState } from "@/lib/quiz/actions";
import { saveMessage } from "@/lib/progress/logic.mjs";
import type { PublicQuestion } from "@/lib/quiz/public.mjs";
import { unansweredQuestions } from "@/lib/ui/form-flow.mjs";
import { useQuizFocus } from "./useFormFlow";
import DigDeeper, { type DigDeeperOption } from "./DigDeeper";
import NavIcon from "./NavIcon";

export type { PublicQuestion };

interface Props {
  lessonId: string;
  questions: PublicQuestion[];
  /** Stored Dig deeper choices; passed only when the WELL_READ_DRILLDOWNS flag is on. */
  digDeeper?: DigDeeperOption[];
  /** True when the user already has a recorded attempt for this lesson: show Dig deeper on the quiz form too (revisit). */
  unlocked?: boolean;
}

export default function Quiz(props: Props) {
  const [attempt, setAttempt] = useState({ n: 0, retry: false });
  // With cacheComponents, Next keeps visited routes mounted inside React <Activity> and only
  // hides them on navigation, so a graded result would survive and reappear when the lesson is
  // reopened (TSK-010 reopen bug). Activity runs effect cleanups when it hides a route, so start
  // a fresh attempt then; the next visit always opens the quiz form (status comes from the server).
  useEffect(() => () => setAttempt((a) => ({ n: a.n + 1, retry: false })), []);
  return (
    <QuizAttempt
      key={attempt.n}
      {...props}
      retry={attempt.retry}
      onRetry={() => setAttempt((a) => ({ n: a.n + 1, retry: true }))}
    />
  );
}

function QuizAttempt({ lessonId, questions, digDeeper, unlocked, retry, onRetry }: Props & { retry: boolean; onRetry: () => void }) {
  const [state, dispatch, pending] = useActionState<QuizState, unknown>(submitQuiz, { status: "idle" });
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

  // After a saved attempt, re-render server components so the completion status updates.
  useEffect(() => {
    if (savedNow) router.refresh();
  }, [savedNow, router]);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const answers = questions.map((_, i) => Number(form.get(`q${i}`)));
    const gaps = unansweredQuestions(form, questions.length);
    setUnanswered(gaps);
    if (gaps.length > 0) {
      setInvalidSubmit({ first: gaps[0] });
      return;
    }
    startTransition(() => dispatch({ lessonId, answers }));
  }

  if (state.status === "graded") {
    return (
      <div className="quiz-result">
        <p ref={scoreRef} tabIndex={-1} role="status" className={`score ${state.passed ? "pass" : "fail"}`}>
          <strong>
            {state.score}/{state.total}
          </strong>
          {state.passed ? "Passed – lesson complete." : "Not passed – you need 70% to complete this lesson."}
        </p>
        <p className={`save ${state.save === "failed" ? "error" : "muted"}`}>{saveMessage(state.save, state.passed)}</p>
        <ol>
          {state.questions.map((r, i) => (
            <li key={i}>
              <p className="q">
                {i + 1}. {questions[i]?.question}
              </p>
              <p className={r.correct ? "right" : "wrong"}>
                Your answer: {questions[i]?.options[r.chosenIndex]}{" "}
                <NavIcon name={r.correct ? "check" : "close"} className="quiz-answer-icon" />
                <span className="visually-hidden">{r.correct ? "(correct)" : "(incorrect)"}</span>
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
        {/* Always offer another attempt; a pass is never downgraded by a retake. */}
        <div className="actions">
          <button type="button" className="btn submit" onClick={onRetry}>
            {state.passed ? "Retake quiz" : "Retry quiz"}
          </button>
        </div>
        {/* Dig deeper after any graded attempt, pass or fail. */}
        {digDeeper && digDeeper.length > 0 && <DigDeeper lessonId={lessonId} choices={digDeeper} />}
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="quiz-form" aria-describedby="quiz-help">
      <p id="quiz-help" className="quiz-help">
        Answer all {questions.length} questions. You need 70% to complete the lesson.
      </p>
      {questions.map((q, i) => (
        <fieldset
          key={i}
          aria-invalid={unanswered.includes(i) ? true : undefined}
          aria-describedby={unanswered.includes(i) ? `quiz-q${i}-error` : undefined}
        >
          <legend tabIndex={i === 0 ? -1 : undefined}>
            <span className="qno">
              Question {i + 1} of {questions.length}
            </span>
            {q.question}
          </legend>
          {unanswered.includes(i) && (
            <p id={`quiz-q${i}-error`} className="error quiz-question-error">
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
                  aria-describedby={unanswered.includes(i) ? `quiz-q${i}-error` : undefined}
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
      {/* Revisit: already attempted, so Dig deeper stays unlocked without retaking the quiz. */}
      {unlocked && digDeeper && digDeeper.length > 0 && <DigDeeper lessonId={lessonId} choices={digDeeper} />}
    </form>
  );
}
