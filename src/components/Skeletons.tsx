import type { ReactNode } from "react";
import { disciplines } from "@/content";
import { evaluateAchievements, earnedLabel } from "@/achievements/definitions.mjs";
import { dashboardData } from "@/lib/progress/dashboard.mjs";
import { MASTERY_TIERS, masteryFor, masteryLine, nextTierText } from "@/lib/progress/mastery.mjs";
import { STATUSES } from "@/lib/reading-list/logic.mjs";

// UI PR 2 (M3): static placeholders that reuse the real layout classes. Only the loading message is announced.
export function Loading({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="loading-region">
      <span role="status" className="visually-hidden">{label}</span>
      <div className="skeleton" aria-hidden="true" inert>
        {children}
      </div>
    </div>
  );
}

export function DashboardSkeleton() {
  const data = dashboardData([], disciplines);
  return (
    <Loading label="Loading your dashboard…">
      <ul className="stats">
        {["Lessons passed", "Badges earned", "Disciplines started", "Day streak", "Best streak"].map((label) => (
          <li key={label} className="stat">
            <span className="stat-value">0</span>
            <span className="stat-label">{label}</span>
          </li>
        ))}
      </ul>
      <div className="board">
        <p className="section-title">Your disciplines</p>
        <ul className="subjects">
          {data.perDiscipline.map((d) => (
            <li key={d.slug} className="subject">
              <h3><span className="mastery-dot" />{d.title}</h3>
              <p className="subject-meta">
                <span className="subject-tier">Not started</span>
                <span>0 of {d.total} {d.total === 1 ? "lesson" : "lessons"}</span>
              </p>
              <div className="subject-bar" />
              <p className="subject-next">{nextTierText(d.mastery)}</p>
              <p className="subject-cta"><span className="skeleton-cta">Start: {d.next.lessonTitle}</span></p>
            </li>
          ))}
        </ul>
      </div>
    </Loading>
  );
}

function MasterySkeleton() {
  const info = masteryFor(0);
  return (
    <div className="board">
      <p className="section-title">Mastery</p>
      <ul className="mastery">
        {disciplines.map((d) => (
          <li key={d.slug} className="mastery-card">
            <h3><span className="mastery-dot" />{d.title}</h3>
            <ol className="tier-track">
              {MASTERY_TIERS.map((t) => (
                <li key={t.name} className="tier">
                  <span className="tier-pip" />
                  <span className="tier-name">{t.name}</span>
                </li>
              ))}
            </ol>
            <p className="mastery-line">{masteryLine(info)}</p>
            <p className="medal-status">Locked</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProgressSkeleton() {
  return (
    <Loading label="Loading your progress…">
      <div className="charts">
        {[
          { title: "Lessons by discipline", labels: disciplines.map((d) => d.title) },
          { title: "Last 7 days", labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Today"] },
        ].map((chart) => (
          <div key={chart.title} className="chart-card">
            <h2 className="chart-title">{chart.title}</h2>
            <div className="chart">
              {chart.labels.map((label, i) => (
                <div key={i} className="chart-col">
                  <span className="chart-num">0</span>
                  <span className="chart-track" />
                  <span className="chart-label">{label}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <MasterySkeleton />
    </Loading>
  );
}

export function AchievementsSkeleton() {
  const all = evaluateAchievements([], disciplines);
  return (
    <Loading label="Loading your achievements…">
      <p className="board-count">0 of {all.length} earned</p>
      <MasterySkeleton />
      {(["milestones", "completionist"] as const).map((group) => {
        const items = all.filter((a) => a.group === group);
        if (items.length === 0) return null;
        return (
          <div key={group} className="board">
            <p className="section-title">{group === "milestones" ? "Milestones" : "Completionist"}</p>
            <ul className="medals">
              {items.map((a) => (
                <li key={a.id} className="medal">
                  <span className="medallion" />
                  <div className="medal-body">
                    <h3>{a.title}</h3>
                    <p className="req">{a.requirement}</p>
                    <p className="medal-status">
                      {earnedLabel(a)}
                      {a.progress && <span className="medal-progress"> · {a.progress}</span>}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </Loading>
  );
}

export function BookshelfSkeleton() {
  const d = disciplines[0];
  return (
    <Loading label="Loading your bookshelf…">
      <div className="room">
        <div className="walltext">
          <p className="eyebrow">Gallery I</p>
          <h2>{d?.title ?? "Discipline"}</h2>
          <p>{d?.description ?? "Discipline description"}</p>
          <p className="count">1 volume</p>
        </div>
        <div className="case">
          <div className="case-inner">
            <ul className="books">
              {[0, 1, 2].map((i) => <li key={i}><span className="skeleton-spine" /></li>)}
            </ul>
          </div>
          <div className="ledge" />
        </div>
      </div>
    </Loading>
  );
}

export function ReadingListSkeleton() {
  return (
    <Loading label="Loading your reading list…">
      <div className="rl">
        <div className="rl-form">
          <div className="rl-fields">
            <div className="rl-field rl-title"><span className="skeleton-label">Title</span><span className="skeleton-input" /></div>
            <div className="rl-field rl-kind"><span className="skeleton-label">Type</span><span className="skeleton-input" /></div>
            <div className="rl-field rl-url"><span className="skeleton-label">Link (optional)</span><span className="skeleton-input" /></div>
            <span className="btn rl-add">Add</span>
          </div>
          <p className="rl-status" />
        </div>
        {STATUSES.map((s, i) => (
          <div key={s.value} className="rl-section">
            <h2>{s.label} <span className="rl-count">(0)</span></h2>
            {i === 0 ? (
              <ul className="rl-items">
                {[0, 1].map((n) => (
                  <li key={n} className="rl-item">
                    <div className="rl-item-main">
                      <span className="rl-kind-tag">Book</span>
                      <span className="rl-item-title">Reading list item</span>
                    </div>
                    <div className="rl-item-actions">
                      <span className="rl-btn">Start reading</span>
                      <span className="rl-btn">Delete</span>
                    </div>
                  </li>
                ))}
              </ul>
            ) : <p className="rl-empty">Nothing here yet.</p>}
          </div>
        ))}
      </div>
    </Loading>
  );
}

function FieldSkeleton({ label }: { label: string }) {
  return (
    <div className="field">
      <span className="skeleton-auth-label">{label}</span>
      <span className="skeleton-input" />
    </div>
  );
}

export function AuthSkeleton({ mode }: { mode: "signin" | "signup" | "reset" }) {
  const labels = mode === "signin"
    ? ["Email", "Password"]
    : mode === "signup"
      ? ["First name", "Last name", "Email", "Password"]
      : ["New password", "Confirm new password"];
  return (
    <Loading label="Loading…">
      <div className="auth-form">
        {labels.map((label) => <FieldSkeleton key={label} label={label} />)}
        {mode === "reset" && <p className="hint">At least 8 characters.</p>}
        <span className="btn">Submit</span>
      </div>
    </Loading>
  );
}

export function AccountSkeleton() {
  return (
    <Loading label="Loading your account…">
      <p className="account-email">Signed in as reader</p>
      <div className="account-section">
        <h2>Daily lesson reminder</h2>
        <p>At most one reminder per day, only if you haven&apos;t passed a lesson quiz that day. Days use Pacific time (America/Los_Angeles). Turning on uses this device; turning off stops reminders for your whole account.</p>
        <div className="reminder-switch" />
      </div>
      <div className="auth-form">
        <FieldSkeleton label="First name" />
        <FieldSkeleton label="Last name" />
        <span className="btn">Save</span>
        <p className="save" />
      </div>
      <div className="account-section">
        <h2>Change password</h2>
        <div className="auth-form">
          <FieldSkeleton label="Current password" />
          <FieldSkeleton label="New password" />
          <FieldSkeleton label="Confirm new password" />
          <p className="hint">At least 8 characters.</p>
          <span className="btn">Change password</span>
          <p className="save" />
        </div>
      </div>
    </Loading>
  );
}

export function DigQuizSkeleton() {
  return (
    <Loading label="Loading quiz…">
      <p className="eyebrow center">3 questions · pass at 70%</p>
      <div className="quiz-form">
        <p className="quiz-help">
          Answer all 3 questions. You need 70% to pass. Dig deeper quizzes count toward your day streak, not
          toward mastery or achievements.
        </p>
        {[0, 1, 2].map((i) => (
          <fieldset key={i} disabled>
            <legend>
              <span className="qno">Question {i + 1} of 3</span>
              Loading question
            </legend>
            <div className="opts">
              {[0, 1, 2, 3].map((j) => <span key={j} className="skeleton-option" />)}
            </div>
          </fieldset>
        ))}
        <div className="actions"><span className="btn submit">Submit</span></div>
      </div>
    </Loading>
  );
}

export function DigLessonSkeleton() {
  return (
    <Loading label="Loading lesson…">
      <p className="eyebrow ai-label"><span className="badge">AI-generated</span></p>
      <h1>Loading lesson</h1>
      {[0, 1, 2].map((i) => (
        <div key={i} className="entry">
          <div className="num">{i + 1}</div>
          <div>
            <h2>Section heading</h2>
            <p>This section is loading. The lesson text will appear here once the lesson has loaded, with the same spacing as the finished page.</p>
            <p>Another paragraph of the lesson will appear here, followed by the key facts and the quiz for this lesson.</p>
          </div>
        </div>
      ))}
    </Loading>
  );
}

export function ReviewSkeleton() {
  return (
    <Loading label="Loading review queue…">
      <p className="eyebrow">Owner only</p>
      <h1>Review AI lessons</h1>
      <div className="review-filters">
        {["All", "Pending", "Flagged", "Reported"].map((f) => <span key={f} className="skeleton-cta">{f} (0)</span>)}
      </div>
      {[0, 1].map((i) => (
        <div key={i} className="review-item">
          <div className="review-meta">Pending</div>
          <h2>Lesson to review</h2>
          <p className="review-from">from the original lesson</p>
          <p className="review-gen-title">Generated lesson</p>
          <div className="review-actions"><span className="btn">Publish</span></div>
        </div>
      ))}
    </Loading>
  );
}
