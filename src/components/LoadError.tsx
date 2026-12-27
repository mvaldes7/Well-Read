import Link from "next/link";
import type { ReactNode } from "react";

// UI PR 2 (M4): every load error offers a way forward. A plain link reloads the page from the server.
export default function LoadError({
  children,
  href,
  signIn = false,
  className = "empty-shelf error",
}: {
  children: ReactNode;
  href: string;
  signIn?: boolean;
  className?: string;
}) {
  return (
    <div className={`${className} load-error`}>
      <p role="alert">{children}</p>
      {signIn ? (
        <Link className="recovery-link" href={`/login?next=${encodeURIComponent(href)}`}>Sign in</Link>
      ) : (
        <a className="recovery-link" href={href}>Try again</a>
      )}
    </div>
  );
}
