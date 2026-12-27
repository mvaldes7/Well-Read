"use client";

import { useEffect, useRef } from "react";
import { focusAndScroll, focusFirstInvalid } from "@/lib/ui/form-flow.mjs";

/** Focus the score after grading and the first question after an explicit retry. */
export function useQuizFocus(status: string, retry: boolean) {
  const scoreRef = useRef<HTMLParagraphElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const previous = useRef(status);

  useEffect(() => {
    if (previous.current === status) return;
    previous.current = status;
    if (status === "graded") focusAndScroll(scoreRef.current);
  }, [status]);

  const retryHandled = useRef(false);
  useEffect(() => {
    if (!retry || retryHandled.current) return;
    retryHandled.current = true;
    focusAndScroll(formRef.current?.querySelector("legend"));
  }, [retry]);

  return { scoreRef, formRef };
}

/** Focus the first invalid field whenever a form action returns new field errors. */
export function useFirstErrorFocus(state: { fieldErrors?: object }) {
  const formRef = useRef<HTMLFormElement>(null);
  const handled = useRef<typeof state | null>(null);
  useEffect(() => {
    if (handled.current === state) return;
    handled.current = state;
    if (state.fieldErrors && Object.values(state.fieldErrors).some(Boolean)) focusFirstInvalid(formRef.current);
  }, [state]);
  return formRef;
}
