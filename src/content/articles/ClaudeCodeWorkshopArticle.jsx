const workshopBase = `${import.meta.env.BASE_URL}demos/claude-code-workshop/`;

const workshopPages = [
  {
    label: 'Start here: the workshop hub',
    href: `${workshopBase}index.html`,
    note: 'The agenda, timetable, setup checklist, Part 4 on plugins, a recap quiz and the shared glossary.',
  },
  {
    label: 'Part 1 · Orchestration',
    href: `${workshopBase}part1-orchestration.html`,
    note: 'Subagents, skills and dynamic workflows: hand the heavy reading to helpers and keep the main session clear.',
  },
  {
    label: 'Part 2 · Long-horizon tasks',
    href: `${workshopBase}part2-long-horizon.html`,
    note: 'Tests, mutation testing, hooks and /goal: the checks that let Claude work for a long stretch on its own.',
  },
  {
    label: 'Part 3 · Starts without you',
    href: `${workshopBase}part3-starts-without-you.html`,
    note: 'claude -p, scheduled tasks and /code-review: work that starts before anyone logs in.',
  },
];

export function ClaudeCodeWorkshopArticle() {
  return (
    <>
      <section className="article-panel">
        <p>
          In this workshop&rsquo;s story, some fans of a small concert-ticket app called Encore
          paid twice for the same ticket last weekend. That one bug is the thread that runs through
          the whole afternoon. Over about four hours, we chase it and the problems behind it with
          ten Claude Code features, which the workshop calls primitives. Simply put, it&rsquo;s a
          hands-on course for people who have used Claude Code a little but never gone deep.
        </p>
        <p>Each part hands Claude a bit more of the work:</p>
        <div className="workshop-parts-box">
          <ul>
            <li>
              <strong>Part 1:</strong> three helpers read the logs, the code and the commit history
              so the main session can find the cause, and Claude learns our team&rsquo;s bug-fixing
              routine well enough to follow it unprompted.
            </li>
            <li>
              <strong>Part 2:</strong> Claude works on Encore&rsquo;s pricing code for a long stretch
              while tests and a hook catch its mistakes.
            </li>
            <li>
              <strong>Part 3:</strong> a clock or a new pull request does the prompting, so the
              morning starts with finished work to review rather than a pile of errors to dig
              through.
            </li>
          </ul>
        </div>
        <p>
          The pages are built for running the session as well as reading it. Every slide from the
          original deck sits next to a plain-language walkthrough, with the exact prompts to type,
          hands-on exercises and questions to ask the room. Press <kbd>P</kbd> on any page for
          presenter mode. By the end, Claude is starting work before anyone else has had coffee.
        </p>
      </section>

      <section className="article-panel">
        <h2>Open the workshop</h2>
        <p>Each page opens in a new tab. Start with the hub, then move through the parts in order.</p>
        <ul>
          {workshopPages.map((page) => (
            <li key={page.href}>
              <a href={page.href} target="_blank" rel="noreferrer">
                {page.label}
              </a>
              {' '}
              &mdash; {page.note}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
