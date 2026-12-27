"use client";

import Link from "next/link";
import { useActionState } from "react";
import { useFirstErrorFocus } from "./useFormFlow";
import { useSearchParams } from "next/navigation";
import type { AuthFormState } from "@/lib/auth/actions";
import NameFields from "@/components/NameFields";
import { loginErrorMessage } from "@/lib/auth/logic.mjs";

interface Props {
  mode: "signin" | "signup";
  action: (prev: AuthFormState, formData: FormData) => Promise<AuthFormState>;
}

export default function AuthForm({ mode, action }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  const formRef = useFirstErrorFocus(state);
  const params = useSearchParams();
  const next = params.get("next") ?? "";
  const isSignIn = mode === "signin";
  const linkError = isSignIn ? loginErrorMessage(params.get("error")) : null;

  if (state.message) {
    return (
      <p role="status" className="notice">
        {state.message} <Link href="/login">Go to sign in</Link>
      </p>
    );
  }

  return (
    <form ref={formRef} action={formAction} className="auth-form">
      {(state.error ?? linkError) && (
        <p role="alert" className="error">
          {state.error ?? linkError}
        </p>
      )}
      {isSignIn && <input type="hidden" name="next" value={next} />}
      {!isSignIn && (
        <NameFields
          firstName={state.firstName}
          lastName={state.lastName}
          errors={state.fieldErrors}
        />
      )}
      <label htmlFor="email">Email</label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        spellCheck={false}
        autoCapitalize="none"
        required
        defaultValue={state.email ?? ""}
      />
      <label htmlFor="password">Password</label>
      <input
        id="password"
        name="password"
        type="password"
        autoComplete={isSignIn ? "current-password" : "new-password"}
        required
      />
      <button type="submit" className="btn" disabled={pending} aria-busy={pending || undefined}>
        {isSignIn ? "Sign in" : "Create account"}
      </button>
    </form>
  );
}
