import { GuideQuestion, ORIGIN_LABELS } from "@/lib/parent-guide";

/** The questions of one story, each opening to an answer a parent can say out loud. */
export default function ParentGuide({ questions }: { questions: GuideQuestion[] }) {
  return (
    <>
      <div className="divide-y divide-gray-700/50 border-y border-gray-700/50">
        {questions.map((q) => (
          <details key={q.question} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-4 font-semibold text-gray-100 hover:text-gold transition-colors [&::-webkit-details-marker]:hidden">
              {q.question}
              <span aria-hidden="true" className="text-gold text-xl leading-6 transition-transform group-open:rotate-45">
                +
              </span>
            </summary>
            <div className="pb-5 space-y-3">
              <div>
                <p className="text-xs text-gold mb-1">You can say</p>
                <p className="text-lg text-gray-100 leading-relaxed">{q.say}</p>
              </div>
              {q.more && (
                <div>
                  <p className="text-xs text-gray-400 mb-1">If you want to know more</p>
                  <p className="text-sm text-gray-300 leading-relaxed">{q.more}</p>
                </div>
              )}
              <p className="text-xs text-gray-400 leading-relaxed">
                {ORIGIN_LABELS[q.origin]}
                {q.sources.map((s, i) => (
                  <span key={s.url}>
                    {i === 0 ? ": " : ", "}
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-300 underline underline-offset-2 hover:text-gold"
                    >
                      {s.label}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </details>
        ))}
      </div>
      <div className="mt-5 rounded-xl bg-gold/10 p-4">
        <p className="text-sm font-semibold text-gold mb-1">Asked something else?</p>
        <p className="text-sm text-gray-200 leading-relaxed">
          It&apos;s fine to say: &ldquo;Good question. I don&apos;t know yet. Let&apos;s find out
          together.&rdquo; For questions about religious rulings, ask your local imam.
        </p>
      </div>
    </>
  );
}
