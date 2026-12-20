const evaluatorRows = [
  {
    type: 'Human review',
    how: 'A human on your team reads the agent\u2019s run and grades it',
    pros: 'Most reliable signal for subjective quality',
    cons: 'Slow, and doesn\u2019t scale to every run',
    example: 'Reading a few answers to see if the searched dates are right',
  },
  {
    type: 'Code',
    how: 'A function checks the run deterministically',
    pros: 'Deterministic, fast, and essentially free',
    cons: 'Only works for objective criteria',
    example: 'Did the agent search January 29?',
  },
  {
    type: 'Model-as-judge',
    how: 'A model grades the run using a prompt-rubric you write',
    pros: 'Handles subjective and context-dependent criteria',
    cons: 'Costs money, adds latency, nondeterministic, and needs calibration',
    example:
      'Does the recommended flight leave enough time to get to the traveler\u2019s 3pm meeting?',
  },
];

export function AgentEvaluatorTypesArticle() {
  return (
    <>
      <section className="article-panel">
        <p>
          An evaluator scores live runs of your agent. A score can be a boolean pass/fail, a
          number on a continuous scale, or categorical labels (like &ldquo;helpful,&rdquo;
          &ldquo;off-topic,&rdquo; or &ldquo;unsafe&rdquo;). There are three primary evaluator
          types:
        </p>
        <div className="table-wrap table-wrap--shaded-head table-wrap--large" style={{ marginTop: '1.5rem' }}>
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>How it works</th>
                <th>Pros</th>
                <th>Cons</th>
                <th>Example</th>
              </tr>
            </thead>
            <tbody>
              {evaluatorRows.map((row) => (
                <tr key={row.type}>
                  <td>
                    <strong>{row.type}</strong>
                  </td>
                  <td>{row.how}</td>
                  <td>{row.pros}</td>
                  <td>{row.cons}</td>
                  <td>{row.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="article-panel">
        <h2 id="human-review">Human Review</h2>
        <p>
          A person inspects the run and grades it. It&rsquo;s the slowest option, but the most
          reliable signal for subjective quality.
        </p>
        <p>
          You won&rsquo;t review every run by hand. Its main role is to validate the other two.
          If a judge passes an answer you would fail, the judge needs calibration.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="code">Code</h2>
        <p>
          A code evaluator is a function. It&rsquo;s deterministic, fast, and essentially free to
          run.
        </p>
        <p>Use code when the criteria are objective. For example:</p>
        <ul className="dash-list dash-list--questions">
          <li>Did the agent search the expected date?</li>
          <li>Is every flight it lists under the budget?</li>
        </ul>
        <p>Each of these tests can be implemented with code.</p>
      </section>

      <section className="article-panel">
        <h2 id="model-as-judge">Model-as-Judge</h2>
        <p>
          A model judge grades the run. You give it the run and a question with a grading rubric,
          and it returns a score.
        </p>
        <p>Use a judge when the criteria are subjective or depend on context. For example:</p>
        <ul className="dash-list dash-list--questions">
          <li>Did the agent answer all of the user&rsquo;s questions?</li>
          <li>
            Was the user frustrated at any point during the conversation with the agent&rsquo;s
            answers?
          </li>
        </ul>
        <p>No deterministic code eval can capture these.</p>
        <p>There are two kinds of model judges:</p>
        <ul className="bullet-list">
          <li>
            <strong>LLM judges</strong> use a general-purpose model like gpt-5.5. They can grade
            almost any question and explain their reasoning.
          </li>
          <li>
            <strong>Decision models</strong> like Jev return a typed answer, such as a score or a
            label, with no reasoning. They&rsquo;re much faster and cheaper, which matters when
            you grade a lot of runs.
          </li>
        </ul>
      </section>

      <section className="article-panel">
        <h2 id="which-one-to-use">Which One to Use</h2>
        <p>
          As a rule of thumb, use code where you can, a model judge where you can&rsquo;t, and
          humans to check both.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="recap">Recap</h2>
        <ul className="bullet-list">
          <li>
            Human review is the slowest but most reliable for subjective quality. Its main role
            is validating the other two.
          </li>
          <li>Code is fast, free, and deterministic. Use it for objective checks.</li>
          <li>
            Model-as-judge handles judgment calls. It includes general LLM judges and faster,
            cheaper decision models like Jev.
          </li>
          <li>
            Use code where you can, a judge where code can&rsquo;t decide, and humans to check
            both.
          </li>
        </ul>
      </section>
    </>
  );
}
