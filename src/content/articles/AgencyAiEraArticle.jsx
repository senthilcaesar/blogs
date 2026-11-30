const gap = { marginTop: '1rem' };

const comparison = [
  {
    old: 'Asking "What should I do next?"',
    agency: 'Saying "I noticed this issue, so I\'m doing X."',
  },
  {
    old: 'Following the provided script.',
    agency: 'Writing the script and using AI to speed it up.',
  },
  {
    old: 'Stopping when you hit an error.',
    agency: 'Finding a way around the error.',
  },
];

export function AgencyAiEraArticle() {
  return (
    <>
      <p className="article-lead">
        When a business leader says <strong>agency</strong> is the most important skill in the
        AI era, they aren&apos;t talking about a talent agency or a government office. In this
        context, agency means{' '}
        <strong>the ability to take initiative and get things done without needing a manual.</strong>
      </p>
      <p style={gap}>
        It&apos;s the difference between a person who waits for instructions and a person who
        finds a way to solve the problem themselves.
      </p>

      <section className="article-panel">
        <h2 id="why-it-matters">Why it matters now</h2>
        <p>
          In the past, many jobs were about following a set process. You&apos;d show up, do steps
          A through Z, and go home.
        </p>
        <p style={gap}>
          In the AI era, the &quot;doing&quot; (the coding, the writing, the data crunching) is
          becoming automated. AI can do the &quot;steps,&quot; but it doesn&apos;t have a
          &quot;will.&quot; It won&apos;t start a project on its own, and it won&apos;t care if
          the result actually solves the business&apos;s real problem.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="three-pillars">The 3 Pillars of Agency</h2>
        <p>To have high agency, you generally need three things:</p>
        <ol style={gap}>
          <li>
            <strong>Initiative:</strong> You don&apos;t wait to be told there is a problem. You
            spot it and start working on it.
          </li>
          <li>
            <strong>Resourcefulness:</strong> When you hit a wall (or an AI gives you a
            hallucinated answer), you don&apos;t give up. You find a workaround, ask a different
            person, or try a new tool.
          </li>
          <li>
            <strong>Ownership:</strong> You feel responsible for the final outcome, not just the
            task you were assigned.
          </li>
        </ol>
      </section>

      <section className="article-panel">
        <h2 id="comparison">A Simple Comparison</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>The Old Skill: Compliance</th>
                <th>The New Skill: Agency</th>
              </tr>
            </thead>
            <tbody>
              {comparison.map((row) => (
                <tr key={row.old}>
                  <td>{row.old}</td>
                  <td>{row.agency}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="article-panel">
        <h2 id="bottom-line">The &quot;Bottom Line&quot;</h2>
        <p>
          The leader was likely saying that as AI makes technical tasks easier, the most valuable
          people will be those who have the <strong>drive and judgment</strong> to point that AI in
          the right direction and push through until they see results.
        </p>
        <p style={gap}>
          AI is the engine, but <strong>agency is the driver.</strong>
        </p>
      </section>
    </>
  );
}
