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
const spStart = `Some fans got charged twice at checkout. Find out why and fix it, with a test that proves the fix.`;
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
const skWorkflow = `/speckit-constitution Charge a fan once per order, never more than the total we showed them. Every change must pass the test suite.
/speckit-specify How Encore works out the price of an order. Every ticket has a normal price. A VIP ticket costs more. Paper tickets posted to the fan add a delivery fee. A discount code takes money off. The fan sees the total before paying and is charged exactly that.
/speckit-clarify
/speckit-plan Keep Encore's existing stack. Put every pricing rule in one module with its own tests.
/speckit-tasks
/speckit-analyze`;
const skBugInstall = `specify extension add bug`;
const skBug = `/speckit-bug-assess "A VIP ticket with a discount code costs more than the total shown at checkout." slug=vip-discount-total
/speckit-bug-fix slug=vip-discount-total
/speckit-bug-test slug=vip-discount-total`;

// BMAD-METHOD
const bmInstallNpx = `npx bmad-method`;
const bmInstallHeadless = `npx bmad-method install -m method -t claude-code -y`;
const bmInstallPlugin = `/plugin marketplace add bmad-code-org/bmad-plugins
/plugin install bmad-core-tools@bmad
/plugin install bmad-method@bmad`;
const bmWorkflow = `/bmad setup
/bmad-project-context
/bmad We want concert venues to sell their own tickets on Encore. Which route fits?
/bmad-agent-po
/bmad-agent-architect
/bmad-build the first story: a venue signs up
/bmad-code-review`;
const bmTea = `npx skills add bmad-code-org/bmad-method-test-architecture-enterprise --skill '*'`;

// GSD
const gsdInstall = `npx @opengsd/gsd-core@latest`;
const gsdWorkflow = `/gsd-onboard
/gsd-map-codebase
/gsd-new-project
/gsd-phase "VIP prices"
/gsd-phase "Delivery"
/gsd-phase "Discount codes"
/gsd-discuss-phase 3
/gsd-plan-phase 3
/gsd-execute-phase 3
/gsd-verify-work 3
/gsd-ship 3`;
const gsdDebug = `/gsd-debug "Discount codes apply twice on VIP orders"
/gsd-debug list
/gsd-debug continue discount-applies-twice`;

/* ─────────────────────────────────────────────
   The five tabs
───────────────────────────────────────────── */

const frameworks = [
  {
    id: 'superpowers',
    title: 'Superpowers',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          Superpowers is a collection of <Tip id="skill" term="skills">A skill is a set of written instructions the AI follows for one kind of job, usually saved as a <code>SKILL.md</code> file. Think of a recipe card: the AI only pulls it out when the job calls for it.</Tip>, plus a short set of starting instructions that tell the AI to use them. It comes from Jesse Vincent and his team at Prime Radiant, and it&apos;s free and open source (MIT licence). You don&apos;t ask for a skill by name. You just describe what you want, and the AI picks the skill that fits the job.
        </p>

        <h3>How it helps you</h3>
        <p>
          It makes the AI behave like a careful senior engineer. Before writing any code, the AI asks what you&apos;re really trying to do, so it doesn&apos;t guess. Then it shows you its design in short pieces you can actually read, and writes a plan made of small tasks, two to five minutes each. Small tasks are quick to check and easy to redo. While it builds, it follows strict <Tip id="tdd" term="test-driven development">Test-driven development (TDD) means writing a test first: a few lines of code that check one thing automatically, like &ldquo;the fan pays once&rdquo;. You watch the test fail, then write just enough code to make it pass. People call this loop red, green, refactor: the test fails (red), the code makes it pass (green), then you tidy the code (refactor).</Tip>, and it checks its own work before it tells you it&apos;s finished. Its README, the project&apos;s front-page instructions, says the AI often works on its own for a couple of hours and still follows the plan you agreed.
        </p>

        <h3>Install</h3>
        <p>In Claude Code, install it from Anthropic&apos;s official plugin marketplace, the built-in store for add-ons. The code card&apos;s other tabs show the same step for Cursor and Gemini CLI, and the README covers more than a dozen tools.</p>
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
          To check it worked, start a new chat and ask for something small, such as the request below. If the install worked, the AI starts asking you questions about the idea instead of jumping straight into code.
        </p>
        <div style={codeGap}>
          <CodeCard code={spCheck} lang="text" title="Claude Code" />
        </div>

        <h3>How you use it</h3>
        <p>
          You talk to the AI normally. Superpowers has no commands to learn. Each skill says when it should be used, and the AI looks for a matching skill before every task. These are the skills you&apos;ll meet first:
        </p>
        <CommandTable
          head={['Skill', 'When it switches on']}
          rows={[
            ['brainstorming', 'Before building anything. Asks questions until it understands what you want, then repeats it back so you can correct it.'],
            ['using-git-worktrees', 'After you approve the design. Makes a separate copy of the code to work in, so your main copy stays safe, and checks the existing tests pass.'],
            ['writing-plans', 'Once the design is agreed. Splits the work into small tasks, each saying exactly which files to change and how to check the result.'],
            ['subagent-driven-development', 'When you say go. Gives each task to a fresh copy of the AI, and checks its work before the next task starts.'],
            ['test-driven-development', 'While building. Makes the AI write each test before the code, and deletes any code written before its test.'],
            ['requesting-code-review', 'Between tasks. Checks the work against the plan. Serious problems stop the work until the AI fixes them.'],
            ['finishing-a-development-branch', 'When the tasks are done. Runs the tests, then offers to add the change to the main code, send it for review, keep it or throw it away.'],
          ]}
        />

        <h3>In our project: fix the double charge</h3>
        <p>First, there&apos;s a bug to fix: some fans got charged twice. And when money&apos;s involved, you really want to be careful, so Superpowers gets the first job. Open Encore in Claude Code and describe the problem in plain words:</p>
        <div style={codeGap}>
          <CodeCard code={spStart} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li>A bug report switches on the <strong>systematic-debugging</strong> skill. Its rule is simple: no fix until you&apos;ve found the real cause. The AI reads Encore&apos;s checkout code and its payment records, and works out what went wrong. Most likely, Encore asked the payment company for the money, didn&apos;t hear back fast enough, and asked again. So the fan got charged twice.</li>
          <li>Before it changes any code, the AI tells you the fix it has in mind: one charge per order, however many times Encore asks. It also asks about anything you haven&apos;t decided yet, such as what to do about the fans Encore has already charged twice.</li>
          <li>Once you agree, <strong>using-git-worktrees</strong> makes a separate copy of the code to work in, called a branch, so your main copy stays safe. It also checks that all the existing tests pass, so you know any later failure is new.</li>
          <li>A fresh <Tip id="subagent" term="subagent">A subagent is a second copy of the AI that starts with an empty memory, does one task and reports back. Because it starts with an empty memory, it isn&apos;t distracted by everything said earlier in the chat.</Tip> writes the test first: &ldquo;the same payment sent twice charges the fan only once&rdquo;. The test fails at first, because the bug is still there. Then the AI fixes the code, and the test passes.</li>
          <li><strong>verification-before-completion</strong> stops the AI from calling the bug fixed until it can show you that passing test. Then <strong>finishing-a-development-branch</strong> runs every test and asks what to do with the change: add it to the main copy of the app (that&apos;s called merging), send it for review, keep it for later, or throw it away.</li>
        </ol>

        <h3>Debugging with it</h3>
        <p>
          When a test fails or something behaves oddly, the <strong>systematic-debugging</strong> skill switches on. Its rule is simple: no fix until you&apos;ve found the real cause. It works through four stages in order: find the cause, look for patterns, make a guess and test it, and only then write the fix. A second skill, <strong>verification-before-completion</strong>, stops the AI from saying a bug is fixed until it can show proof.
        </p>
        <p style={gap}>If Superpowers itself misbehaves (a skill switches on when it shouldn&apos;t, or the AI ignores its plan), ask:</p>
        <div style={codeGap}>
          <CodeCard code={spDiagnose} lang="text" title="Claude Code" />
        </div>
        <p style={gap}>That runs the <strong>diagnosing-superpowers</strong> skill, which reads back through the chat and tells you what went wrong, pointing to the exact lines.</p>

        <h3>Testing with it</h3>
        <p>
          Testing is the main part of Superpowers, not an extra. For every task, the <strong>test-driven-development</strong> skill makes the AI write a test, watch it fail, write just enough code, and watch the test pass. Before the change is kept, <strong>finishing-a-development-branch</strong> runs all the tests again. In our example, the check &ldquo;the same payment sent twice charges the fan only once&rdquo; exists before the fix does. It stays in the app afterwards, so the double charge can&apos;t come back without anyone noticing.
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
    id: 'spec-kit',
    title: 'Spec Kit',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          Spec Kit is GitHub&apos;s free, open-source toolkit (MIT licence) for <Tip id="sdd" term="spec-driven development">Spec-driven development means writing down what the software must do, in plain words, before any code exists. That document is the spec, short for specification. The plan, the to-do list and the code all come from it, so the spec, not an old chat, is where you look to see what was decided.</Tip>. It has two parts. The first is a small program called <code>specify</code> that you run in the terminal, the window where you type commands to your computer, to set up your project. The second is a set of skills you use in your AI&apos;s chat. It works with dozens of AI coding tools.
        </p>

        <h3>How it helps you</h3>
        <p>
          Every change gets three documents before anyone writes code: a spec saying what to build, a plan saying how, and a to-do list. So you check the decisions while they&apos;re still easy to change. Your project&apos;s ground rules, the ones you must never break, live in a file called the <em>constitution</em>, and Spec Kit checks everything you do after that against those rules. Optional checks catch vague requirements early. The downside is the effort. Reports that compare these tools call it the most thorough spec-driven tool, and also the most work, with the most steps.
        </p>

        <h3>Install</h3>
        <p>
          You need Python 3.11 or later and <a href="https://github.github.io/spec-kit/install/uv.html" target="_blank" rel="noopener noreferrer">uv</a>, a tool that installs Python programs. Install Spec Kit&apos;s <code>specify</code> program once:
        </p>
        <div style={codeGap}>
          <CodeCard code={skInstall} lang="bash" />
        </div>
        <p style={gap}>Then set up your project. For an app that already exists, save a snapshot of your code first (that&apos;s the <code>git commit</code> line), because <code>--force</code> may replace some files Spec Kit uses:</p>
        <div style={codeGap}>
          <CodeCard
            tabs={[
              { label: 'Existing project', code: skInitExisting, lang: 'bash' },
              { label: 'New project', code: skInitNew, lang: 'bash' },
            ]}
          />
        </div>
        <p style={gap}>
          <code>claude</code> tells Spec Kit you&apos;re using Claude Code. It puts its skills in the <code>.claude/skills/</code> folder, and you use them by typing <code>/speckit-specify</code> and so on. Other AI tools use their own name and typing style, listed in the docs.
        </p>

        <h3>How you use it</h3>
        <p>
          Type the skills into your AI&apos;s chat, not the terminal, one at a time, and read each result before moving on. You write the constitution once per project, and repeat the rest for each change.
        </p>
        <CommandTable
          rows={[
            ['/speckit-constitution', 'Writes the project rules. Spec Kit checks every later step against them.'],
            ['/speckit-specify', 'Writes the spec: what to build and why, without choosing any technology yet.'],
            ['/speckit-clarify', 'Optional check. Asks up to five questions about gaps and adds your answers to the spec.'],
            ['/speckit-plan', 'Turns the spec into a plan for how to build it. This is where you name your tools and limits.'],
            ['/speckit-checklist', 'Optional check. Tests the requirements themselves, to make sure they are clear and complete.'],
            ['/speckit-tasks', 'Turns the plan into a to-do list, in the order things need to happen.'],
            ['/speckit-analyze', 'Optional check. Reads the spec, plan and to-do list and makes sure they agree, without changing anything.'],
            ['/speckit-implement', 'Works through the to-do list in order.'],
            ['/speckit-converge', 'Compares the finished code with the spec and adds anything missing to the to-do list.'],
          ]}
        />

        <h3>In our project: write down the price rules</h3>
        <p>The double charge is fixed, but it showed us something worrying: nobody ever wrote down how Encore is supposed to work out a price. The rules only exist inside the code. Spec Kit gets the job of writing them down. Encore already exists, so set Spec Kit up with the existing-project command above.</p>
        <div style={codeGap}>
          <CodeCard code={skWorkflow} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li>The <strong>constitution</strong> lists the rules the whole project must always keep. For Encore: charge a fan only once per order, never charge more than the total they were shown, and every change must pass the tests. The bug we just fixed broke that first rule. Spec Kit checks every later change against these rules, including the venue feature at the end.</li>
          <li>The <strong>spec</strong> describes, in plain words, how Encore works out a price: the normal price, the extra for VIP tickets, the delivery fee for paper tickets, discount codes, and a total the fan sees before paying.</li>
          <li><strong>/speckit-clarify</strong> asks about things you forgot. Does the discount come off before or after the VIP price? Can a fan use two discount codes? Each answer changes what a fan pays, so it goes into the spec.</li>
          <li><strong>/speckit-plan</strong> decides how to build it, <strong>/speckit-tasks</strong> turns the plan into a to-do list in the right order, and <strong>/speckit-analyze</strong> double-checks that the spec, the plan and the to-do list all agree.</li>
        </ol>
        <p style={gap}>
          Spec Kit could do the building too, with <code>/speckit-implement</code>. Here, the next framework does it, so each one gets the job it&apos;s best at.
        </p>

        <h3>Debugging with it</h3>
        <p>
          Spec Kit has a separate bug-fixing add-on. It finds the cause, fixes it, then checks that the original problem has really gone, and it works even if you never wrote a spec. Install it from the terminal, then use its three skills in the chat:
        </p>
        <div style={codeGap}>
          <CodeCard code={skBugInstall} lang="bash" />
        </div>
        <div style={codeGap}>
          <CodeCard code={skBug} lang="text" title="Claude Code" />
        </div>
        <p style={gap}>
          Its reports go in the <code>.specify/bugs/vip-discount-total/</code> folder. The final result is <code>verified</code>, <code>partial</code> or <code>failed</code>, and only <code>verified</code> means the fix worked.
        </p>

        <h3>Testing with it</h3>
        <p>
          Put your testing rule in the constitution (for example, &ldquo;always write the test before the code&rdquo;), and Spec Kit checks every plan against it. When you ask for tests, <code>/speckit-tasks</code> adds test tasks next to the work they check. <code>/speckit-checklist</code> tests the requirements before any code exists, and <code>/speckit-converge</code> checks the finished code against the spec, the plan and the to-do list.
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
    id: 'gsd',
    title: 'GSD',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          GSD (it started out as &ldquo;Get Shit Done&rdquo;, created by TÂCHES) is a small tool for <em>context engineering</em>: deciding what goes into the AI&apos;s working memory and what stays out. It also writes specs, like Spec Kit, and takes each piece of work all the way from planning to release. A warning before you install: on 31 May 2026 its makers stopped updating the original version, <code>gsd-build/get-shit-done</code>. The work continues as <strong>GSD Core</strong>, at <code>open-gsd/gsd-core</code>, and that&apos;s the one to use. It&apos;s free and open source (MIT licence), and runs on Claude Code, Codex, Copilot, Cursor and others.
        </p>

        <h3>How it helps you</h3>
        <p>
          GSD is built to stop <Tip id="context-rot" term="context rot">Context rot is the slow drop in quality as a long chat fills up the AI&apos;s working memory, the fixed amount of text it can hold in mind at once. Early instructions get pushed out, and the AI starts forgetting what you decided.</Tip>. It keeps your main chat short, and hands the big research, planning and coding jobs to fresh copies of the AI that each start with an empty memory, do one job and report back. Every decision and every step of progress goes into files, such as <code>STATE.md</code> and <code>CONTEXT.md</code>, so nothing is lost when you close the chat. Each chunk of work, which GSD calls a phase, goes through the same five steps: discuss, plan, execute (build it), verify (check it) and ship (send it off for release).
        </p>

        <h3>Install</h3>
        <p>You need Node.js 24 or later, npm 10 or later, Git, and an AI tool such as Claude Code. The installer asks which AI tool you use, and whether to install GSD for all your projects or just this one:</p>
        <div style={codeGap}>
          <CodeCard code={gsdInstall} lang="bash" />
        </div>
        <p style={gap}>
          Use the installer rather than copying files by hand. The README says that&apos;s needed for GSD to work across different AI tools. Then start with <code>/gsd-new-project</code> for a brand-new project, or <code>/gsd-onboard</code> for one that already exists.
        </p>

        <h3>How you use it</h3>
        <p>Most commands take a phase number. If you lose track, <code>/gsd-next</code> looks at where your project is and suggests the next command.</p>
        <CommandTable
          rows={[
            ['/gsd-onboard', 'For an existing project. Checks where things stand and walks you through getting it ready for GSD.'],
            ['/gsd-map-codebase', 'Reads through an existing project\'s code and saves what it finds in .planning/codebase/.'],
            ['/gsd-new-project', 'Sets up the project plan in the .planning/ folder: the requirements, the roadmap and STATE.md.'],
            ['/gsd-phase "…"', 'Adds a chunk of work (a phase) to the project plan.'],
            ['/gsd-discuss-phase N', 'Records your decisions before it plans anything.'],
            ['/gsd-plan-phase N', 'Researches and plans the phase, and makes sure each plan is small enough for a fresh copy of the AI.'],
            ['/gsd-execute-phase N', 'Builds the plans with several fresh copies of the AI working side by side, saving progress as it goes.'],
            ['/gsd-verify-work N', 'Walks you through what it built, and works out what went wrong if something fails.'],
            ['/gsd-ship N', 'Sends the change for review as a pull request, with a description written from the planning files.'],
            ['/gsd-quick', "Runs a small one-off job with GSD's safeguards but fewer steps."],
            ['/gsd-next', 'Works out where you are and runs the right next command.'],
          ]}
        />

        <h3>In our project: update checkout to follow the rules</h3>
        <p>Now the price rules are written down, but Encore&apos;s code doesn&apos;t fully follow them yet. Fixing that takes a few weeks, over lots of separate chats. That&apos;s exactly the kind of job GSD helps with.</p>
        <div style={codeGap}>
          <CodeCard code={gsdWorkflow} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li><strong>/gsd-onboard</strong> checks where Encore stands. <strong>/gsd-map-codebase</strong> reads through Encore&apos;s code, and <strong>/gsd-new-project</strong> sets up GSD&apos;s planning files, with our new spec as the starting point. Run <code>/gsd-onboard</code> once more afterwards, and it writes a short summary.</li>
          <li><strong>/gsd-phase</strong>, run three times, splits the work into three chunks, one for each price rule: VIP prices, delivery and discount codes. GSD calls each chunk a phase and gives it a number; here, we&apos;ll say they became phases 3, 4 and 5.</li>
          <li>Each phase goes through the same steps. In <strong>discuss</strong>, the AI asks you questions. In <strong>plan</strong>, it plans the work. In <strong>execute</strong>, fresh copies of the AI build it. The code card shows phase 3; repeat the steps for 4 and 5, or let <code>/gsd-next</code> tell you what comes next.</li>
          <li>In <strong>verify</strong>, the AI shows you what it built and asks whether it works. Answer <code>yes</code>, or describe the problem in your own words.</li>
          <li><strong>Ship</strong> sends the change off as a pull request: a proposed change that a person looks over before it goes into the real app. For this, you need <code>gh</code>, GitHub&apos;s tool for the terminal, installed and signed in, plus a small tool called <code>jq</code>.</li>
        </ol>
        <p style={gap}>
          Because GSD writes decisions and progress into files, you can close the chat between phases and lose nothing. The last phase gets the same care as the first, because the AI doesn&apos;t have to remember a long, messy chat. It just reads the decisions it wrote down.
        </p>

        <h3>Debugging with it</h3>
        <p>
          <code>/gsd-debug</code> starts a bug hunt that GSD remembers across chats. It writes down each guess, the evidence found and what&apos;s been ruled out, so you can stop and carry on later.
        </p>
        <div style={codeGap}>
          <CodeCard code={gsdDebug} lang="text" title="Claude Code" />
        </div>
        <p style={gap}>
          Add <code>--diagnose</code> to stop once it finds the cause, without fixing anything. Checking your work also hunts bugs for you: when a check fails, GSD gives each problem to a fresh copy of the AI, which writes a plan to fix it. Then GSD suggests <code>/gsd-execute-phase 3 --gaps-only</code> to apply the fixes. If GSD itself gets confused, <code>/gsd-health --repair</code> checks and repairs its <code>.planning/</code> folder, and <code>/gsd-forensics</code> writes a report on what went wrong in a failed run.
        </p>

        <h3>Testing with it</h3>
        <p>
          <code>/gsd-verify-work</code> walks you through what GSD built, so you can confirm it does what you wanted. GSD ticks off anything that passing tests already prove, so it only asks about the things that need a person&apos;s judgement. Add <code>--tdd</code> to <code>/gsd-execute-phase</code> to make the AI write each test before the code, and run <code>/gsd-add-tests 3</code> to add tests to a finished phase.
        </p>

        <h3>Resources and links</h3>
        <Resources
          links={[
            ['open-gsd/gsd-core on GitHub', 'https://github.com/open-gsd/gsd-core', 'current home'],
            ['Your first project (tutorial)', 'https://github.com/open-gsd/gsd-core/blob/next/docs/tutorials/your-first-project.md'],
            ['Onboarding an existing codebase', 'https://github.com/open-gsd/gsd-core/blob/next/docs/tutorials/onboarding-an-existing-codebase.md'],
            ['Command reference', 'https://github.com/open-gsd/gsd-core/blob/next/docs/COMMANDS.md'],
            ['Recover and troubleshoot', 'https://github.com/open-gsd/gsd-core/blob/next/docs/how-to/recover-and-troubleshoot.md'],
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
          gstack is a set of <Tip id="slash" term="slash commands">A slash command is a shortcut you type in the AI&apos;s chat, starting with <code>/</code>, that runs a saved set of instructions. Typing <code>/review</code> is easier than writing a paragraph about how to review your changes.</Tip> that work like a small engineering team inside Claude Code. There&apos;s a partner who questions your idea, a reviewer who reads the code you changed looking for bugs, a tester who tries the app in a real web browser, and a release manager who sends the change off for review. Garry Tan, who runs Y Combinator, a well-known company that invests in startups, built it and uses it every day. It&apos;s free and open source (MIT licence).
        </p>

        <h3>How it helps you</h3>
        <p>
          Its focus is releasing code you can trust: a review that catches serious bugs, a guard that stops the AI from running commands that could delete or wreck things, and a review request that shows exactly what was checked. gstack also deletes any skill that doesn&apos;t do better than the AI on its own. In its own tests from November 2026, the review panel in <code>/gstack-ship</code> found almost twice as many hidden bugs as a single quick review (78.9% and 42.2%). Keep in mind, the gstack team ran those tests itself, on one AI model (Claude Opus 5.5), and nobody outside checked them. gstack also changed its default settings on 2 December 2026 and hasn&apos;t run the test again since.
        </p>

        <h3>Install</h3>
        <p>
          You need Claude Code, Git (the tool that tracks changes to code) and <a href="https://bun.sh/" target="_blank" rel="noopener noreferrer">Bun</a> version 1.4.2 or later. Either download gstack and run its setup script, or install it as a Claude Code plugin:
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
          Before you run setup, know what it changes. It adds ten core skills and an upgrade command to <code>~/.claude/skills/</code>, and switches on two <Tip id="hook" term="hooks">A hook is a small script Claude Code runs automatically at a set moment, for example before every command it runs. gstack uses one to block commands that could wreck your work, whether or not the AI remembers its instructions.</Tip> in <code>~/.claude/settings.json</code>: the guard against risky commands, and a clean-up at the end of each chat. You can turn either one off. A third hook, which checks that each skill finished its job, is optional: add <code>--skill-contracts</code> when you run setup. On Codex CLI, run <code>./setup --host codex</code> and start commands with <code>$</code> instead, as in <code>$review</code>.
        </p>

        <h3>How you use it</h3>
        <p>
          The README&apos;s advice: try <code>/review</code> first, on code you&apos;ve already changed, and stop after four skills. You&apos;ll know quickly whether gstack suits you. The standard install includes:
        </p>
        <CommandTable
          rows={[
            ['/review', 'Start here. Reads your changes for bugs that pass the tests but would break for real users, fixes the obvious ones, and asks about the rest.'],
            ['/office-hours', "Start here for a new idea. Asks hard questions about your idea and writes a design document the other skills read."],
            ['/autoplan', 'Runs the plan reviews that fit (business, design, developer experience, engineering) and only brings you the decisions that need you.'],
            ['/plan-eng-review', 'Decides the design, how data moves through the app, the tricky cases and the test plan before any code.'],
            ['/qa', "Tests your website, app or tool. Repeats each bug, fixes the cause, adds a test so it can't come back, and checks again."],
            ['/gstack-ship', 'Runs the tests and a panel of reviewers, then sends the change for review with a list of what was checked.'],
            ['/careful', "Warns before commands that could delete or wreck things. It's on by default in Claude Code."],
          ]}
        />

        <h3>In our project: check it before release</h3>
        <p>Encore&apos;s checkout now follows the rules, and all the tests pass. Before real fans use it to buy tickets, gstack checks it the way a careful reviewer and tester would.</p>
        <div style={codeGap}>
          <CodeCard code={gsWorkflow} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li><strong>/review</strong> reads the changes, looking for bugs that pass the tests but would still go wrong with real fans. For example, a fan uses two discount codes, and a VIP ticket ends up cheaper than a normal one. The tests missed it, because each test only tries one code.</li>
          <li><strong>/qa</strong> (short for quality assurance, which just means testing) opens Encore in a real browser and acts like a fan: it buys a ticket, cancels, and checks the refund is right. When it finds a bug, it fixes it and adds a test.</li>
          <li><strong>/gstack-ship</strong> runs all the tests and the review panel one more time, then sends the change off for review with a list of every check it ran.</li>
        </ol>
        <p style={gap}>
          For a brand-new idea, gstack also has <code>/office-hours</code>, which questions the idea before you build anything. Encore&apos;s idea is already settled, so we start with review.
        </p>

        <h3>Debugging with it</h3>
        <p>
          In gstack, bug hunting happens inside <code>/qa</code>: it repeats the bug in a real browser, fixes the cause, adds a test so the bug can&apos;t come back, and checks again. There used to be a separate <code>/investigate</code> skill, but gstack removed it after its tests showed it made little difference for most AI models. That&apos;s gstack&apos;s rule in action: delete any skill that doesn&apos;t help. When gstack itself misbehaves, run its doctor command, which checks your setup. It&apos;s free to run and prints a fix for each problem:
        </p>
        <div style={codeGap}>
          <CodeCard code={gsDoctor} lang="bash" />
        </div>

        <h3>Testing with it</h3>
        <p>
          <code>/plan-eng-review</code> decides the test plan before any code exists, <code>/qa</code> adds a test for each bug it finds, and <code>/gstack-ship</code> runs all the tests before sending the change for review. The optional <code>/build-check</code> skill (in the <code>release</code> pack) runs the project&apos;s automatic checks and the relevant tests, and keeps fixing and rerunning until they pass, or tells you why it couldn&apos;t.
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
    id: 'bmad',
    title: 'BMAD-METHOD',
    content: (
      <>
        <h3>What it is</h3>
        <p>
          BMAD-METHOD (now usually called BMad Method) gives your AI a whole team to work with. There&apos;s an analyst who does the research (Mary), a product manager (John), a product owner (Sofia), a designer (Sally), an architect (Winston) and a developer (Amelia). Each one is the same AI following instructions for one job, a bit like actors playing different parts. A coordinator called <code>bmad</code> tells you who to talk to next. Its README says it&apos;s free and open source (MIT licence), and &ldquo;BMad&rdquo; is a trademark of BMad Code, LLC.
        </p>

        <h3>How it helps you</h3>
        <p>
          AI coding tools tend to fill gaps with guesses, and the guesses end up in the code. BMad makes the AI talk those decisions through with you, then writes them down where every later chat reads them: in the <em>ticket</em>, a written description of one piece of work, which acts as the spec. It also adjusts to the size of the job. A small change goes straight to building. A big feature gets a requirements document, screen designs, technical decisions, and then small pieces of work called stories, each with a clear list of what &ldquo;done&rdquo; means. The work goes through four stages: first clarify, then plan, then build and verify (check the work), and finally learn and adjust.
        </p>

        <h3>Install</h3>
        <p>
          You need an AI tool that supports skills (such as Claude Code, Codex or Cursor), <a href="https://docs.astral.sh/uv/" target="_blank" rel="noopener noreferrer">uv</a>, Node.js 22 or later, and Git. Run the official installer in your project, or install BMAD as a Claude Code plugin:
        </p>
        <div style={codeGap}>
          <CodeCard
            tabs={[
              { label: 'Interactive', code: bmInstallNpx, lang: 'bash' },
              { label: 'No questions asked', code: bmInstallHeadless, lang: 'bash' },
              { label: 'Claude Code plugin', code: bmInstallPlugin, lang: 'bash' },
            ]}
          />
        </div>
        <p style={gap}>
          Then open Claude Code in the project and type <code>/bmad setup</code>. If you installed the plugin, type <code>/bmad-core-tools:bmad setup</code> instead, or just ask Claude to run BMad setup. One caution: version 7 is the current one, and the older version 6.12 only gets bug fixes now. If you&apos;re upgrading from version 6, back up the <code>_bmad/</code> and <code>_bmad-output/</code> folders first.
        </p>

        <h3>How you use it</h3>
        <p>
          You can talk to any role in plain words, and if you&apos;re unsure what to do, ask <code>bmad</code> &ldquo;what&apos;s next?&rdquo;. These are the skills a beginner uses first:
        </p>
        <CommandTable
          head={['Skill', 'What it does']}
          rows={[
            ['/bmad', 'Your guide: setup, progress, help, and which skill to use next.'],
            ['/bmad-project-context', 'Reads through an existing project and writes AGENTS.md, so every role follows how the app already works. If your AI tool reads CLAUDE.md, it adds a one-line pointer to AGENTS.md there.'],
            ['/bmad-build', 'Builds one clear change: asks questions, suggests a plan, writes the code and tests, and checks its own work.'],
            ['/bmad-agent-po', 'Sofia, the product owner. Turns an idea or a requirements document into small stories, in order, each with a list of what “done” means.'],
            ['/bmad-agent-architect', 'Winston, the architect. Makes the technical decisions everyone depends on, and checks security.'],
            ['/bmad-code-review', 'Runs a second, independent review of the code.'],
            ['/bmad-walkthrough', "Walks you through code you don't know."],
            ['/bmad-qa-generate-e2e-tests', 'Adds end-to-end tests, which try the whole app from start to finish like a real user.'],
          ]}
        />

        <h3>In our project: let venues sell their own tickets</h3>
        <p>A few months later, concert venues ask to sell their own tickets on Encore. That&apos;s no longer one small feature. Venues are a whole new kind of customer, with their own screens, prices and money. And it affects everything Encore already does, from prices to refunds. That raises business, design and technical questions. Every role in BMAD&apos;s team has real work to do here, and that&apos;s exactly the kind of job BMAD is good at.</p>
        <div style={codeGap}>
          <CodeCard code={bmWorkflow} lang="text" title="Claude Code" />
        </div>
        <ol className="bullet-list" style={gap}>
          <li><strong>/bmad setup</strong> prepares the project, and <strong>/bmad-project-context</strong> reads through Encore and writes <code>AGENTS.md</code>, a file that tells every role how the app already works. Claude Code reads <code>CLAUDE.md</code>, so it also adds a one-line pointer to <code>AGENTS.md</code> there. It doesn&apos;t save these changes into your project&apos;s history for you (that&apos;s called committing), so check <code>git status</code> and commit them yourself.</li>
          <li>When you ask <strong>bmad</strong> how to handle the change, it picks the fewest steps that will do the job. A change this big gets planned properly first, and <code>bmad</code> tells you which role to bring in at each stage.</li>
          <li><strong>Mary</strong>, the analyst, works out what venues need. <strong>John</strong>, the product manager, turns that into a list of requirements. <strong>Sally</strong>, the designer, sketches the venue&apos;s screens.</li>
          <li><strong>Winston</strong>, the architect, makes sure one venue can never see another venue&apos;s sales. <strong>Sofia</strong>, the product owner, then splits the work into small stories and puts them in order, like &ldquo;a venue signs up&rdquo; and &ldquo;a venue gets paid&rdquo;.</li>
          <li><strong>/bmad-build</strong> builds one story at a time, writes the tests, and checks its own work.</li>
          <li>It marks the work <code>built</code>, but only you can mark a story <em>done</em>. Run <strong>/bmad-code-review</strong> for a second, independent review before you do.</li>
        </ol>
        <p style={gap}>
          Notice how many roles one feature needed. For a bug fix, that would be too much. For a feature this big, it&apos;s exactly what you need.
        </p>

        <h3>Debugging with it</h3>
        <p>
          A story can be a bug, so you handle a bug the same way as a new feature: write a ticket, then build the fix. Several skills help you find the cause. <code>/bmad-walkthrough</code> explains code you don&apos;t know. <code>bmad-deep-recon</code> researches a question about your own code and writes a report that points to the exact lines and changes it found. That helps when nobody on the team remembers how something works. You can also ask <code>/bmad Explain what bmad-build just did.</code> after any run. If a story gets stuck, or the requirements change halfway through, the <em>learn and adjust</em> activity sends it back to planning instead of covering up the problem with quick fixes.
        </p>

        <h3>Testing with it</h3>
        <p>
          <code>bmad-build</code> writes tests alongside the code and checks its work before showing you the result, and <code>/bmad-qa-generate-e2e-tests</code> adds tests that try the whole app from start to finish. For a more thorough approach, the optional Test Architect add-on brings in Murat, who helps you decide what to test first based on risk, set up your testing tools, and decide when a release is ready:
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
  { id: 'why-process', label: 'Why your AI needs a process' },
  { id: 'four-families', label: 'Four families, five frameworks' },
  { id: 'the-feature', label: 'The app we\u2019ll follow' },
  { id: 'the-five', label: 'The five frameworks, one tab each' },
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
        Lots of developers now use an AI assistant to help write code, whether that&apos;s Claude Code, Copilot or ChatGPT, and these tools have become genuinely good at it. But writing the code is the easy part. The hard part is everything around it: deciding exactly what to build, checking that it works, and making sure nothing breaks before real people use it. If you don&apos;t tell the AI how to handle those things, it decides for itself, and it usually doesn&apos;t tell you what it decided.
      </p>
      <p style={gap}>
        That&apos;s the problem agentic coding frameworks solve. An AI that works through a task by itself, step by step, is called an agent, which is where &ldquo;agentic&rdquo; comes from. A framework is a free add-on for the AI coding tool you already use (Claude Code, Codex, Cursor and others). It gives the AI a way of working, a bit like the checklist a careful team follows: plan first, check as you go, and test before you share it. This post introduces five of them. To keep things concrete, it uses one small example app, Encore, which sells concert tickets, and gives each framework the job it&apos;s best at.
      </p>

      <section className="article-panel">
        <h2 id="why-process">Why your AI needs a process</h2>
        <p>
          Anyone who works with an AI coding tool faces the same choice. Give it a quick, loose request and you get speed, but the AI also makes decisions without telling you. Give it a long, strict process and you get control, but it costs you time and extra planning work.
        </p>
        <p style={gap}>
          The usual fixes each solve one problem but bring back the other. You can write a long, careful request, and that makes one chat go the way you want. The problem is that you have to write it again next time, and the AI starts to forget it as the chat grows long. You can put your rules in a file the AI reads at the start of every chat, such as <code>CLAUDE.md</code>. That fixes the forgetting. But a list of rules doesn&apos;t set an order: nothing makes the AI write the test <em>before</em> the code, or stop and ask you before it guesses.
        </p>
        <p style={gap}>
          A framework adds the order. It decides which step comes first, what gets written down, and when the AI must stop and check with you, and it makes that happen every time without you typing it out again. In practice, a request like &ldquo;make checkout charge the right amount&rdquo; stops being one message and becomes a short routine you can repeat: agree what to build, plan it, write the tests, build it, check it, and release it. The five frameworks below mostly differ in two ways: how much of that routine they write down, and how they make the AI stick to it.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="four-families">Four families, five frameworks</h2>
        <p>
          The five fall into four kinds, and the kind tells you most of what you need to know.
        </p>
        <ul className="bullet-list" style={gap}>
          <li><strong>Skills libraries</strong> (Superpowers, gstack) teach the AI good habits, a bit like a coach. You keep talking to it normally, and the right routine switches on when the job needs it.</li>
          <li><strong>The spec-driven toolkit</strong> (Spec Kit) makes the AI write down what to build before it starts, like drawing up plans before building a house, and then builds from that plan. That written plan is called a specification, or spec. You read and approve it, instead of finding the AI&apos;s decisions buried in the code later.</li>
          <li><strong>The agent team</strong> (BMAD-METHOD) gives the AI a whole team of roles. For example, a product manager decides what to build, and an architect decides how the pieces fit together.</li>
          <li><strong>Context engineering</strong> (GSD) runs long projects from start to finish (plan, build, check, release) and helps the AI remember things along the way. An AI can only hold so much of a conversation in mind at once, and that working memory is called its context. GSD keeps it tidy, so the work doesn&apos;t get worse halfway through a big job.</li>
        </ul>
        <p style={gap}>
          I started with four independent research reports that compared tools like these. They agreed most on six tools. Then I dropped one of the six, OpenSpec, because it does the same job as Spec Kit: writing a spec before any code. Spec Kit works for new apps and existing ones alike. The table shows what using each one feels like day to day, and the tabs further down cover each one in detail.
        </p>
        <div className="table-wrap" style={{ marginTop: '1.25rem' }}>
          <table>
            <thead>
              <tr>
                <th>Framework</th>
                <th>Family</th>
                <th>How you use it</th>
                <th>Setup effort</th>
              </tr>
            </thead>
            <tbody>
              <tr><td><strong>Superpowers</strong></td><td>Skills library</td><td>Plain chat; skills switch on by themselves</td><td>One line in the chat</td></tr>
              <tr><td><strong>gstack</strong></td><td>Skills library</td><td>Short commands such as <code>/review</code> and <code>/qa</code></td><td>Download and run a setup script (needs Bun)</td></tr>
              <tr><td><strong>Spec Kit</strong></td><td>Spec-driven</td><td>One <code>/speckit-*</code> skill per step, in order</td><td>A small Python program, then <code>specify init</code></td></tr>
              <tr><td><strong>BMAD-METHOD</strong></td><td>Agent team</td><td>Talk to the roles, or ask <code>/bmad</code> what&apos;s next</td><td>One install command or plugin, then <code>/bmad setup</code></td></tr>
              <tr><td><strong>GSD</strong></td><td>Context engineering</td><td><code>/gsd-*</code> commands with a phase number</td><td>One install command</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="article-panel">
        <h2 id="the-feature">The app we&apos;ll follow: Encore</h2>
        <p>
          Instead of building one small feature five times, this post uses the same example app for every step, and gives each framework the job it&apos;s best at. That way, each one gets a real problem to solve.
        </p>
        <p style={gap}>
          Here&apos;s the app. It&apos;s called Encore, and it&apos;s a small website that sells concert tickets. There are three parts we care about here. The first is the price. When you buy tickets, Encore works out how much you need to pay. VIP tickets cost more, paper tickets posted to you add a delivery fee, and a discount code takes some money off.
        </p>
        <p style={gap}>
          The second is refunds: if you cancel, Encore gives you your money back. The third is that Encore has bugs, like every app. And right now, there&apos;s a serious one: Encore charged some fans twice for a ticket they bought. It&apos;s a small app, so it&apos;s easy to understand. But it handles real people&apos;s money, so mistakes really matter. Here&apos;s who does what:
        </p>
        <div className="table-wrap" style={{ marginTop: '1.25rem' }}>
          <table>
            <thead>
              <tr>
                <th>Step</th>
                <th>Framework</th>
                <th>What it is</th>
                <th>What happens, in plain words</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>1. Fix the double charge</td><td><strong>Superpowers</strong></td><td>Ready-made skills that teach your AI good habits. It asks questions first, plans in small steps and writes tests before code.</td><td>Find out why Encore charged some fans twice for a ticket they bought. First write a test that shows the bug, then fix the code until the test passes.</td></tr>
              <tr><td>2. Write down the price rules</td><td><strong>Spec Kit</strong></td><td>GitHub&apos;s tool for writing down what to build, then building from it. That written plan, called a spec, keeps every decision in one place.</td><td>Describe in plain words how Encore works out a ticket&apos;s price: VIP extra, delivery and discount codes. Add one rule the app must always keep: never charge a fan twice.</td></tr>
              <tr><td>3. Update checkout to follow the rules</td><td><strong>GSD</strong></td><td>Stops your AI getting worse on long projects. It hands big jobs to fresh copies of the AI and writes every decision down in files.</td><td>Change the code one rule at a time, over a few weeks. GSD writes notes as it goes, so the AI never forgets what you decided.</td></tr>
              <tr><td>4. Check it before release</td><td><strong>gstack</strong></td><td>Short commands that do the jobs of a small team. They question your idea, review your code, test the app in a browser and get it ready to release.</td><td>Use the app the way a real fan would: buy a ticket, add a discount code, cancel, and check the refund is right.</td></tr>
              <tr><td>5. Let venues sell their own tickets</td><td><strong>BMAD-METHOD</strong></td><td>Gives your AI a whole team of roles. For example, a product manager decides what to build, and an architect decides how the pieces fit together.</td><td>A big new feature. A team of AI roles (researcher, product manager, designer, architect) plans it first, then the AI builds it one small piece at a time.</td></tr>
            </tbody>
          </table>
        </div>
        <p style={gap}>
          In real life you wouldn&apos;t use all five on one project. Most teams pick one or two. I&apos;m using all five here only so you can see what each one is for, and when you&apos;d use it.
        </p>
        <p style={gap}>
          Step 5 shows a risk every growing app faces: changing one part of an app can quietly break another. Each venue sets its own prices, so Encore&apos;s price rules have to work for every venue, and a refund has to come out of the right venue&apos;s money. One careless change could charge a fan the wrong price, or charge them twice all over again. The frameworks protect against this in two ways. First, they make the AI run every test, not just the new ones, before it says the work is done. So the &ldquo;pays twice&rdquo; test from step 1 fails the moment the double charge comes back. Second, some of them keep a written record of how the app should behave, like Spec Kit&apos;s spec and its list of unbreakable rules, and check each change against it.
        </p>
        <p style={gap}>
          They won&apos;t catch everything. But a bug that would have hit a real fan shows up first as a failing test on your own computer.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="the-five">The five frameworks, one tab each</h2>
        <p>
          Every tab follows the same order: what it is, how it helps, how to install it, how you use it and its main commands, its step in the Encore example, then debugging, testing and links. So once you&apos;ve read one tab, you know where to find things in the others. The install steps and commands come from each project&apos;s own instructions and official docs as of December 2026. These projects change quickly, so check the linked docs before you install.
        </p>

        <div className="tab-card tab-card--five tab-card--wide" data-active={active} style={{ marginTop: '1.5rem' }}>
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
          <li><strong>You want your AI to work more carefully, without extra steps:</strong> Superpowers. One line installs it, and the AI starts asking questions and writing tests first.</li>
          <li><strong>You want a proper check before real people use your app:</strong> gstack. Start with <code>/review</code> on some code you&apos;ve already changed.</li>
          <li><strong>You want the plan written down before any code, for a new app or an existing one:</strong> Spec Kit. Or BMAD-METHOD, if it&apos;s a big product and you want a whole team to plan it and then build it.</li>
          <li><strong>Your AI gets worse the longer a project runs:</strong> GSD. Fresh copies of the AI keep the quality steady across a big build.</li>
        </ul>
        <p style={gap}>
          One warning. Some of these frameworks work well together: a spec-driven tool can decide <em>what</em> to build while a skills library shapes <em>how</em> the AI builds it. But running two of the big planning frameworks at once, say BMAD-METHOD and Spec Kit, usually just means doing the same planning work twice. Pick one framework for each step.
        </p>
        <p style={gap}>
          So, back to Encore. Superpowers fixed the double charge, Spec Kit wrote down the price rules, GSD updated the code to follow them, gstack checked it before release, and BMAD-METHOD planned and built the venue feature. You won&apos;t need all five. Next time you&apos;re about to type one quick request into your AI and just hope it works, think about which step you&apos;re on: fixing, planning, building, checking or growing. Then start with the framework built for it.
        </p>
      </section>
    </>
  );
}
