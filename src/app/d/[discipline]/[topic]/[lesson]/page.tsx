import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import Breadcrumbs from "@/components/Breadcrumbs";
import NavIcon from "@/components/NavIcon";
import { LessonStatus, QuizWithProgress } from "@/components/Progress";
import Quiz from "@/components/Quiz";
import { disciplines, getDiscipline, getLesson, getTopic } from "@/content";
import { lessonOffersDigDeeper } from "@/lib/drilldowns/sources.mjs";
import { toPublicQuestions } from "@/lib/quiz/public.mjs";
import { drilldownsEnabled } from "@/lib/drilldowns/config.mjs";
import { paragraphs } from "@/lib/ui/paragraphs.mjs";
import { toRoman } from "@/lib/ui/roman.mjs";

export function generateStaticParams() {
  return disciplines.flatMap((d) =>
    d.topics.flatMap((t) =>
      t.lessons.map((l) => ({ discipline: d.slug, topic: t.slug, lesson: l.slug })),
    ),
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/d/[discipline]/[topic]/[lesson]">): Promise<Metadata> {
  const { discipline, topic, lesson } = await params;
  return { title: getLesson(discipline, topic, lesson)?.title ?? "Not found" };
}

export default async function LessonPage({
  params,
}: PageProps<"/d/[discipline]/[topic]/[lesson]">) {
  const { discipline: dSlug, topic: tSlug, lesson: lSlug } = await params;
  const discipline = getDiscipline(dSlug);
  const topic = getTopic(dSlug, tSlug);
  const lesson = getLesson(dSlug, tSlug, lSlug);
  if (!discipline || !topic || !lesson) notFound();

  const topicHref = `/d/${discipline.slug}/${topic.slug}`;
  const lessonNo = topic.lessons.findIndex((l) => l.id === lesson.id) + 1;
  const quizProps = {
    lessonId: lesson.id,
    questions: toPublicQuestions(lesson.quiz),
    digDeeper: drilldownsEnabled(process.env) && lessonOffersDigDeeper(lesson) ? lesson.digDeeper?.map((c) => ({ id: c.id, label: c.label })) : undefined,
  };
  return (
    <article className="lesson narrow">
      <Breadcrumbs
        items={[
          { label: discipline.title, href: `/d/${discipline.slug}` },
          { label: topic.title, href: topicHref },
          { label: `Lesson ${toRoman(lessonNo)}` },
        ]}
        motif={discipline.color}
      />
      <h1>{lesson.title}</h1>
      <div className="ornament" aria-hidden="true">◆</div>
      {lesson.sections.map((s, i) => (
        <section key={s.heading} className="entry" aria-labelledby={`sec-${i}`}>
          <div className="num" aria-hidden="true">
            {toRoman(i + 1)}
          </div>
          <div>
            <h2 id={`sec-${i}`}>{s.heading}</h2>
            {paragraphs(s.body).map((p, j) => (
              <p key={j}>{p}</p>
            ))}
          </div>
        </section>
      ))}
      <aside className="placard" aria-labelledby="key-facts">
        <div className="in">
          <h2 id="key-facts">
            <small>Placard</small>Key facts
          </h2>
          <ol>
            {lesson.keyFacts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>
        </div>
      </aside>
      <section aria-labelledby="quiz-heading" className="quiz-frame">
        <p className="eyebrow center">
          {lesson.quiz.length} questions · pass at 70%
        </p>
        <h2 id="quiz-heading">Quiz</h2>
        <Suspense fallback={<p className="status skeleton skeleton-status" aria-hidden="true">&nbsp;</p>}>
          <LessonStatus lessonId={lesson.id} href={`/d/${discipline.slug}/${topic.slug}/${lesson.slug}`} />
        </Suspense>
        {/* Only question text and options reach the client; answers and explanations stay server-side. */}
        {/* Dig deeper is shown on revisit too once this user has any recorded attempt (read inside Suspense). */}
        <Suspense fallback={<Quiz {...quizProps} />}>
          <QuizWithProgress {...quizProps} />
        </Suspense>
      </section>
      {lesson.sources && lesson.sources.length > 0 && (
        <section className="sources" aria-labelledby="sources-heading">
          <h2 id="sources-heading">
            <small>Further reading</small>Sources
          </h2>
          <p className="sources-hint" aria-hidden="true">
            Links open in a new tab.
          </p>
          <ol>
            {lesson.sources.map((s) => (
              <li key={s.url}>
                <span className="cite">
                  <span className="pub">{s.publisher}</span>,{" "}
                  <a href={s.url} target="_blank" rel="noopener noreferrer">
                    {s.title}
                    <span aria-hidden="true" className="ext">
                      {" "}
                      <NavIcon name="external" />
                    </span>
                    <span className="visually-hidden"> (opens in a new tab)</span>
                  </a>
                </span>
                {s.note && <span className="note">{s.note}</span>}
              </li>
            ))}
          </ol>
        </section>
      )}
      <p className="back-link">
        <Link href={topicHref}>← Back to {topic.title}</Link>
      </p>
    </article>
  );
}
