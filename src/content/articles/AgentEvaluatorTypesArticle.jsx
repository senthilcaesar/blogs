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

const changeBricks = [
  {
    label: 'A new system prompt',
    icon: (
      <>
        <path d="M7 3h7l5 5v13H7z" />
        <path d="M14 3v5h5" />
        <path d="M10 13h6M10 17h4" />
      </>
    ),
  },
  {
    label: 'A different model',
    icon: (
      <>
        <rect x="6" y="6" width="12" height="12" rx="2" />
        <rect x="9.5" y="9.5" width="5" height="5" rx="0.5" />
        <path d="M9 3v3M15 3v3M9 18v3M15 18v3M3 9h3M3 15h3M18 9h3M18 15h3" />
      </>
    ),
  },
  {
    label: 'New or changed tools',
    icon: (
      <path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L4 16.7 7.3 20l5.3-5.3a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />
    ),
  },
];

function ChangeBricks() {
  return (
    <div className="change-bricks">
      <ul className="change-bricks__row">
        {changeBricks.map((brick) => (
          <li key={brick.label} className="change-brick">
            <svg
              className="change-brick__icon"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              {brick.icon}
            </svg>
            <span className="change-brick__label">{brick.label}</span>
          </li>
        ))}
      </ul>
      <div className="change-bricks__base" aria-hidden="true" />
      <style>{`
        /* 3D slabs: the depth is a stack of offset shadows, one per pixel,
           running up and to the left. Shadows follow border-radius, so
           every edge of the slab, front and back, stays a smooth curve. */
        .change-bricks {
          margin: 2.25rem 0 2.25rem;
          padding-left: 18px;
        }
        .change-bricks ul.change-bricks__row {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          /* Set the bricks back on the base's top surface */
          margin: 0 0 6px;
          padding: 0 20px 0 26px;
          list-style: none;
        }
        .change-bricks li.change-brick {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 12px;
          margin: 0;
          padding: 26px 16px;
          border: 1px solid #d3d7dd;
          border-radius: 14px;
          background: linear-gradient(180deg, #fdfdfe 0%, #eceef1 100%);
          box-shadow:
            -1px -1px 0 #d9dce1,
            -2px -2px 0 #d6dadf,
            -3px -3px 0 #d4d7dd,
            -4px -4px 0 #d1d5da,
            -5px -5px 0 #ced2d8,
            -6px -6px 0 #ccd0d6,
            -7px -7px 0 #c9cdd4,
            -8px -8px 0 #c7cbd2,
            -9px -9px 0 #c4c8d0,
            -10px -10px 0 #c1c6cd,
            -11px -11px 0 #bfc3cb,
            -12px -12px 0 #bcc1c9,
            inset 0 1px 0 #ffffff,
            -2px 6px 14px -6px rgba(40, 48, 60, 0.3);
          color: #2f3338;
        }
        .change-brick__icon {
          flex: none;
          width: 32px;
          height: 32px;
          color: #3c4148;
        }
        .change-brick__label {
          font-weight: 700;
          font-size: 1.02rem;
          line-height: 1.35;
          white-space: nowrap;
        }
        .change-bricks__base {
          position: relative;
          z-index: 0;
          height: 20px;
          border: 1px solid #c9cdd4;
          border-radius: 12px;
          background: linear-gradient(180deg, #e6e8ec 0%, #d3d7dc 100%);
          box-shadow:
            -1px -1px 0 #dde0e5,
            -2px -2px 0 #dbdee3,
            -3px -3px 0 #d8dce1,
            -4px -4px 0 #d6dadf,
            -5px -5px 0 #d4d8dd,
            -6px -6px 0 #d2d5dc,
            -7px -7px 0 #cfd3da,
            -8px -8px 0 #cdd1d8,
            -9px -9px 0 #cbcfd6,
            -10px -10px 0 #c8cdd4,
            -11px -11px 0 #c6cbd2,
            -12px -12px 0 #c4c9d0,
            -13px -13px 0 #c1c7ce,
            -14px -14px 0 #bfc4cd,
            -15px -15px 0 #bdc2cb,
            -16px -16px 0 #bbc0c9,
            -17px -17px 0 #b8bec7,
            -18px -18px 0 #b6bcc5,
            inset 0 1px 0 #ffffff,
            0 6px 14px -4px rgba(96, 165, 250, 0.4);
        }

        body[data-theme='dark'] .change-bricks li.change-brick {
          border-color: #626880;
          background: linear-gradient(180deg, #555b72 0%, #474c62 100%);
          box-shadow:
            -1px -1px 0 #3f4457,
            -2px -2px 0 #3e4255,
            -3px -3px 0 #3c4154,
            -4px -4px 0 #3b3f52,
            -5px -5px 0 #393e50,
            -6px -6px 0 #383c4e,
            -7px -7px 0 #363b4d,
            -8px -8px 0 #35394b,
            -9px -9px 0 #333849,
            -10px -10px 0 #323647,
            -11px -11px 0 #303546,
            -12px -12px 0 #2f3344,
            inset 0 1px 0 rgba(255, 255, 255, 0.06),
            -2px 6px 14px -6px rgba(0, 0, 0, 0.5);
          color: #c6d0f5;
        }
        body[data-theme='dark'] .change-brick__icon {
          color: #b5bfe2;
        }
        body[data-theme='dark'] .change-bricks__base {
          border-color: #51576d;
          background: linear-gradient(180deg, #454a5f 0%, #3a3e51 100%);
          box-shadow:
            -1px -1px 0 #3a3e51,
            -2px -2px 0 #393d50,
            -3px -3px 0 #383c4f,
            -4px -4px 0 #373b4d,
            -5px -5px 0 #363a4c,
            -6px -6px 0 #35394b,
            -7px -7px 0 #34384a,
            -8px -8px 0 #333748,
            -9px -9px 0 #323647,
            -10px -10px 0 #313446,
            -11px -11px 0 #303345,
            -12px -12px 0 #2f3243,
            -13px -13px 0 #2e3142,
            -14px -14px 0 #2d3041,
            -15px -15px 0 #2c2f40,
            -16px -16px 0 #2b2e3e,
            -17px -17px 0 #2a2d3d,
            -18px -18px 0 #292c3c,
            inset 0 1px 0 rgba(255, 255, 255, 0.05),
            0 6px 14px -4px rgba(140, 170, 238, 0.32);
        }

        /* Narrow screens: one brick per layer, a short stack on the base */
        @media (max-width: 860px) {
          .change-bricks ul.change-bricks__row {
            grid-template-columns: 1fr;
            gap: 20px;
          }
        }
      `}</style>
    </div>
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

const codeQuestions = [
  'Did the agent search the expected date?',
  'Is every flight it lists under the budget?',
];

const judgeQuestions = [
  'Did the agent answer all of the user\u2019s questions?',
  'Was the user frustrated at any point during the conversation with the agent\u2019s answers?',
];

/* Example questions as pen notes, in the sticky note's handwriting */
function PenNotes({ questions }) {
  return (
    <ul className="pen-notes">
      {questions.map((question) => (
        <li key={question}>{question}</li>
      ))}
    </ul>
  );
}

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
        <PenNotes questions={codeQuestions} />
        <p>Each of these tests can be implemented with code.</p>
      </section>

      <section className="article-panel">
        <h2 id="model-as-judge">Model-as-Judge</h2>
        <p>
          A model judge grades the run. You give it the run and a question with a grading rubric,
          and it returns a score.
        </p>
        <p>Use a judge when the criteria are subjective or depend on context. For example:</p>
        <PenNotes questions={judgeQuestions} />
        <p>No deterministic code eval can capture these.</p>
        <p>There are two kinds of model judges:</p>
        <ul className="bullet-list">
          <li>
            <strong>LLM judges</strong> use a general-purpose model like gpt-5.5. They can grade
            almost any question and explain their reasoning.
            <div className="judge-score-box">
              <h3 id="ways-a-judge-can-score">Ways a Judge Can Score</h3>
              <ul className="bullet-list">
                <li>
                  <strong>Boolean:</strong> pass or fail. For example, &ldquo;Does the recommended
                  flight get the traveler there in time?&rdquo;
                </li>
                <li>
                  <strong>Categorical:</strong> pick one label. For example, &ldquo;Is the reply&rsquo;s
                  tone friendly, neutral, or rude?&rdquo;
                </li>
                <li>
                  <strong>Continuous:</strong> a number on a scale. For example, &ldquo;Rate helpfulness
                  from 1 to 10.&rdquo;
                </li>
              </ul>
              <p>
                It is recommended to use a boolean scale when the question allows it. A pass or fail
                makes it clear which results need a closer look.
              </p>
            </div>
          </li>
          <li>
            <strong>Decision models</strong> like Jev return a typed answer, such as a score or a
            label, with no reasoning. They&rsquo;re much faster and cheaper, which matters when
            you grade a lot of runs.
            <p style={{ marginTop: '0.75rem' }}>
              Jev, TypeSafe&rsquo;s decision model, can answer three kinds of questions:
            </p>
            <div
              className="table-wrap table-wrap--shaded-head table-wrap--big-text"
              style={{ marginTop: '0.75rem' }}
            >
              <table>
                <thead>
                  <tr>
                    <th>Question type</th>
                    <th>Returns</th>
                    <th>Example</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <strong>Bool (yes/no)</strong>
                    </td>
                    <td>A score from 0 to 1</td>
                    <td>Does the recommended flight get the traveler there in time?</td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Choice</strong>
                    </td>
                    <td>One label from a list</td>
                    <td>
                      How much time does the flight leave: under 1 hour, 1 to 2 hours, or over 2
                      hours?
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <strong>Score</strong>
                    </td>
                    <td>A number on a scale</td>
                    <td>How well does the answer fit the request, from 1 to 5?</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </li>
        </ul>
        <aside
          className="sticky-note sticky-note--svg-ticks"
          aria-label="Note: LLM judge or decision model"
        >
          <div
            className="sticky-note__paper"
            style={{ fontSize: '1.45rem', lineHeight: 1.35, color: '#1f2a7a' }}
          >
            <ul className="sticky-note__checks" style={{ marginBottom: 0 }}>
              <li>
                <HandCheck />
                <span>
                  A traditional LLM judge can answer any question a decision model can, and it
                  also explains its reasoning.
                </span>
              </li>
              <li>
                <HandCheck />
                <span>
                  A decision model is the cheaper, faster option when you don&rsquo;t need that
                  explanation.
                </span>
              </li>
            </ul>
          </div>
        </aside>

      </section>

      <section className="article-panel">
        <h2 id="which-one-to-use">Which One to Use</h2>
        <p>
          As a rule of thumb, use code where you can, a model judge where you can&rsquo;t, and
          humans to check both.
        </p>
        <div
          style={{
            margin: '1rem 0 1.25rem',
            padding: '1rem 1.4rem',
            background: 'var(--surface-strong)',
            border: '1px solid var(--border)',
            borderRadius: '14px',
            boxShadow: '5px 5px 12px -5px rgba(0, 0, 0, 0.22)',
          }}
        >
        <p
          style={{
            marginTop: 0,
            marginBottom: '0.5rem',
            fontSize: '0.8rem',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          Example
        </p>
        <p style={{ marginTop: 0 }}>
          A judge asks one question: did the hotel booking stay within the traveler&rsquo;s
          budget?
        </p>
        <p>Should that be code or a judge? Travelers write budgets many ways:</p>
        <ul className="dash-list dash-list--questions">
          <li>&ldquo;Hotel budget is $200 a night.&rdquo;</li>
          <li>&ldquo;$150 a night max.&rdquo;</li>
          <li>&ldquo;I&rsquo;ve got $1,000 total for flights and hotel.&rdquo;</li>
          <li>&ldquo;Nothing crazy on the hotel.&rdquo;</li>
        </ul>
        <p style={{ marginBottom: 0 }}>
          Parsing all of these reliably in code is hard, so use an LLM judge.
        </p>
        </div>
        <p>
          Once you have evaluators, you can run two versions of the agent on the same dataset and
          compare their scores side by side. That&rsquo;s how you measure whether a change helped.
          Comparing experiments works for any change to your agent, like:
        </p>
        <ChangeBricks />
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

      <section className="article-panel">
        <h2 id="references">References</h2>
        <ul className="bullet-list" style={{ marginTop: '1rem' }}>
          <li>
            <a
              href="https://docs.langchain.com/langsmith/evaluation-concepts"
              target="_blank"
              rel="noreferrer"
            >
              https://docs.langchain.com/langsmith/evaluation-concepts
            </a>
          </li>
          <li>
            <a
              href="https://www.langchain.com/blog/what-is-eval-driven-development"
              target="_blank"
              rel="noreferrer"
            >
              https://www.langchain.com/blog/what-is-eval-driven-development
            </a>
          </li>
          <li>
            <a
              href="https://docs.langchain.com/langsmith/llm-as-judge"
              target="_blank"
              rel="noreferrer"
            >
              https://docs.langchain.com/langsmith/llm-as-judge
            </a>
          </li>
          <li>
            <a
              href="https://docs.langchain.com/langsmith/llm-gateway-decision-models"
              target="_blank"
              rel="noreferrer"
            >
              https://docs.langchain.com/langsmith/llm-gateway-decision-models
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
