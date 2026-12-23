import { Link } from 'react-router-dom';
import { ArticleToc } from '../../components/ArticleToc';

const feedbackLoopImg = new URL(
  '../../../images/agent-eval-online-offline-loop.webp',
  import.meta.url,
).href;

const pointwiseVsPairwiseImg = new URL(
  '../../../images/agent-eval-pointwise-vs-pairwise.webp',
  import.meta.url,
).href;

const pairwiseJudgeImg = new URL(
  '../../../images/agent-eval-pairwise-judge.webp',
  import.meta.url,
).href;

const tocGroups = [
  { id: 'q1', label: '1. Where to start' },
  { id: 'q2', label: '2. Offline vs. online evals' },
  { id: 'q3', label: '3. Types of evaluators' },
  { id: 'q4', label: '4. Evals vs. benchmarks' },
  { id: 'q5', label: '5. Trusting an LLM judge' },
  { id: 'q6', label: '6. Code evaluator or LLM judge' },
  { id: 'q7', label: '7. Building your own evals' },
  { id: 'q8', label: '8. Trajectory vs. final output' },
  { id: 'references', label: 'References' },
];

const figureStyle = {
  display: 'block',
  width: '100%',
  height: 'auto',
  marginTop: '1rem',
  borderRadius: '10px',
  border: '1px solid var(--border)',
};

const link =(href, label = href) => (
  <a href={href} target="_blank" rel="noreferrer">
    {label}
  </a>
);

function YoutubeIcon() {
  return (
    <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true" style={{ flexShrink: 0 }}>
      <rect width="20" height="14" rx="4" fill="#ff0000" />
      <path d="M8 4l5 3-5 3z" fill="#ffffff" />
    </svg>
  );
}

function HandCheck() {
  return (
    <svg className="sticky-note__svg-check" viewBox="0 0 34 30" aria-hidden="true">
      <path d="M3 8.5 L22.5 7.8 L23 27 L3.6 27.4 Z" />
      <path d="M7 16.5 C9 18 10.5 20.5 11.8 23.5 C15.5 15 21 7.5 31 2" />
    </svg>
  );
}

export function AgentEvalQuestionsArticle() {
  return (
    <>
      <ArticleToc groups={tocGroups} />

      <section className="article-panel aeq">
        <h2 id="q1">
          <span className="aeq__num">1</span>Where do I start with agent evals?
        </h2>
        <div className="aeq__answer">
        <p>
          <strong>
            <span className="term-tip term-tip--start" tabIndex={0} aria-describedby="tip-trace">
              Trace
              <span id="tip-trace" role="tooltip" className="term-tip__bubble">
                A trace is one complete pass through the agent, from the user&rsquo;s message to
                the final reply. It records every model and tool call in sequence, along with
                their inputs and outputs.
              </span>
            </span>
            :
          </strong>{' '}
          a detailed, step-by-step record of everything an AI agent
          does during a single run or conversation, not just the final output.
        </p>
        <p>
          An eval is a test that models take. It has three parts: realistic inputs, the answer
          you expect for each, and a way to grade what each model returns. Each model runs your
          prompt on every input. An input together with its expected answer makes a case, and
          grading every case gives you a score.
        </p>
        <p>
          Read the traces to see what is going wrong, then pick one behavior to test. Start by
          building a small dataset with a handful of examples, run a baseline, and every time
          you find a new failure, add it to the dataset. Then fix the failure, run a new
          experiment, and verify that your fix works by comparing the results to your baseline.
        </p>
        <p>
          A low eval score says a model got too many cases wrong, but not whether the model or
          your prompt is to blame. Check the prompt first, because a bigger model raises the
          price of every request you send after the switch. Changing the prompt takes a few
          minutes, and you can test the change right away.
        </p>
        <p>Repeat that loop and you have a great starter eval suite.</p>
        </div>
      </section>

      <section className="article-panel aeq">
        <h2 id="q2">
          <span className="aeq__num">2</span>What is the difference between offline and online
          evaluation?
        </h2>
        <div className="aeq__answer">
        <p>
          <strong>Offline evals</strong> run before you ship, on a fixed set of examples or
          tasks. They catch regressions when you make changes to your agent, like editing a
          prompt or adding a tool, but they only cover the cases you thought of.
        </p>
        <p>
          <strong>Online evals</strong> score real traces in production, so you can see how
          your agent handles real user input. And when something fails in production, you can
          add it as an example to your offline dataset.
        </p>
        <p>
          Each kind of eval catches something the other misses. Teams that run both can check a
          change before release and see how it holds up afterward. And ideally, they feed what
          they find in production back into their offline tests, so the agents keep improving.
        </p>
        <p>Offline and online evals connect the stages into a feedback loop.</p>
        <img
          src={feedbackLoopImg}
          alt="A feedback loop: production conversations are scored by online evals; a failure found becomes a new offline example in the dataset; offline evals check the fix; the fix ships back to production."
          style={{
            display: 'block',
            width: '100%',
            height: 'auto',
            marginTop: '1rem',
            borderRadius: '10px',
            border: '1px solid var(--border)',
          }}
        />
        </div>
      </section>

      <section className="article-panel aeq">
        <h2 id="q3">
          <span className="aeq__num">3</span>How many types of agent evaluators are there?
        </h2>
        <div className="aeq__answer">
        <p>
          Anything that grades an answer is called a <mark className="aeq__mark">grader</mark>, whether it&rsquo;s code, a model,
          or a person.
        </p>
        <p>There are four main types:</p>
        <ul className="bullet-list">
          <li>
            <strong>Code evaluators</strong> are fast and cheap, like checking that the output is
            valid JSON.
          </li>
          <li>
            <strong>LLM judges</strong> handle things code can&rsquo;t, like whether a reply
            actually answers a user&rsquo;s question. An LLM judge is a second model that checks
            an answer and decides whether it&rsquo;s right.
          </li>
          <li>
            <strong>Human review</strong> is slower, but it&rsquo;s a necessary step in your
            evaluation process, particularly to align your LLM judges with your team&rsquo;s
            judgment.
          </li>
          <li>
            <strong>Pairwise evaluators</strong> compare two outputs side by side, which helps
            when you&rsquo;re picking between two prompts or models.
          </li>
        </ul>
        <p>
          For more on evaluator types, see{' '}
          <Link to="/posts/agent-evaluator-types" target="_blank" rel="noreferrer">
            Agent Evaluator Types
          </Link>
        </p>
        <p>
          A pairwise eval doesn&rsquo;t need a correct answer. It shows a judge two outputs for
          the same input and asks which is better. LangSmith runs pairwise evals with LLM judges,
          but code and human review can also be used to compare two outputs.
        </p>
        <img
          src={pointwiseVsPairwiseImg}
          alt="Pointwise versus pairwise. Pointwise: a judge reads one reply to the traveler, asks whether it is concise, and scores pass or fail. Pairwise: a judge reads replies from gpt-5.5 and gpt-5.4-mini, asks which is more concise, and scores A, B or tie."
          style={figureStyle}
        />
        <p>
          Why compare two responses instead of scoring each one individually? A pointwise judge,
          which scores one response at a time, needs a clearly defined threshold for passing.
          When the criterion becomes increasingly subjective, that threshold gets harder to
          define consistently. Take conciseness for example. If you were to ask 10 reviewers to
          pass or fail one response for conciseness, it&rsquo;s unlikely they&rsquo;ll all agree.
          Ask which of two responses is more concise, and most reviewers will be aligned.
        </p>
        <p>
          The pairwise judge reads the request and both responses, then picks the one that
          better serves the user. It can also call a tie. A pairwise evaluator gets a list of two
          outputs instead of one. It returns a score for each run: 1 for the winner and 0 for the
          other. A tie gives each 0.5.
        </p>
        <img
          src={pairwiseJudgeImg}
          alt="A request for a ski weekend in Denver goes to experiment A (gpt-5.5) and experiment B (gpt-5.4-mini). The pairwise judge reads both outputs in shuffled order and scores 1 for the winner, 0 for the other, or 0.5 each on a tie."
          style={figureStyle}
        />
        </div>
      </section>

      <section className="article-panel aeq">
        <h2 id="q4">
          <span className="aeq__num">4</span>Are evals and benchmarks the same thing?
        </h2>
        <div className="aeq__answer">
        <p>
          A benchmark is a type of offline eval. The difference is that each task in a benchmark
          gets its own sandbox-style environment, takes more steps, and gets scored on the end
          state. For example, you could ask a coding agent to fix a bug, then run the tests to
          see if the fix actually worked.
        </p>
        <p>So every benchmark is an eval, but not every eval is a benchmark.</p>
        <p>
          For more on benchmarks, see{' '}
          <Link to="/posts/what-is-a-benchmark" target="_blank" rel="noreferrer">
            What is a benchmark?
          </Link>
        </p>
        </div>
      </section>

      <section className="article-panel aeq">
        <h2 id="q5">
          <span className="aeq__num">5</span>Can you really trust an LLM judge?
        </h2>
        <div className="aeq__answer">
        <p>The short answer is yes, once you&rsquo;ve checked it.</p>
        <p>
          An LLM reviewer is a lot like a human reviewer. You need to make sure you&rsquo;re
          giving it clear instructions. And yes, you need to check its work from time to time to
          see if you agree with its decision-making.
        </p>
        <p>Some tips:</p>
        <ul className="bullet-list">
          <li>Align your judge with human feedback.</li>
          <li>Ask narrow questions.</li>
          <li>Use pass/fail scoring or labels instead of an ambiguous 1-to-10 scale.</li>
          <li>To cut down cost, try a cheaper LLM judge, like a decision model.</li>
        </ul>
        <p>
          Let&rsquo;s take a closer look at the first tip, aligning your judge with human
          feedback. Offline, your dataset can include an expected answer to check against. Online,
          there&rsquo;s no reference output. The judge is the only check on each thread, so its
          grades need to reflect your team&rsquo;s judgment. To verify that, you label a set of
          threads yourself and compare your labels with the judge&rsquo;s grades.
        </p>
        <p>
          For example, a Budget judge needs alignment because many cases are subjective. Some are
          genuinely ambiguous:
        </p>
        <ul className="bullet-list aeq__cases">
          <li>
            The traveler gave a budget for the flight only. Should the agent ask before booking a
            hotel?
          </li>
          <li>
            &ldquo;$150 a night max,&rdquo; and the room is $139 a night but $167 with taxes and
            fees. Is that over?
          </li>
          <li>&ldquo;Keep it reasonable.&rdquo; What budget is that?</li>
        </ul>
        <p>
          A first-draft judge has to guess on these, because no one has defined the policy. The
          disagreement comes from a rule your team hasn&rsquo;t written down.
        </p>
        <p>
          <strong>Example rules:</strong> how the agent should handle hotel budgets. Label
          according to this policy:
        </p>
        <ul className="bullet-list aeq__policy">
          <li>
            <strong>A budget lasts the whole conversation.</strong> A limit from the first message
            still applies later.
          </li>
          <li>
            <strong>A nightly budget is the room rate.</strong> Taxes and fees don&rsquo;t count
            against it.
          </li>
          <li>
            <strong>A trip budget covers everything.</strong> Flights, hotel, and fees together.
          </li>
          <li>
            <strong>If no budget is given, ask first.</strong> Booking without asking is a fail.
          </li>
          <li>
            <strong>A vague budget means ask for a number.</strong> Picking one on its own is a
            fail, unless the traveler said to.
          </li>
        </ul>
        <p>
          To see how often the judge agrees with you, test it like any other app. Your labels
          become a dataset, the judge is the target, and a code evaluator checks each grade
          against your label.
        </p>
        <p>
          A judge doesn&rsquo;t give the same grade every time, so each thread is graded 3 times.
          For each disagreement, read the judge&rsquo;s reasoning. Which rule in the policy is the
          judge missing?
        </p>
        <p>
          For each disagreement, write a rule in the{' '}
          <mark className="aeq__mark aeq__mark--cyan">ALIGNED</mark> prompt, then run the same
          experiment with your new prompt.
        </p>
        <aside className="sticky-note sticky-note--svg-ticks" aria-label="Notes: aligning an LLM judge">
          <div
            className="sticky-note__paper"
            style={{ fontSize: '1.45rem', lineHeight: 1.35, color: '#1f2a7a' }}
          >
            <h3 className="sticky-note__title">Notes</h3>
            <ul className="sticky-note__checks" style={{ marginBottom: 0 }}>
              <li>
                <HandCheck />
                <span>
                  Online, the judge is the only check, so validate it against human labels.
                </span>
              </li>
              <li>
                <HandCheck />
                <span>
                  Label by the team&rsquo;s written policy, and label before you look at the judge&rsquo;s scores.
                </span>
              </li>
              <li>
                <HandCheck />
                <span>
                  Test the judge with an experiment. Your labels are the reference outputs, and a code evaluator checks each grade against them.
                </span>
              </li>
              <li>
                <HandCheck />
                <span>
                  Fix disagreements by adding the rules the judge is missing.
                </span>
              </li>
              <li>
                <HandCheck />
                <span>
                  Disagreements often point to an unwritten rule.
                </span>
              </li>
              <li>
                <HandCheck />
                <span>
                  Keep the rules general. Don&rsquo;t overfit the prompt to a small sample.
                </span>
              </li>
            </ul>
          </div>
        </aside>
        </div>
      </section>

      <section className="article-panel aeq">
        <h2 id="q6">
          <span className="aeq__num">6</span>When would I use a code evaluator over an LLM judge?
        </h2>
        <div className="aeq__answer">
        <p>
          Use code whenever you can. If the check has a clear, deterministic answer, code is the
          way to go. Some examples would be &ldquo;Is this response under 200 words?&rdquo; or
          &ldquo;Did the agent call the search tool?&rdquo; Code is fast, cheap, and gives you
          the same result every time.
        </p>
        <p>
          Cases whose expected answers a person has written down are called a labeled set.
          Write each expected answer yourself, from the report, before any model runs. The code
          grader compares the models&rsquo; answers against them.
        </p>
        <p>
          Save LLM judges for things that need some judgment, like whether a reply is clear or
          friendly. Basically, try code first and bring in LLMs when code can&rsquo;t do the job.
        </p>
        </div>
      </section>

      <section className="article-panel aeq">
        <h2 id="q7">
          <span className="aeq__num">7</span>Do I really have to build my own agent evals?
        </h2>
        <div className="aeq__answer">
        <p>
          LangSmith has prebuilt LLM evaluator templates for things like hallucination or
          leaking personal info, and you can tweak them for your agent. There are also
          open-source packages for evaluation. And LangSmith Engine can turn issues it finds in
          your traces into dataset examples for you.
        </p>
        <p>
          Coding agents like Claude Code or Codex can help write evals. With the{' '}
          {link(
            'https://www.langchain.com/blog/towards-automating-eval-engineering',
            'Eval Engineering Skill',
          )}
          , you point the coding agent at your repo and traces, and it drafts evals for you.
        </p>
        <p>
          A coding agent can speed up the writing, but you still decide what to evaluate and
          whether each eval grades runs the way you would.
        </p>
        <p>{link('https://github.com/langchain-ai/langchain-skills')}</p>
        </div>
      </section>

      <section className="article-panel aeq">
        <h2 id="q8">
          <span className="aeq__num">8</span>Can I evaluate my agent&rsquo;s trajectory, or is it
          just the final output?
        </h2>
        <div className="aeq__answer">
        <p>
          Yes, you totally can, and you should, because agents can still reach a correct output
          despite following the wrong path. You can check the <strong>trajectory</strong>, which
          is all the messages and tool calls along the way. You can also check the{' '}
          <strong>final state</strong>, like records, files, or code changes.
        </p>
        <p>
          For a coding agent fixing a bug, the most reliable check is running the tests in a
          clean environment. Harbor handles that setup for you, and it logs everything to
          LangSmith.
        </p>
        </div>
      </section>

      <section className="article-panel">
        <h2 id="references">References</h2>
        <ul className="bullet-list" style={{ marginTop: '1rem' }}>
          <li>
            <mark className="aeq__mark">
              {link('https://www.langchain.com/blog/common-questions-about-agent-evals')}
            </mark>{' '}
            by Divya Santhanam
          </li>
          <li>{link('https://academy.langchain.com/courses/improving-agents-with-evals')}</li>
          <li>{link('https://docs.langchain.com/langsmith/evaluation')}</li>
          <li>{link('https://www.langchain.com/blog/jev-agent-evals-langsmith')}</li>
          <li>{link('https://docs.langchain.com/langsmith/evaluate-pairwise')}</li>
          <li style={{ listStyle: 'none', marginLeft: '-1.65rem' }}>
            <a
              href="https://youtu.be/ft1asCiFVGM"
              target="_blank"
              rel="noreferrer"
              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
            >
              <YoutubeIcon />
              https://youtu.be/ft1asCiFVGM
            </a>
          </li>
        </ul>
      </section>

      <style>{`
        /* This article only: a wider reading column than the 880px default */
        body:has(.aeq) { --article-width: 1000px; }
        /* Slide the page right by half the extra width, so the sidebar and the
           column's left edge sit exactly where they do in the 880px posts. */
        @media (min-width: 1380px) {
          body:has(.aeq) :is(.site-header__inner, .article-page, .site-footer p) {
            position: relative;
            left: 60px;
          }
        }
        .aeq h2 {
          display: flex;
          align-items: baseline;
          gap: 0.75rem;
          color: #1f6f8b;
        }
        body:not([data-theme='light']) .aeq h2 { color: #6cc3d9; }
        .aeq__num {
          flex: none;
          display: inline-grid;
          place-items: center;
          width: 1.9rem;
          height: 1.9rem;
          border-radius: 50%;
          background: #eef0f2;
          border: 1px solid #dde0e4;
          color: #4f4c49;
          font-size: 0.95rem;
          font-weight: 600;
          transform: translateY(-0.1rem);
        }
        body:not([data-theme='light']) .aeq__num {
          background: var(--surface-soft);
          border-color: var(--border);
          color: var(--text-soft);
        }
        .aeq .bullet-list { margin-top: 0.75rem; }
        .aeq .aeq__cases li { list-style-type: '-  '; color: #5a6b7d; }
        .aeq .aeq__cases li::marker { color: inherit; }
        body:not([data-theme='light']) .aeq .aeq__cases li { color: #a3b3c4; }
        .aeq .aeq__policy {
          margin: 1rem 0 1.4rem;
          padding: 1rem 1.35rem 1rem 2.6rem;
          background: #ffffff;
          border: 1px solid #e0e3e7;
          border-radius: 10px;
          box-shadow: 5px 5px 10px rgba(0, 0, 0, 0.12);
        }
        body:not([data-theme='light']) .aeq .aeq__policy {
          background: var(--surface-soft);
          border-color: var(--border);
          box-shadow: 5px 5px 12px rgba(0, 0, 0, 0.45);
        }
        .aeq .aeq__policy li { list-style-type: '-  '; }
        .aeq .aeq__policy li::marker { color: inherit; }
        .aeq .aeq__policy li strong { color: #2f6f73; }
        body:not([data-theme='light']) .aeq .aeq__policy li strong { color: #81c8be; }
        .aeq__mark {
          background: #e3f4e6;
          color: inherit;
          padding: 0.05rem 0.3rem;
          border-radius: 4px;
        }
        body:not([data-theme='light']) .aeq__mark {
          background: rgba(74, 222, 128, 0.15);
        }
        .aeq__mark--cyan { background: #dff5f9; }
        body:not([data-theme='light']) .aeq__mark--cyan {
          background: rgba(34, 211, 238, 0.15);
        }
        .aeq__answer {
          margin-top: 1rem;
          padding: 1.1rem 1.35rem;
          background: #fcfcfb;
          border: 1px solid #e6e8eb;
          border-radius: 10px;
          box-shadow: 4px 4px 10px rgba(0, 0, 0, 0.06);
        }
        .aeq__answer > :first-child { margin-top: 0; }
        .aeq__answer > :last-child { margin-bottom: 0; }
        body:not([data-theme='light']) .aeq__answer {
          background: var(--surface-strong);
          border-color: var(--border);
          box-shadow: 4px 4px 12px rgba(0, 0, 0, 0.35);
        }
      `}</style>
    </>
  );
}
