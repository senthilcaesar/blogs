import {
  AgentBenchmarksDiagramStyles,
  HillClimbLoopDiagram,
  TaskScoreDiagram,
  VersionScoresDiagram,
} from './AgentBenchmarksDiagrams';

const runTraceThreadImg = new URL(
  '../../../images/agent-benchmarks-run-trace-thread.webp',
  import.meta.url,
).href;

export function AgentBenchmarksArticle() {
  return (
    <>
      <AgentBenchmarksDiagramStyles />
      <section className="article-panel">
        <p>You&rsquo;ve probably seen benchmark scores used to compare models and agents.</p>
        <ul className="bullet-list">
          <li>But what is a benchmark?</li>
          <li>Who makes them?</li>
          <li>How can you use them to improve your own agents?</li>
        </ul>
      </section>

      <section className="article-panel">
        <p>
          <mark>A benchmark is composed of a set of tasks.</mark>
        </p>
        <div className="ab-task-parts">
        <p>Each task has three parts:</p>
        <ul className="dash-list">
          <li>
            <strong>An instruction:</strong> the request given to the agent
          </li>
          <li>
            <strong>An environment:</strong> the container the task runs in, with everything the
            agent needs
          </li>
          <li>
            <strong>A test:</strong> a script that checks the final state of the environment and
            writes a score
          </li>
        </ul>
        </div>
        <p>
          When evaluating, you run your
          agent on these tasks and check its performance. That performance is recorded as a
          score.
        </p>
        <TaskScoreDiagram />
        <p>
          <mark>
            Since the tasks in your benchmark are consistent, you can compare that score across
            different models or across versions of your agent.
          </mark>
        </p>
        <VersionScoresDiagram />
      </section>

      <section className="article-panel">
        <p>
          Tasks can look very different depending on what the agent does. Some are simple. Say
          you have a travel assistant and a user asks, &ldquo;How many bags can I check on an
          international flight?&rdquo; You can compare the agent&rsquo;s answer to a reference
          answer, or ask an LLM judge whether it is correct.
        </p>
        <p>
          Other tasks need more setup. Say the assistant can also rebook flights. For example,
          &ldquo;Can you move my flight to 16 March?&rdquo; It searches for flight options, picks
          one and makes the booking.{' '}
          <mark>
            To know if the agent correctly did the job, you have to check what changed in the
            booking system.
          </mark>{' '}
          To test this safely, the agent needs its own copy of the system so it doesn&rsquo;t
          touch real customers&rsquo; trips.
        </p>
      </section>

      <section className="article-panel">
        <p>
          <span className="term-tip term-tip--link term-tip--start">
            <a
              href="https://www.harborframework.com/"
              target="_blank"
              rel="noreferrer"
              aria-describedby="harbor-tip"
            >
              Harbor
            </a>
            <span id="harbor-tip" role="tooltip" className="term-tip__bubble">
              Harbor is an open source framework for running benchmarks. It comes from the
              creators of Terminal-Bench, and it&rsquo;s the official harness for Terminal-Bench
              2.0. Harbor runs your agent on each task in its own sandbox, runs the test, and
              collects the scores.
            </span>
          </span>{' '}
          is a common framework for running benchmarks with this kind of setup.
          It&rsquo;s the open source harness behind{' '}
          <a href="https://www.tbench.ai/" target="_blank" rel="noreferrer">
            Terminal-Bench
          </a>
          .
        </p>
        <p>Each task in Harbor has three parts.</p>
        <ol className="bullet-list">
          <li>
            <strong>Instructions</strong> (Tell the agent what to do. For a travel assistant a
            task might be &ldquo;My flight to Denver was cancelled because of a storm. Rebook me
            on the next flight under $400.&rdquo;)
          </li>
          <li>
            <strong>Environment</strong> (The system where the agent does its work. It is usually
            a sandbox or container with the files, tools and data the task needs. For a travel
            assistant, it would be a mock booking system. For a coding agent, it might be a
            repo.)
          </li>
          <li>
            <strong>Test</strong> (When the agent has finished, a test script checks the state
            of the environment. &ldquo;Was a new booking made?&rdquo; &ldquo;Is it for the next
            available flight?&rdquo; &ldquo;Is it under $400?&rdquo;.{' '}
            <mark>
              The test checks the final state of the environment. It doesn&rsquo;t check the
              exact steps the agent took, which are called the agent trajectory.
            </mark>
            )
          </li>
        </ol>
      </section>

      <section className="article-panel">
        <p>
          Public benchmarks are usually built by researchers and companies. Terminal-Bench, for
          example, tests whether agents can do work in a terminal, like compiling code or setting
          up a server. These benchmarks are useful for comparing models and agent harnesses.
        </p>
        <p>At LangChain, Terminal-Bench 2.0 was used to improve Deep Agents.</p>
      </section>

      <section className="article-panel">
        <p>
          Now, public benchmarks won&rsquo;t cover everything your agent does, so you can build
          your own.
        </p>
        <p>
          <mark>
            Start with your traces. When you find a run where the agent failed, turn it into a
            task.
          </mark>{' '}
          Write a test for what success looks like. Over time you build up benchmarks that
          reflect how people actually use your agent.
        </p>
        <p>
          When you run a benchmark with Harbor, each task runs in its own container and the
          results are logged to LangSmith as an experiment. You can compare runs side by side and
          open the trace for any task that failed. From there, you improve the agent one step at
          a time.
        </p>
        <HillClimbLoopDiagram />
        <p>
          <mark>The benchmark score shows you whether each step moved you forward.</mark> We call
          this &ldquo;Hill Climbing&rdquo; and it is a core part of Eval driven development.{' '}
          <span className="ab-eval-highlight">
            <strong>What an Eval Does:</strong> An eval scores a run of your agent against
            criteria you define.
          </span>
        </p>
      </section>

      <section className="article-panel">
        <div className="ab-refresher">
          <p>A quick refresher on what LangSmith captures:</p>
          <ul className="bullet-list">
            <li>
              A <strong>run</strong> is a single step, like one model call or tool call.
            </li>
            <li>
              A <strong>trace</strong> is one complete pass through the agent, from the
              traveler&rsquo;s message to the final reply. It records every model and tool call in
              sequence, along with their inputs and outputs.
            </li>
            <li>
              A <strong>thread</strong> is a conversation. Each message the traveler sends produces
              a new trace, and those traces share a thread.
            </li>
          </ul>
        </div>
        <img
          src={runTraceThreadImg}
          alt="Three panels from a travel assistant in LangSmith. Run: a single book_flight tool call. Trace: one pass through the agent, with model calls, search_flights and book_flight nested under it. Thread: three traveler messages, each its own trace, grouped into one conversation."
          style={{
            display: 'block',
            position: 'relative',
            left: '50%',
            transform: 'translateX(-50%)',
            width: 'min(calc(100vw - 2rem), calc(100% + 12rem))',
            maxWidth: 'none',
            height: 'auto',
            margin: '1.5rem 0',
            borderRadius: '16px',
            border: '1px solid var(--border)',
          }}
        />
      </section>

      <section className="article-panel">
        <h2 id="references">References</h2>
        <ul className="bullet-list" style={{ marginTop: '1rem' }}>
          <li>
            <a
              href="https://academy.langchain.com/courses/improving-agents-with-evals"
              target="_blank"
              rel="noreferrer"
            >
              Improving Agents with Evals (LangChain Academy)
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
