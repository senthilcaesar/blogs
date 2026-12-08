import { useRef, useState } from 'react';
import { CodeCard } from '../../components/CodeCard';
import { ArticleToc } from '../../components/ArticleToc';

/* ─────────────────────────────────────────────
   Small helpers
───────────────────────────────────────────── */

// A dotted-underline term with a hover/focus definition (house style: term-tip)
function Tip({ id, term, children }) {
  return (
    <span className="term-tip" tabIndex={0} aria-describedby={`tip-${id}`}>
      {term}
      <span className="term-tip__popup" role="tooltip" id={`tip-${id}`}>
        {children}
      </span>
    </span>
  );
}

// Two-column "command → what it does" table
function CommandTable({ head = ['Command', 'What it does'], rows }) {
  return (
    <div className="table-wrap" style={{ marginTop: '1rem' }}>
      <table>
        <thead>
          <tr>
            <th>{head[0]}</th>
            <th>{head[1]}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([cmd, what]) => (
            <tr key={cmd}>
              <td><code>{cmd}</code></td>
              <td>{what}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Links list at the end of each tab
function Resources({ links }) {
  return (
    <ul className="bullet-list" style={{ marginTop: '0.75rem' }}>
      {links.map(([label, href, note]) => (
        <li key={href}>
          <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
          {note ? ` (${note})` : null}
        </li>
      ))}
    </ul>
  );
}

const gap = { marginTop: '1rem' };
const codeGap = { marginTop: '1rem' };

/* ─────────────────────────────────────────────
   Snippets (copyable text must match what renders)
───────────────────────────────────────────── */

// Superpowers
const spInstallClaude = `/plugin install superpowers@claude-plugins-official`;
const spInstallCursor = `/add-plugin superpowers`;
const spInstallGemini = `gemini extensions install https://github.com/obra/superpowers`;
const spCheck = `Let's make a react todo list`;
const spStart = `Build the sign-up form: name and email, 30 seats, and a confirmation email.`;
const spDiagnose = `figure out what went wrong with superpowers in this session`;

// gstack
const gsInstallClone = `git clone --single-branch --depth 1 https://github.com/garrytan/gstack.git ~/.claude/skills/gstack && cd ~/.claude/skills/gstack && ./setup`;
const gsInstallPlugin = `/plugin marketplace add garrytan/gstack
/plugin install gstack@gstack
/gstack:gstack-setup`;
const gsWorkflow = `/review
/qa http://localhost:3000
/gstack-ship`;
const gsDoctor = `~/.claude/skills/gstack/bin/gstack-doctor`;

// Spec Kit
const skInstall = `uv tool install specify-cli`;
const skInitNew = `specify init my-project --integration claude`;
const skInitExisting = `git add -A && git commit -m "Baseline before Spec Kit"
specify init --here --force --integration claude`;
const skWorkflow = `/speckit-constitution Never give out more seats than a workshop has. Every change must pass the test suite.
/speckit-specify A sign-up app for our monthly community workshop, which has 30 seats. People see the next workshop, sign up with their name and email, and get a confirmation email. Organisers can see who's coming.
/speckit-clarify
/speckit-plan A small web app with a SQLite database. Send emails through our existing email provider.
/speckit-tasks
/speckit-analyze`;
const skBugInstall = `specify extension add bug`;
const skBug = `/speckit-bug-assess "People who cancel don't get their seat back." slug=cancel-keeps-seat
/speckit-bug-fix slug=cancel-keeps-seat
/speckit-bug-test slug=cancel-keeps-seat`;

// BMAD-METHOD
const bmInstallNpx = `npx bmad-method`;
const bmInstallHeadless = `npx bmad-method install -m method -t claude-code -y`;
const bmInstallPlugin = `/plugin marketplace add bmad-code-org/bmad-plugins
/plugin install bmad-core-tools@bmad
/plugin install bmad-method@bmad`;
const bmWorkflow = `/bmad setup
/bmad-project-context
/bmad Other meetup groups want to use our app for their own workshops. Which route fits?
/bmad-agent-po
/bmad-agent-architect
/bmad-build the first story: each group gets its own sign-up page
/bmad-code-review`;
const bmTea = `npx skills add bmad-code-org/bmad-method-test-architecture-enterprise --skill '*'`;

// GSD
const gsdInstall = `npx @opengsd/gsd-core@latest`;
const gsdWorkflow = `/gsd-onboard
/gsd-phase "Organiser page: who's coming"
/gsd-phase "Cancel link in the confirmation email"
/gsd-phase "Reminder email the day before"
/gsd-discuss-phase 3
/gsd-plan-phase 3
/gsd-execute-phase 3
/gsd-verify-work 3
/gsd-ship 3`;
const gsdDebug = `/gsd-debug "Reminder emails go out a day late"
/gsd-debug list
/gsd-debug continue reminder-a-day-late`;

// OpenSpec
const osInstallCurl = `curl -fsSL https://openspec.dev/cli/install.sh | sh`;
const osInstallNpm = `npm install -g @fission-ai/openspec@latest`;
const osInstallBrew = `brew install openspec`;
const osInit = `cd your-project
openspec init`;
const osWorkflow = `/openspec-explore What happens today when a workshop is full, or when someone cancels?
/openspec-propose add-waiting-list
/openspec-apply-change
/openspec-archive-change`;
const osSpec = `## MODIFIED Requirements

### Requirement: Full workshop
When all seats are taken, the app SHALL offer to add the visitor to a
waiting list, instead of only showing "Full".

#### Scenario: Visitor joins the waiting list
- **WHEN** a visitor opens a workshop with no seats left
- **THEN** the app offers to add them to the waiting list

## ADDED Requirements

### Requirement: Seat offered from the waiting list
When someone cancels, the app SHALL give the seat to the first person
on the waiting list and email them.`;
const osValidate = `openspec validate add-waiting-list
openspec validate --strict`;

/* ─────────────────────────────────────────────
   The six tabs
───────────────────────────────────────────── */

const frameworks = [
  {
    id: 'spec-kit',
    title: 'Spec Kit',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          Spec Kit is GitHub&apos;s open-source toolkit for <Tip id="sdd" term="spec-driven development">Spec-driven development (SDD) means writing down what the software must do, the spec, before any code exists, and then generating the plan, the tasks and the code from that spec. The spec, not the chat history, becomes the source of truth.</Tip>. It has two parts: a command-line tool called <code>specify</code> that sets up your project, and a set of skills (saved instruction files your agent runs on request) that you use in your agent&apos;s chat. It&apos;s MIT-licensed and supports dozens of coding agents.
        </p>

        <h3>How it helps you</h3>
        <p>
          Every feature gets a written spec, a technical plan and a task list before code is written, so you review decisions while they&apos;re cheap to change. Your project&apos;s ground rules live in a file called the <em>constitution</em>, and every later step is checked against it. Optional quality gates catch vague requirements early. The trade-off is weight: comparisons describe it as the most thorough spec-driven option and also the heaviest, with the most steps.
        </p>

        <h3>Install</h3>
        <p>
          You need Python 3.11 or later and <a href="https://github.github.io/spec-kit/install/uv.html" target="_blank" rel="noopener noreferrer">uv</a>, a Python tool installer. Install the CLI once:
        </p>
        <div style={codeGap}>
          <CodeCard code={skInstall} lang="bash" />
        </div>
        <p style={gap}>Then set up a project. For an existing app, commit first, because <code>--force</code> may replace files at the paths Spec Kit manages:</p>
        <div style={codeGap}>
          <CodeCard
            tabs={[
              { label: 'Existing project', code: skInitExisting, lang: 'bash' },
              { label: 'New project', code: skInitNew, lang: 'bash' },
            ]}
          />
        </div>
        <p style={gap}>
          <code>claude</code> is the integration key for Claude Code. Spec Kit installs its skills under <code>.claude/skills/</code>, and you call them as <code>/speckit-specify</code> and so on. Other agents use their own key and syntax, listed in the docs.
        </p>

        <h3>How you use it</h3>
        <p>
          Run the skills in your agent&apos;s chat, not the terminal, one at a time, and read each result before the next. Write the constitution once per project; repeat the rest for each feature.
        </p>
        <CommandTable
          rows={[
            ['/speckit-constitution', 'Sets the project principles that every later step is checked against.'],
            ['/speckit-specify', 'Writes the feature spec: the what and the why, not the tech stack.'],
            ['/speckit-clarify', 'Optional gate. Asks up to five targeted questions and writes your answers into the spec.'],
            ['/speckit-plan', 'Turns the spec into a technical plan. This is where your stack and constraints go.'],
            ['/speckit-checklist', 'Optional gate. Checks the requirements themselves, like unit tests for the spec.'],
            ['/speckit-tasks', 'Breaks the plan into a dependency-ordered tasks.md.'],
            ['/speckit-analyze', 'Optional gate. Read-only check that spec, plan and tasks agree.'],
            ['/speckit-implement', 'Works through the tasks in order.'],
            ['/speckit-converge', 'Compares the code with the spec and appends any missing work as new tasks.'],
          ]}
        />

        <h3>In our project: plan the first version</h3>
        <p>Spec Kit gets the first job: turning the idea into a written plan before any code exists.</p>
        <div style={codeGap}>
          <CodeCard code={skWorkflow} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li>The <strong>constitution</strong> sets rules for the whole project, not just one feature. Here: never give out more seats than the workshop has, and every change must pass the tests. Every feature added later gets checked against these rules too, including the waiting list.</li>
          <li>The <strong>spec</strong> describes the first version in plain words: see the next workshop, sign up with a name and email, get a confirmation email, and let organisers see who&apos;s coming.</li>
          <li><strong>Clarify</strong> asks about gaps you left, such as whether one person can sign up twice. Your answers go into the spec.</li>
          <li><strong>Plan</strong> picks the technical approach, <strong>tasks</strong> turns it into an ordered list, and <strong>analyze</strong> checks that the three documents agree.</li>
        </ol>
        <p style={gap}>
          Spec Kit can build the app too, with <code>/speckit-implement</code>. In this walkthrough the next two frameworks do the building, so each one gets the job it&apos;s best at.
        </p>

        <h3>Debugging with it</h3>
        <p>
          Spec Kit ships a separate bug-fixing process as an extension. It assesses the cause, fixes it, then checks that the original symptom has gone, and doesn&apos;t need a spec to exist first. Install it from the terminal, then run its three skills in chat:
        </p>
        <div style={codeGap}>
          <CodeCard code={skBugInstall} lang="bash" />
        </div>
        <div style={codeGap}>
          <CodeCard code={skBug} lang="text" title="Claude Code" />
        </div>
        <p style={gap}>
          The reports land in <code>.specify/bugs/cancel-keeps-seat/</code>. The final verdict is <code>verified</code>, <code>partial</code> or <code>failed</code>, and only <code>verified</code> means the fix worked.
        </p>

        <h3>Testing with it</h3>
        <p>
          Put your testing rule in the constitution (for example, &ldquo;use TDD&rdquo;), and every plan is checked against it. When you ask for tests, <code>/speckit-tasks</code> puts test tasks inside each user story&apos;s phase. <code>/speckit-checklist</code> tests the requirements before any code exists, and <code>/speckit-converge</code> checks the finished code against the spec, plan and tasks.
        </p>

        <h3>Resources and links</h3>
        <Resources
          links={[
            ['github/spec-kit on GitHub', 'https://github.com/github/spec-kit'],
            ['Spec Kit documentation', 'https://github.github.io/spec-kit/'],
            ['SDD walkthrough', 'https://github.github.io/spec-kit/quickstart.html'],
            ['Command reference', 'https://github.github.io/spec-kit/reference/agentic-sdd.html'],
            ['Adopting Spec Kit in an existing project', 'https://github.github.io/spec-kit/how-to/existing-projects.html'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'superpowers',
    title: 'Superpowers',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          Superpowers is a library of <Tip id="skill" term="skills">A skill is a folder of written instructions, usually a <code>SKILL.md</code> file, that an agent reads when a task matches the skill&apos;s description. Think of it as a laminated checklist the agent pulls off the shelf only when it needs it.</Tip>, plus a short set of starting instructions that make the agent use them. Jesse Vincent and the team at Prime Radiant build it, and it&apos;s MIT-licensed. The skills switch on by themselves: you don&apos;t type a command, you just describe what you want, and the matching skill takes over.
        </p>

        <h3>How it helps you</h3>
        <p>
          It turns the agent into a careful senior engineer. Before writing code, the agent asks what you&apos;re really trying to do. It then shows you the design in chunks short enough to read, and writes a plan made of two-to-five-minute tasks. During the build it follows strict <Tip id="tdd" term="test-driven development">Test-driven development (TDD) means writing a failing test first, watching it fail, then writing just enough code to make it pass. People call the loop red, green, refactor.</Tip>, and it reviews its own work before claiming it has finished. The README says the agent often works on its own for a couple of hours without drifting from the plan you agreed.
        </p>

        <h3>Install</h3>
        <p>In Claude Code, install it from Anthropic&apos;s official plugin marketplace. The code card&apos;s other tabs show Cursor and Gemini CLI; the README covers more than a dozen tools.</p>
        <div style={codeGap}>
          <CodeCard
            tabs={[
              { label: 'Claude Code', code: spInstallClaude, lang: 'bash' },
              { label: 'Cursor', code: spInstallCursor, lang: 'bash' },
              { label: 'Gemini CLI', code: spInstallGemini, lang: 'bash' },
            ]}
          />
        </div>
        <p style={gap}>
          To check it worked, start a fresh session and type the README&apos;s test prompt. A working install begins brainstorming with you instead of writing code.
        </p>
        <div style={codeGap}>
          <CodeCard code={spCheck} lang="text" title="Claude Code" />
        </div>

        <h3>How you use it</h3>
        <p>
          You talk to the agent normally. Superpowers has no commands to learn; each skill states when it should fire, and the agent checks for a matching skill before every task. The skills you&apos;ll meet first:
        </p>
        <CommandTable
          head={['Skill', 'When it switches on']}
          rows={[
            ['brainstorming', 'Before building anything. Asks questions until it understands what you want, then plays it back for correction.'],
            ['using-git-worktrees', 'After you approve the design. Creates an isolated workspace on a new branch and checks the existing tests pass.'],
            ['writing-plans', 'With an approved design. Splits the work into small tasks, each with exact file paths and a verification step.'],
            ['subagent-driven-development', 'When you say go. Hands each task to a fresh subagent and reviews its work before the next one starts.'],
            ['test-driven-development', 'During implementation. Enforces red, green, refactor, and deletes code written before its test.'],
            ['requesting-code-review', 'Between tasks. Reviews against the plan; critical issues block progress.'],
            ['finishing-a-development-branch', 'When tasks are done. Verifies tests and offers merge, pull request, keep or discard.'],
          ]}
        />

        <h3>In our project: build the sign-up form</h3>
        <p>The sign-up form is the heart of the app, so it&apos;s worth building carefully. Open the project in Claude Code and say what you want:</p>
        <div style={codeGap}>
          <CodeCard code={spStart} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li><strong>Brainstorming</strong> asks what you haven&apos;t decided yet: what the 31st person sees, and whether someone can sign up twice with the same email. It shows you the design a section at a time.</li>
          <li>Once you approve, <strong>using-git-worktrees</strong> creates a separate branch and checks that the existing tests pass, so you know any later failure is new.</li>
          <li><strong>writing-plans</strong> splits the work into small tasks: the form, the seat count, the confirmation email.</li>
          <li>You say &ldquo;go&rdquo;. A fresh <Tip id="subagent" term="subagent">A subagent is a second copy of the agent that starts with an empty memory, does one task and reports back. Because it starts clean, it isn&apos;t distracted by everything said earlier in the session.</Tip> takes each task and writes its test first. For the seat count, that&apos;s &ldquo;the 31st person can&apos;t sign up&rdquo;. It fails at first, because the limit doesn&apos;t exist yet, and passes once the code is written.</li>
          <li><strong>finishing-a-development-branch</strong> runs every test and asks whether to merge, open a pull request, keep the branch or throw it away.</li>
        </ol>

        <h3>Debugging with it</h3>
        <p>
          When a test fails or something behaves oddly, the <strong>systematic-debugging</strong> skill switches on. Its rule is blunt: no fixes without root-cause investigation first. It works through four phases in order: root-cause investigation, pattern analysis, hypothesis and testing, and only then implementation. A second skill, <strong>verification-before-completion</strong>, stops the agent from declaring a bug fixed until it has evidence.
        </p>
        <p style={gap}>If Superpowers itself misbehaves (a skill fires when it shouldn&apos;t, or the agent ignores its plan), ask:</p>
        <div style={codeGap}>
          <CodeCard code={spDiagnose} lang="text" title="Claude Code" />
        </div>
        <p style={gap}>That runs the <strong>diagnosing-superpowers</strong> skill, which reads the session transcript and reports what went wrong, with line-level evidence.</p>

        <h3>Testing with it</h3>
        <p>
          Testing is the core of Superpowers rather than an extra. The <strong>test-driven-development</strong> skill makes the agent write a failing test, watch it fail, write the minimum code, and watch it pass, for every task. Before you merge, <strong>finishing-a-development-branch</strong> runs the whole suite again. In our example, the rule &ldquo;the 31st person can&apos;t sign up&rdquo; exists as a failing test before the seat limit does, and the whole suite runs again before you merge.
        </p>

        <h3>Resources and links</h3>
        <Resources
          links={[
            ['obra/superpowers on GitHub', 'https://github.com/obra/superpowers', 'install steps for every tool'],
            ['Superpowers in the Claude plugin marketplace', 'https://claude.com/plugins/superpowers'],
            ['The original release announcement', 'https://blog.fsck.com/2025/10/09/superpowers/', 'Jesse Vincent'],
            ['Superpowers Discord', 'https://discord.gg/35wsABTejz'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'gsd',
    title: 'GSD',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          GSD (originally &ldquo;Get Shit Done&rdquo;, created by TÂCHES) is a lightweight system for <em>context engineering</em>: deciding what goes into the agent&apos;s working memory and what stays out. It also includes spec-driven development. A heads-up before you install: the original <code>gsd-build/get-shit-done</code> repository was archived on 31 May 2026. Work continues as <strong>GSD Core</strong> at <code>open-gsd/gsd-core</code>, which is the one to use. It&apos;s MIT-licensed and runs on Claude Code, Codex, Copilot, Cursor and others.
        </p>

        <h3>How it helps you</h3>
        <p>
          GSD targets <Tip id="context-rot" term="context rot">Context rot is the slow drop in quality as a long session fills the agent&apos;s context window, the fixed amount of text it can hold in mind at once. Early instructions get crowded out, and the agent starts forgetting decisions.</Tip>. It keeps your main session small and sends the heavy research, planning and coding work to fresh subagents: copies of the agent that each start with an empty memory, do one job and report back. Decisions and progress live in files such as <code>STATE.md</code> and <code>CONTEXT.md</code>, so work survives when you close the session. Every phase follows the same five-step loop: discuss, plan, execute, verify, ship.
        </p>

        <h3>Install</h3>
        <p>The installer asks which agent you use and whether to install globally or just for this project:</p>
        <div style={codeGap}>
          <CodeCard code={gsdInstall} lang="bash" />
        </div>
        <p style={gap}>
          Use the installer rather than copying files by hand; the README says it&apos;s required for cross-tool compatibility. Then start with <code>/gsd-new-project</code> for an empty repo or <code>/gsd-onboard</code> for an existing one.
        </p>

        <h3>How you use it</h3>
        <p>Commands take a phase number. If you lose track, <code>/gsd-next</code> reads your project state and suggests the next command.</p>
        <CommandTable
          rows={[
            ['/gsd-onboard', 'Maps an existing codebase and sets up the .planning/ folder.'],
            ['/gsd-phase "…"', 'Adds a phase to the roadmap.'],
            ['/gsd-discuss-phase N', 'Captures your decisions before anything is planned.'],
            ['/gsd-plan-phase N', 'Researches and plans the phase, and checks each plan fits in a fresh context.'],
            ['/gsd-execute-phase N', 'Runs the plans in parallel waves of subagents, committing as it goes.'],
            ['/gsd-verify-work N', 'Walks you through what was built and diagnoses anything that fails.'],
            ['/gsd-ship N', 'Opens a pull request with a body built from the planning files.'],
            ['/gsd-quick', 'Runs a small one-off task with GSD’s guarantees but less ceremony.'],
            ['/gsd-next', 'Works out where you are and dispatches the right next command.'],
          ]}
        />

        <h3>In our project: build the rest of the first version</h3>
        <p>The sign-up form works. Three more pieces are needed before launch, and building them takes several sessions over a few weeks. That&apos;s the kind of work GSD is for.</p>
        <div style={codeGap}>
          <CodeCard code={gsdWorkflow} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li><strong>/gsd-onboard</strong> reads the app built so far and sets up GSD&apos;s planning files.</li>
          <li><strong>/gsd-phase</strong>, run three times, adds the remaining work as phases: an organiser page listing who&apos;s coming, a cancel link in the confirmation email, and a reminder email the day before. Each command tells you the phase&apos;s number; here, we&apos;ll say they became phases 3, 4 and 5.</li>
          <li>Each phase runs the same loop. <strong>Discuss</strong> settles its decisions (for the organiser page, who is allowed to see it), <strong>plan</strong> writes the plans, and <strong>execute</strong> builds them with fresh subagents. The code card shows phase 3; repeat the loop for 4 and 5, or let <code>/gsd-next</code> tell you what comes next.</li>
          <li><strong>Verify</strong> walks you through what was built (&ldquo;the organiser page lists everyone who signed up&rdquo;) and asks whether it works. Answer <code>yes</code>, or describe the problem in your own words.</li>
          <li><strong>Ship</strong> opens the pull request. It needs the GitHub CLI (<code>gh</code>) signed in, plus <code>jq</code>.</li>
        </ol>
        <p style={gap}>
          Because GSD keeps decisions and progress in files, you can close the chat between phases and lose nothing. Phase 5 starts with an agent as sharp as it was in phase 3, because it isn&apos;t carrying a long, cluttered conversation.
        </p>

        <h3>Debugging with it</h3>
        <p>
          <code>/gsd-debug</code> starts a debugging session that survives across chats. It records each hypothesis, the evidence gathered and what has been ruled out, so you can pause and resume.
        </p>
        <div style={codeGap}>
          <CodeCard code={gsdDebug} lang="text" title="Claude Code" />
        </div>
        <p style={gap}>
          Add <code>--diagnose</code> to stop at the root cause without applying a fix. Verification debugs for you, too: when a check fails, GSD sends a debug agent after each issue, writes fix plans, and suggests <code>/gsd-execute-phase 3 --gaps-only</code> to apply them. If GSD itself gets confused, <code>/gsd-health --repair</code> checks and fixes the <code>.planning/</code> folder, and <code>/gsd-forensics</code> writes a post-mortem of a failed run.
        </p>

        <h3>Testing with it</h3>
        <p>
          <code>/gsd-verify-work</code> is user acceptance testing: a structured walk through what was built. Deliverables already proven by passing tests are passed automatically, so it only asks you about the ones that need human judgement. Add <code>--tdd</code> to <code>/gsd-execute-phase</code> to enforce test-first order, and run <code>/gsd-add-tests 3</code> to generate tests for a finished phase.
        </p>

        <h3>Resources and links</h3>
        <Resources
          links={[
            ['open-gsd/gsd-core on GitHub', 'https://github.com/open-gsd/gsd-core', 'current home'],
            ['Your first project (tutorial)', 'https://github.com/open-gsd/gsd-core/blob/main/docs/tutorials/your-first-project.md'],
            ['Onboarding an existing codebase', 'https://github.com/open-gsd/gsd-core/blob/main/docs/tutorials/onboarding-an-existing-codebase.md'],
            ['Command reference', 'https://github.com/open-gsd/gsd-core/blob/main/docs/COMMANDS.md'],
            ['Recover and troubleshoot', 'https://github.com/open-gsd/gsd-core/blob/main/docs/how-to/recover-and-troubleshoot.md'],
            ['gsd-build/get-shit-done', 'https://github.com/gsd-build/get-shit-done', 'archived original'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'gstack',
    title: 'gstack',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          gstack is a set of <Tip id="slash" term="slash commands">A slash command is a shortcut you type in the agent&apos;s chat, starting with <code>/</code>, that runs a saved set of instructions. <code>/review</code> is easier to remember than a paragraph describing how to review a diff.</Tip> that work like a small engineering team inside Claude Code: a partner who pushes back on your idea, a reviewer who reads your diff for production bugs, a QA lead who opens a real browser, and a release engineer who opens the pull request. Garry Tan, president of Y Combinator, built it and uses it daily. It&apos;s free and MIT-licensed.
        </p>

        <h3>How it helps you</h3>
        <p>
          Its focus is shipping code you can trust: review that catches blocking bugs, a guard that stops destructive shell commands, and a pull request that shows what was checked. gstack also tests its own skills against the same model running without them, and deletes the ones that lose. In its own evaluation from November 2026, the <code>/gstack-ship</code> review panel caught 78.9% of deliberately planted bugs, against 42.2% for a single plain review, at about 2.4 times the cost. (That&apos;s gstack measuring itself, and the README lists the caveats.)
        </p>

        <h3>Install</h3>
        <p>
          You need Claude Code, Git and <a href="https://bun.sh/" target="_blank" rel="noopener noreferrer">Bun</a> v1.4.2 or later. Either clone and run the setup script, or install it as a Claude Code plugin:
        </p>
        <div style={codeGap}>
          <CodeCard
            tabs={[
              { label: 'Terminal', code: gsInstallClone, lang: 'bash' },
              { label: 'Claude Code plugin', code: gsInstallPlugin, lang: 'bash' },
            ]}
          />
        </div>
        <p style={gap}>
          Know what setup changes before you run it. It links ten core skills into <code>~/.claude/skills/</code> and registers three <Tip id="hook" term="hooks">A hook is a small script Claude Code runs automatically at a set moment, for example before every shell command. gstack uses one to block destructive commands, whether or not the model remembers its instructions.</Tip> in <code>~/.claude/settings.json</code>: the destructive-command guard, a check that skills produced their required outputs, and a session cleanup. Each one has a flag to turn it off. On Codex CLI, run <code>./setup --host codex</code> and call skills with <code>$</code>, as in <code>$review</code>.
        </p>

        <h3>How you use it</h3>
        <p>
          The README&apos;s advice: try <code>/review</code> first, on a branch where you already have changes, and stop after four skills. You&apos;ll know quickly whether it suits you. The default install includes:
        </p>
        <CommandTable
          rows={[
            ['/review', 'Start here. Reads your diff for bugs that pass CI but break production, fixes the obvious ones, asks about the rest.'],
            ['/office-hours', 'Start here for a new idea. Pushes back on your framing and writes a design doc the other skills read.'],
            ['/autoplan', 'Runs the plan reviews that apply (CEO, design, engineering) and brings you only the judgement calls.'],
            ['/plan-eng-review', 'Locks architecture, data flow, edge cases and the test plan before code.'],
            ['/qa', 'Tests your site, API or CLI. Reproduces bugs, fixes the cause, adds a regression test and re-checks.'],
            ['/gstack-ship', 'Runs tests and the multi-reviewer panel, then opens a PR whose body shows what was checked.'],
            ['/careful', 'Warns before destructive commands. It’s on by default in Claude Code.'],
          ]}
        />

        <h3>In our project: check it before launch</h3>
        <p>The first version is built and the tests pass. Before real people use it, gstack checks it the way a careful reviewer and tester would.</p>
        <div style={codeGap}>
          <CodeCard code={gsWorkflow} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li><strong>/review</strong> reads the changes and looks for bugs that pass the tests but break once real people use the app. A likely catch here: if two people click <em>Sign up</em> for the last seat at the same moment, both get in, and the workshop ends up with 31 people. The test &ldquo;the 31st person can&apos;t sign up&rdquo; never sees this, because it sends one sign-up at a time.</li>
          <li><strong>/qa</strong> opens the app in a real browser and uses it like a visitor: it signs up, clicks the cancel link, and checks that the seat comes back. When it finds a bug, it fixes it and adds a test.</li>
          <li><strong>/gstack-ship</strong> runs the tests and the review panel again, and opens a pull request that lists every check it ran.</li>
        </ol>
        <p style={gap}>
          For a brand-new idea, gstack also has <code>/office-hours</code>, which questions the idea before you build anything. Here the idea is already settled, so we start at review.
        </p>

        <h3>Debugging with it</h3>
        <p>
          In gstack, debugging happens inside <code>/qa</code>: it reproduces a bug in a real browser, fixes the cause, adds a regression test and verifies again. There used to be a separate <code>/investigate</code> skill, but gstack removed it after a controlled evaluation found no measurable gain. That&apos;s the &ldquo;delete what loses&rdquo; rule in action. When gstack itself misbehaves, run its doctor, which costs nothing and prints a fix for each problem:
        </p>
        <div style={codeGap}>
          <CodeCard code={gsDoctor} lang="bash" />
        </div>

        <h3>Testing with it</h3>
        <p>
          <code>/plan-eng-review</code> fixes the test plan before code exists, <code>/qa</code> adds regression tests for the bugs it finds, and <code>/gstack-ship</code> runs the suite before opening the PR. The opt-in <code>/build-check</code> skill (in the <code>release</code> pack) runs typecheck, lint, build and the relevant tests, and keeps fixing and rerunning until they pass, or says why it couldn&apos;t verify.
        </p>

        <h3>Resources and links</h3>
        <Resources
          links={[
            ['garrytan/gstack on GitHub', 'https://github.com/garrytan/gstack'],
            ['Skills guide and opt-in packs', 'https://github.com/garrytan/gstack/blob/main/docs/skills.md'],
            ['Install and hook details', 'https://github.com/garrytan/gstack/blob/main/docs/install.md'],
            ['Troubleshooting', 'https://github.com/garrytan/gstack/blob/main/docs/troubleshooting.md'],
            ['gstack-evals: every evaluation, wins and losses', 'https://github.com/garrytan/gstack-evals'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'openspec',
    title: 'OpenSpec',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          OpenSpec, from Fission AI, is a lightweight take on spec-driven development, built for code that already exists. Each change gets its own folder holding a proposal, a design, a task list and <em>delta specs</em>: requirements that record only what this change adds, modifies or removes. When the change is finished, you archive it, and OpenSpec merges the delta into your project&apos;s living specs. It&apos;s MIT-licensed and works with more than 30 tools.
        </p>

        <h3>How it helps you</h3>
        <p>
          You and the agent agree on what to build before any code is written, but without rigid phase gates: you can update any document at any time. Because each change records only its difference, you never have to write a spec for your whole existing system first. Over time, the specs folder grows into an accurate description of how the app behaves. That&apos;s why community comparisons of the two tend to recommend OpenSpec for <Tip id="brownfield" term="brownfield">Brownfield work means changing a codebase that already exists and has history. Greenfield means starting from an empty repository.</Tip> work and Spec Kit for greenfield.
        </p>

        <h3>Install</h3>
        <div style={codeGap}>
          <CodeCard
            tabs={[
              { label: 'macOS / Linux', code: osInstallCurl, lang: 'bash' },
              { label: 'npm', code: osInstallNpm, lang: 'bash' },
              { label: 'Homebrew', code: osInstallBrew, lang: 'bash' },
            ]}
          />
        </div>
        <p style={gap}>The npm route needs Node.js 22.20 or later. Then initialise your project; <code>init</code> asks which coding tools you use and installs the matching commands:</p>
        <div style={codeGap}>
          <CodeCard code={osInit} lang="bash" />
        </div>

        <h3>How you use it</h3>
        <p>
          In OpenSpec 2.0 the commands are skills: in Claude Code you type <code>/openspec-propose</code> and so on, while Codex uses <code>$openspec-propose</code>. (Older guides show 1.x commands such as <code>/opsx:propose</code>; the upgrade guide maps each one to its skill.) The default set is small:
        </p>
        <CommandTable
          rows={[
            ['/openspec-explore', 'A no-stakes thinking partner: reads your code and weighs options before anything is written.'],
            ['/openspec-propose <name>', 'Creates the change folder with proposal, specs, design and tasks in one step.'],
            ['/openspec-apply-change', 'Implements the tasks.'],
            ['/openspec-update-change', 'Revises the planning documents and keeps them consistent.'],
            ['/openspec-archive-change', 'Archives a finished change and merges its delta into the living specs.'],
            ['openspec validate', 'Terminal command. Checks specs and changes for structural problems.'],
          ]}
        />
        <p style={gap}>
          Extra skills such as <code>/openspec-verify-change</code> and a guided <code>/openspec-onboard</code> tutorial come with the expanded profile. Run <code>openspec config profile</code>, pick them, then run <code>openspec update</code>.
        </p>

        <h3>In our project: add a waiting list after launch</h3>
        <p>The app is live, and the first workshop filled up in a day. People who missed out asked for a waiting list. That&apos;s a change to an app that already works, which is what OpenSpec is built for.</p>
        <div style={codeGap}>
          <CodeCard code={osWorkflow} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li><strong>Explore</strong> reads the existing code and explains what happens today when the workshop is full and when someone cancels.</li>
          <li><strong>Propose</strong> creates <code>openspec/changes/add-waiting-list/</code> with <code>proposal.md</code>, <code>specs/</code>, <code>tasks.md</code> and, when the change needs one, <code>design.md</code>. Read the spec now, while changing it is easy. The two headings matter: <code>MODIFIED</code> marks behaviour that already exists and is changing, and <code>ADDED</code> marks something new.</li>
        </ol>
        <div style={codeGap}>
          <CodeCard code={osSpec} lang="markdown" file="specs/signups/spec.md" />
        </div>
        <ol className="bullet-list" start={3} style={gap}>
          <li><strong>Apply</strong> works through <code>tasks.md</code> and ticks each task off.</li>
          <li><strong>Archive</strong> moves the change into <code>openspec/changes/archive/</code> and folds both requirements into your main specs. The next change starts from an accurate description of how the app behaves.</li>
        </ol>

        <h3>Debugging with it</h3>
        <p>
          OpenSpec has no dedicated bug-hunting command for your code. What it gives you instead is a precise statement of expected behaviour. When a freed seat doesn&apos;t go to the first person on the waiting list, the scenario above says exactly what should have happened, so you or the agent can check against it. For problems with the planning documents themselves, run <code>openspec validate</code>, which names the file and the issue. If the agent produced wrong or incomplete documents, its troubleshooting guide suggests adding your stack and conventions to <code>openspec/config.yaml</code>, or creating documents one at a time with the expanded <code>/openspec-continue-change</code>.
        </p>

        <h3>Testing with it</h3>
        <p>
          Each scenario&apos;s WHEN and THEN lines map almost directly onto a test case, so ask the agent to turn them into tests during <code>/openspec-apply-change</code>. The expanded <code>/openspec-verify-change</code> checks whether the code is complete, correct and coherent with the change&apos;s documents. In CI, these commands keep the specs honest:
        </p>
        <div style={codeGap}>
          <CodeCard code={osValidate} lang="bash" />
        </div>

        <h3>Resources and links</h3>
        <Resources
          links={[
            ['Fission-AI/OpenSpec on GitHub', 'https://github.com/Fission-AI/OpenSpec'],
            ['OpenSpec documentation', 'https://openspec.dev/docs'],
            ['Quickstart: your first change', 'https://openspec.dev/docs/quickstart'],
            ['CLI reference', 'https://openspec.dev/docs/cli'],
            ['Supported tools and command syntax', 'https://openspec.dev/docs/supported-tools'],
            ['Upgrading from 1.x (/opsx: commands)', 'https://openspec.dev/docs/upgrade-to-2'],
          ]}
        />
      </>
    ),
  },
  {
    id: 'bmad',
    title: 'BMAD-METHOD',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          BMAD-METHOD (now usually called BMad Method) gives your agent a virtual agile team. There&apos;s a business analyst (Mary), a product manager (John), a product owner (Sofia), a UX designer (Sally), an architect (Winston) and a developer (Amelia). Each is a specialist <em>agent persona</em>: a set of instructions that makes the AI play that role. A coordinating agent called <code>bmad</code> acts as your chief of staff and tells you what to run next. The README says it&apos;s MIT-licensed, and &ldquo;BMad&rdquo; is a trademark of BMad Code, LLC.
        </p>

        <h3>How it helps you</h3>
        <p>
          Coding assistants tend to turn unstated assumptions into code. BMad makes those decisions explicit and stores them where every later session reads them: in the <em>ticket</em>, which works as the spec at each level (initiative, epic, story). The process sizes itself to the work. A small change goes straight to a single build step, while a large feature gets a requirements document, UX, architecture and stories with acceptance criteria. Work moves through four activities: clarify, plan, build and verify, and learn and adjust.
        </p>

        <h3>Install</h3>
        <p>
          You need an agent that supports skills (such as Claude Code, Codex or Cursor), <a href="https://docs.astral.sh/uv/" target="_blank" rel="noopener noreferrer">uv</a>, Node.js 22 or later, and Git. Run the official installer in your project, or install it as a Claude Code plugin:
        </p>
        <div style={codeGap}>
          <CodeCard
            tabs={[
              { label: 'Interactive', code: bmInstallNpx, lang: 'bash' },
              { label: 'Headless (CI)', code: bmInstallHeadless, lang: 'bash' },
              { label: 'Claude Code plugin', code: bmInstallPlugin, lang: 'bash' },
            ]}
          />
        </div>
        <p style={gap}>
          Then open Claude Code in the project and type <code>/bmad setup</code>. One caution: version 7 is current, and the older v6.12 line is frozen apart from bug fixes. If you&apos;re upgrading from v6, back up <code>_bmad/</code> and <code>_bmad-output/</code> first.
        </p>

        <h3>How you use it</h3>
        <p>
          You can talk to any agent in plain words, and if you&apos;re unsure, ask <code>bmad</code> &ldquo;what&apos;s next?&rdquo;. These are the skills a beginner reaches for first:
        </p>
        <CommandTable
          head={['Skill', 'What it does']}
          rows={[
            ['/bmad', 'Your guide: setup, status, help, and which skill or route to use next.'],
            ['/bmad-project-context', 'Studies an existing repo and writes AGENTS.md and CLAUDE.md so agents follow its conventions.'],
            ['/bmad-build', 'Builds one clear change: asks questions, proposes a plan, writes code and tests, reviews its own work.'],
            ['/bmad-agent-po', 'Sofia, the product owner. Turns an idea or requirements doc into ordered stories with acceptance criteria.'],
            ['/bmad-agent-architect', 'Winston. Settles shared technical decisions and reviews security.'],
            ['/bmad-code-review', 'Runs an independent code review.'],
            ['/bmad-walkthrough', 'Walks you through unfamiliar code.'],
            ['/bmad-qa-generate-e2e-tests', 'Adds end-to-end tests.'],
          ]}
        />

        <h3>In our project: grow it for other groups</h3>
        <p>A few months later, other meetup groups in the city ask to use the app for their own workshops. That&apos;s no longer one feature. It raises product questions (is it free for everyone?), design questions (how does a new group set itself up?) and technical ones (how do you keep each group&apos;s sign-ups separate?). BMAD&apos;s team of roles is built for work this size.</p>
        <div style={codeGap}>
          <CodeCard code={bmWorkflow} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li><strong>/bmad setup</strong> prepares the project, and <strong>/bmad-project-context</strong> writes <code>AGENTS.md</code> and <code>CLAUDE.md</code> so every agent follows the app&apos;s existing conventions. It never commits them for you, so check <code>git status</code> and commit them yourself.</li>
          <li>Asking <strong>bmad</strong> which route fits gets you the smallest one that works. A change this big will likely go through planning first: a requirements document, design and architecture decisions, then stories.</li>
          <li><strong>Sofia</strong>, the product owner, slices the work into ordered stories with acceptance criteria: a page for each group, organiser logins for each group, and one list of every upcoming workshop. <strong>Winston</strong>, the architect, settles the decisions every story depends on, such as how each group&apos;s sign-ups are kept apart, and reviews security.</li>
          <li><strong>/bmad-build</strong> then takes one story at a time: it asks the open questions, proposes a plan for your approval, writes the code and tests, and reviews its own work.</li>
          <li>Each build stops at <code>built</code>. Only you mark a story <em>done</em>. Run <strong>/bmad-code-review</strong> for a second, independent read before you do.</li>
        </ol>

        <h3>Debugging with it</h3>
        <p>
          A story can be a bug, so a defect gets the same ticket-and-build treatment as a feature. Several skills help you find the cause. <code>/bmad-walkthrough</code> explains code you don&apos;t know. <code>bmad-deep-recon</code> gives a cited, factual account of how a critical path works, which is useful when nobody remembers. You can also ask <code>/bmad Explain what bmad-build just did.</code> after any run. If a story turns out blocked, or the requirements change mid-build, the <em>learn and adjust</em> activity routes it back to planning instead of patching around it.
        </p>

        <h3>Testing with it</h3>
        <p>
          <code>bmad-build</code> writes tests alongside the code and verifies its work before showing you the result, and <code>/bmad-qa-generate-e2e-tests</code> adds end-to-end coverage. For a more formal approach, the optional Test Architect module adds Murat, who guides risk-based test strategy, test framework setup and release-gate decisions:
        </p>
        <div style={codeGap}>
          <CodeCard code={bmTea} lang="bash" />
        </div>

        <h3>Resources and links</h3>
        <Resources
          links={[
            ['bmad-code-org/BMAD-METHOD on GitHub', 'https://github.com/bmad-code-org/BMAD-METHOD'],
            ['BMad documentation', 'https://docs.bmad-method.org/'],
            ['How BMad Works', 'https://docs.bmad-method.org/start/how-bmad-works/'],
            ['Build Your First Change', 'https://docs.bmad-method.org/start/build-your-first-change/'],
            ['Start in an Existing Codebase', 'https://docs.bmad-method.org/existing-codebases/start-in-an-existing-codebase/'],
            ['BMad Code on YouTube', 'https://youtube.com/@BMadCode', 'tutorials'],
          ]}
        />
      </>
    ),
  },
];

/* ─────────────────────────────────────────────
   Contents sidebar
───────────────────────────────────────────── */

const tocGroups = [
  { id: 'why-process', label: 'Why your agent needs a process' },
  { id: 'four-families', label: 'Four families, six frameworks' },
  { id: 'the-feature', label: 'The project we\u2019ll follow' },
  { id: 'the-six', label: 'The six frameworks, one tab each' },
  { id: 'which-first', label: 'Which one should you start with?' },
];

/* ─────────────────────────────────────────────
   Article
───────────────────────────────────────────── */

export function AgenticCodingFrameworksArticle() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef([]);

  // Left/Right arrow keys move between tabs, as in a standard tab list
  const handleKeyDown = (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    const next = (active + step + frameworks.length) % frameworks.length;
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <>
      <ArticleToc groups={tocGroups} />

      <p className="article-lead">
        Most developers now use an AI coding assistant, whether that&apos;s Claude Code, Copilot or ChatGPT, and these tools have become genuinely good at writing code. The harder part is everything around the code: deciding exactly what to build, writing the tests, and checking the work before it ships. Left to itself, an agent makes those calls on its own, and it usually doesn&apos;t tell you it made them.
      </p>
      <p style={{ marginTop: '1rem' }}>
        An agentic coding framework deals with exactly that. Simply put, it&apos;s a layer of instructions, specialised agents and workflows that you install on top of the coding agent you already use (Claude Code, Codex, Cursor and others), so the agent plans, tests and reviews the way a disciplined team would. This post introduces six of them. To keep things concrete, it follows one small project from idea to launch, a sign-up app for a community workshop, and gives each framework the part of the job it&apos;s built for.
      </p>

      <section className="article-panel">
        <h2 id="why-process">Why your agent needs a process</h2>
        <p>
          Every developer using an AI agent runs into the same trade-off. Give it a loose prompt and you get speed, but the agent also makes decisions without telling you. Give it a heavy process and you get predictability, but you pay in time and paperwork.
        </p>
        <p style={gap}>
          The usual fixes each solve one side and bring the other back. A long, careful prompt makes one session predictable. The catch is that you have to write it again next time, and the agent forgets it as the session grows. A rules file such as <code>CLAUDE.md</code> fixes the forgetting, because the agent reads it every session. The catch there is that it states rules without enforcing an order: nothing makes the agent write the test <em>before</em> the code, or stop and ask before it guesses.
        </p>
        <p style={gap}>
          A framework packages the order itself. It decides which step comes first, what gets written down, and when the agent must stop and check with you. Then it makes that happen every time, without you retyping it. In practice, &ldquo;build the sign-up form&rdquo; stops being one prompt and becomes a short, repeatable routine: agree what to build, plan it, build it test-first, check it, ship it. The six frameworks below disagree mainly on how much of that routine to write down, and who (or what) enforces it.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="four-families">Four families, six frameworks</h2>
        <p>
          The six fall into four families, and the family tells you most of what you need to know.
        </p>
        <ul className="bullet-list" style={gap}>
          <li><strong>Skills libraries</strong> (Superpowers, gstack) teach the agent disciplined habits. You keep talking to it normally, and the right routine switches on when the task calls for it.</li>
          <li><strong>Spec-driven toolkits</strong> (Spec Kit, OpenSpec) make the agent write a specification, a plain document saying what the feature must do, before any code. You review the document instead of discovering decisions in the code.</li>
          <li><strong>The agent team</strong> (BMAD-METHOD) gives the agent a cast of specialist roles, from analyst to developer, that hand work to one another as a real team would.</li>
          <li><strong>Context engineering</strong> (GSD) keeps the agent&apos;s memory clean across long builds, so quality doesn&apos;t sag halfway through a big feature.</li>
        </ul>
        <p style={gap}>
          I chose these six by comparing four independent research reports on agentic coding frameworks; these are the six they agreed on most. The table shows what working with each one feels like day to day; the tabs below cover each in detail.
        </p>
        <div className="table-wrap" style={{ marginTop: '1.25rem' }}>
          <table>
            <thead>
              <tr>
                <th>Framework</th>
                <th>Family</th>
                <th>How you drive it</th>
                <th>Setup effort</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Superpowers</strong></td><td>Skills library</td><td>Plain chat; skills switch on by themselves</td><td>One plugin command</td></tr>
              <tr><td><strong>gstack</strong></td><td>Skills library</td><td>Slash commands such as <code>/review</code> and <code>/qa</code></td><td>Clone and run a setup script (needs Bun)</td></tr>
              <tr><td><strong>Spec Kit</strong></td><td>Spec-driven</td><td>One <code>/speckit-*</code> skill per step, in order</td><td>A Python CLI plus <code>specify init</code></td></tr>
              <tr><td><strong>OpenSpec</strong></td><td>Spec-driven</td><td>A few <code>/openspec-*</code> skills per change</td><td>A CLI plus <code>openspec init</code></td></tr>
              <tr><td><strong>BMAD-METHOD</strong></td><td>Agent team</td><td>Talk to role agents, or ask <code>/bmad</code> what&apos;s next</td><td>An npx installer or plugin, then <code>/bmad setup</code></td></tr>
              <tr><td><strong>GSD</strong></td><td>Context engineering</td><td><code>/gsd-*</code> commands with a phase number</td><td>One npx installer</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="article-panel">
        <h2 id="the-feature">The project we&apos;ll follow: a workshop sign-up app</h2>
        <p>
          Instead of building one small feature six times, this post follows one project from idea to launch and gives each framework the part of the job it&apos;s built for. That way, each one gets a real problem to solve.
        </p>
        <p style={gap}>
          Here&apos;s the project. A local coding group runs a free workshop every month, with 30 seats. Right now they track sign-ups in a spreadsheet and send emails by hand. They want a simple web app: people see the next workshop, sign up with their name and email, and get a confirmation email. Organisers see who&apos;s coming. Here&apos;s who does what:
        </p>
        <div className="table-wrap" style={{ marginTop: '1.25rem' }}>
          <table>
            <thead>
              <tr>
                <th>Step</th>
                <th>Framework</th>
                <th>Why this one</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1. Plan the first version</td><td><strong>Spec Kit</strong></td><td>Writes the plan down before any code, plus rules for the whole project, like &ldquo;never give out more seats than there are&rdquo;</td></tr>
              <tr><td>2. Build the sign-up form</td><td><strong>Superpowers</strong></td><td>Builds the heart of the app carefully: small steps, each with its test written before the code</td></tr>
              <tr><td>3. Build the rest of the first version</td><td><strong>GSD</strong></td><td>An organiser page, a cancel link and a reminder email take several sessions; GSD keeps each one sharp</td></tr>
              <tr><td>4. Check it before launch</td><td><strong>gstack</strong></td><td>Reviews the code and uses the app in a real browser, catching bugs the tests miss</td></tr>
              <tr><td>5. Add a waiting list after launch</td><td><strong>OpenSpec</strong></td><td>Changes how an app that already works behaves, and records exactly what changed</td></tr>
              <tr><td>6. Grow it for other groups</td><td><strong>BMAD-METHOD</strong></td><td>A product-sized change with business, design and technical questions, handled by a team of AI roles</td></tr>
            </tbody>
          </table>
        </div>
        <p style={gap}>
          In real life you wouldn&apos;t use all six on one project. Most teams pick one or two. But following one project this way shows what each framework is for, and when you&apos;d reach for it.
        </p>
        <p style={gap}>
          Step 5 shows a risk every growing app faces: changing one feature can break another without anyone meaning to. The waiting list changes what happens when someone cancels, so one careless edit could stop cancelled seats from coming back at all. The frameworks guard against this in two ways. They make the agent run every test, not just the new ones, before it calls the work done, so a broken cancel link shows up as a failing test. And some keep a written record of how the app should behave, like OpenSpec&apos;s specs or Spec Kit&apos;s constitution, and check each change against it.
        </p>
        <p style={gap}>
          They won&apos;t catch everything. But they turn a surprise in production into a failing test on your own machine.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="the-six">The six frameworks, one tab each</h2>
        <p>
          Every tab follows the same order: what it is, how it helps, install, how you use it, the key commands, its step in the workshop project, then debugging, testing and links. So once you&apos;ve read one tab, you know where to look in the others. The commands come from each project&apos;s README and official docs as of December 2026; these projects move quickly, so check the linked docs before you install.
        </p>

        <div className="tab-card tab-card--six tab-card--wide" data-active={active} style={{ marginTop: '1.5rem' }}>
          <div className="tab-card__tabs" role="tablist" aria-label="Agentic coding frameworks">
            {frameworks.map((fw, index) => (
              <button
                key={fw.id}
                ref={(el) => (tabRefs.current[index] = el)}
                type="button"
                role="tab"
                id={`tab-${fw.id}`}
                aria-selected={active === index}
                aria-controls={`panel-${fw.id}`}
                tabIndex={active === index ? 0 : -1}
                className={`tab-card__tab${active === index ? ' is-active' : ''}`}
                onClick={() => setActive(index)}
                onKeyDown={handleKeyDown}
              >
                {fw.title}
              </button>
            ))}
          </div>

          {frameworks.map((fw, index) => (
            <div
              key={fw.id}
              role="tabpanel"
              id={`panel-${fw.id}`}
              aria-labelledby={`tab-${fw.id}`}
              hidden={active !== index}
              className="shadow-box tab-card__panel"
            >
              {fw.content}
            </div>
          ))}
        </div>
      </section>

      <section className="article-panel">
        <h2 id="which-first">Which one should you start with?</h2>
        <p>
          Start from the problem you have today, not the framework with the most features.
        </p>
        <ul className="bullet-list" style={gap}>
          <li><strong>You want better habits from your agent, with no new ceremony:</strong> Superpowers. One install, and the agent starts asking questions and writing tests first.</li>
          <li><strong>You&apos;re starting a new product and want every decision written down:</strong> Spec Kit, or BMAD-METHOD if you also want product-manager, UX and architect roles in the conversation.</li>
          <li><strong>You&apos;re changing a codebase that already exists:</strong> OpenSpec. Its delta specs describe only what each change touches.</li>
          <li><strong>Your long solo sessions drift and get worse as they go:</strong> GSD. Fresh subagents keep quality steady across a big build.</li>
          <li><strong>You already write the code and want stronger review and QA before it ships:</strong> gstack. Start with <code>/review</code> on a branch you have today.</li>
        </ul>
        <p style={gap}>
          One warning. These frameworks stack in some combinations: a spec-driven tool can decide <em>what</em> to build while a skills library shapes <em>how</em> the agent builds it. Running two full methodologies at once, say BMAD-METHOD and Spec Kit, usually just doubles the paperwork. Pick one process to own each step.
        </p>
        <p style={gap}>
          Go back to the workshop app. Spec Kit planned it, Superpowers built the sign-up form, GSD built the rest, gstack checked it before launch, OpenSpec added the waiting list, and BMAD-METHOD helped it grow. You won&apos;t need all six. Look at where your own project is today (planning, building, checking, changing or growing) and start with the one built for that step.
        </p>
      </section>
    </>
  );
}
