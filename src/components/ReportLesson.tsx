"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { reportLesson, type ReportState } from "@/lib/drilldowns/report-actions";
import { isSubmitShortcut } from "@/lib/ui/form-flow.mjs";

/** Report button for a generated lesson. Inserts into lesson_reports (no select after the insert); RLS limits it to visible lessons. */
export default function ReportLesson({ lessonId }: { lessonId: string }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState<ReportState, FormData>(reportLesson, { status: "idle" });
  const textarea = useRef<HTMLTextAreaElement>(null);
  const done = useRef<HTMLParagraphElement>(null);
  const handled = useRef(state);
  const errorId = `report-${lessonId}-error`;

  useEffect(() => {
    if (handled.current === state) return;
    handled.current = state;
    if (state.status === "done") done.current?.focus();
    else if (state.status === "error") textarea.current?.focus();
  }, [state]);

  if (state.status === "done") return <p ref={done} tabIndex={-1} role="status" className="muted report-done">{state.message}</p>;
  if (!open) {
    return (
      <button type="button" className="btn-ghost report-open" onClick={() => setOpen(true)}>
        Report a problem
      </button>
    );
  }
  return (
    <form action={action} className="report-form">
      <input type="hidden" name="lessonId" value={lessonId} />
      <label>
        What&apos;s wrong with this lesson?
        <textarea
          ref={textarea}
          name="reason"
          required
          maxLength={500}
          rows={3}
          autoFocus
          aria-describedby={state.status === "error" ? errorId : undefined}
          onKeyDown={(e) => {
            if (!isSubmitShortcut({ key: e.key, metaKey: e.metaKey, ctrlKey: e.ctrlKey, altKey: e.altKey, shiftKey: e.shiftKey, isComposing: e.nativeEvent.isComposing })) return;
            e.preventDefault();
            if (!pending) e.currentTarget.form?.requestSubmit();
          }}
        />
      </label>
      {state.status === "error" && (
        <p id={errorId} role="alert" className="error">
          {state.message}
        </p>
      )}
      <button type="submit" className="btn submit" disabled={pending} aria-busy={pending || undefined}>
        Send report
      </button>
    </form>
  );
}
