import { CodeCard } from '../../components/CodeCard';

const gap = { marginTop: '1rem' };

const settingsJson = `{
  "env": {
    "CLAUDE_CODE_EXPERIMENTAL_AGENT_TEAMS": "1"
  }
}`;

export function FirstAiAgentTeamArticle() {
  return (
    <>
      <section className="article-panel">
        <h2 id="introduction">Introduction: From Solo Assistant to Professional Team</h2>
        <p>
          When you first start using AI for coding, it&apos;s natural to treat it like a clever
          intern: you ask a question, get a code snippet, and paste it into your editor. This
          works for small scripts, but as your projects grow into full-stack applications, the
          &quot;copy-paste&quot; method eventually breaks down. You&apos;ll find the AI getting
          confused, losing context, or hallucinating as the codebase becomes too large for one
          prompt to handle.
        </p>
        <p style={gap}>
          To build like a pro, you need to transition to the{' '}
          <strong>Claude Code Agents &amp; Skills Workflow</strong>. Instead of one overwhelmed
          assistant, you&apos;ll build a structured team of specialized agents. This isn&apos;t
          just about splitting prompts; it&apos;s about <strong>isolation of responsibility</strong>.
          By the end of this guide, you&apos;ll see how delegation is actually an engineering
          problem that, once solved, turns the AI into a true teammate.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="agents">Module 1: The Agents (Assigning the Roles)</h2>
        <p>
          The secret to high-quality AI output is preventing &quot;scattered context.&quot; When
          an AI tries to be the PM, the Coder, and the Tester all at once, quality degrades.
          Instead, we define individual agent files in <code>.claude/agents/</code> to give each
          instance a specific, non-overlapping job.
        </p>
        <p style={gap}>
          <strong>Analogy: Hiring a Specialist Team.</strong> Think of this as building a real
          company. You wouldn&apos;t ask your HR manager to design your database schema.
          Similarly, your AI workflow should have specialists.
        </p>
        <p style={gap}>
          <strong>A Professional Team Structure:</strong> In a complex project, your{' '}
          <code>.claude/agents/</code> folder might look like this:
        </p>
        <ul className="bullet-list" style={gap}>
          <li>
            <code>orchestrator.md</code>: The Team Lead who manages the plan.
          </li>
          <li>
            <code>pm-po.md</code>: The Product Manager who writes the specs.
          </li>
          <li>
            <code>architect.md</code>: <strong>Crucial Role.</strong> They design the system and
            API contracts to prevent costly rewrites during coding.
          </li>
          <li>
            <code>designer.md</code>: Focuses on UI/UX and styling patterns.
          </li>
          <li>
            <code>frontend-developer.md</code>: Specializes in React/Next.js.
          </li>
          <li>
            <code>backend-developer.md</code>: Focuses on APIs and Databases.
          </li>
          <li>
            <code>qa-engineer.md</code>: Handles testing and validation.
          </li>
          <li>
            <code>domain-expert.md</code>: An agent with specific knowledge (e.g., a medical
            reviewer or financial auditor).
          </li>
        </ul>
        <p style={gap}>
          <strong>Mentor Tip:</strong> Always include an <strong>Architect Agent</strong>. In
          complex projects, skipping architecture leads to &quot;code-and-scrap&quot; cycles. The
          Architect produces documents (ADRs), never code, ensuring the foundation is solid
          before a single line of implementation begins.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="orchestrator">Module 2: The Orchestrator (The Boss)</h2>
        <p>
          With a team of nine agents, you need a coordinator. The <strong>Orchestrator</strong>{' '}
          is the &quot;Boss&quot; who makes the plan and delegates tasks.
        </p>
        <p style={gap}>
          <strong>The Golden Rule: The Boss Never Codes.</strong> A specialist knows that mixing
          roles degrades quality. To enforce this, we use <strong>Delegate Mode</strong>. This is
          a system-level restriction that prevents the Orchestrator from getting their hands
          dirty with code, forcing them to remain focused on coordination and quality control.
        </p>
        <p style={gap}>
          <strong>The 4-Gate Workflow.</strong> The Orchestrator manages &quot;Gates&quot;:
          checkpoints where the AI must stop and wait for your approval:
        </p>
        <ul className="bullet-list" style={gap}>
          <li>
            <strong>Gate 1 (Product):</strong> PM spec complete → <strong>User Confirmation.</strong>
          </li>
          <li>
            <strong>Gate 1.5 (Architecture):</strong> System design &amp; contracts approved →{' '}
            <strong>User Confirmation.</strong>
          </li>
          <li>
            <strong>Gate 2 (Design):</strong> UI/UX plan finalized → <strong>User Confirmation.</strong>
          </li>
          <li>
            <strong>Gate 3 (Implementation):</strong> Coding finished + Lint/Build/Test pass.
          </li>
          <li>
            <strong>Gate 4 (QA):</strong> Final validation (the &quot;Ralph Loop&quot;: max 3
            iterations of fixes).
          </li>
        </ul>
      </section>

      <section className="article-panel">
        <h2 id="hooks">Module 3: Hooks (The Laws)</h2>
        <p>
          Prompts are merely guidelines. Under pressure or in complex loops, an AI might
          &quot;forget&quot; a prompt instruction. To prevent this, we use <strong>Hooks</strong>.
        </p>
        <p style={gap}>
          <strong>Analogy: Hooks are the Laws.</strong> If prompts are suggestions, hooks are the
          physical laws of your project. They are automated scripts that act as barriers the AI
          cannot bypass.
        </p>
        <p style={gap}>
          <strong>Essential Hook Library:</strong>
        </p>
        <ul className="bullet-list" style={gap}>
          <li>
            <code>enforce-orchestrator.ts</code>: This is a game-changer. It forces every user
            request through the Orchestrator, preventing sub-agents from going rogue.
          </li>
          <li>
            <code>pre-write-check.ts</code>: Physically blocks the AI from editing sensitive files
            like <code>.env</code> or warns them if a file is growing too large.
          </li>
          <li>
            <code>task-scope-limiter.ts</code>: Automatically stops an agent if it takes more than
            15 calls for a single task, preventing expensive &quot;infinite loops.&quot;
          </li>
          <li>
            <code>pre-commit-all-checks.ts</code>: Enforces a mandatory lint and type-check before
            the AI is allowed to commit code.
          </li>
        </ul>
      </section>

      <section className="article-panel">
        <h2 id="skills">Module 4: Skills (The Library of Knowledge)</h2>
        <p>
          Stop repeating yourself. If you have specific naming conventions or UI patterns,
          don&apos;t put them in every prompt. Put them in <strong>Skills</strong>.
        </p>
        <p style={gap}>
          <strong>Analogy: The Expert Playbook.</strong> Skills are the company&apos;s reference
          guide. Every team member reads the playbook before they start. When you distill a
          lesson learned into a skill, your next project starts with that validated knowledge
          already in place.
        </p>
        <p style={gap}>
          <strong>Example Skill Folder:</strong> <code>.agents/skills/tailwind-design-system/</code>.
          Inside, you might have a <code>common-gotchas.md</code> file that lists 8 specific error
          preventions validated in production. This creates &quot;compound interest&quot; on your
          project knowledge.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="agent-teams">Module 5: Agent Teams (True Parallelization)</h2>
        <p>
          The most exciting advancement is moving from one-way reporting to{' '}
          <strong>bidirectional teamwork</strong>. By enabling <strong>Agent Teams</strong>, you
          allow multiple AI instances to run simultaneously in different terminal panes.
        </p>
        <p style={gap}>
          <strong>Enabling the Team:</strong> Add this to your <code>settings.json</code> to
          unlock parallel power:
        </p>
        <CodeCard code={settingsJson} lang="json" file="settings.json" style={gap} />
        <p style={gap}>
          <strong>The Visual Workspace:</strong> Using <strong>tmux split-panes</strong>, you can
          actually watch your &quot;room full of people&quot; work. You&apos;ll see the Frontend
          agent and Backend agent in separate windows.
        </p>
        <p style={gap}>
          <strong>File Ownership Matrix:</strong> To prevent agents from stepping on each
          other&apos;s toes, we use an <strong>Ownership Matrix</strong>. The Frontend agent owns{' '}
          <code>apps/web/</code>, while the Engine developer owns <code>packages/core/</code>. The
          Orchestrator monitors these boundaries and blocks any agent that tries to modify a file
          outside its assigned directory.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="handoff">Module 6: Handoff &amp; Progress (Saving the Game)</h2>
        <p>
          &quot;AI Amnesia&quot; is the loss of context that happens when you close a session. We
          solve this by &quot;Saving the Game&quot; using two specific files:
        </p>
        <ol style={gap}>
          <li>
            <code>progress.txt</code> <strong>(Real-time Tracking):</strong> This file is updated
            continuously <em>during</em> the session. It tracks the current goal, constraints, and
            what was just completed. It ensures the AI doesn&apos;t lose the thread if the context
            window gets crowded.
          </li>
          <li style={gap}>
            <code>HANDOFF.md</code> <strong>(Session End):</strong> At the end of every session,
            the AI generates a handoff.
            <ul className="bullet-list" style={{ marginTop: '0.5rem' }}>
              <li>
                <strong>Completed:</strong> &quot;Implemented the JWT storage logic.&quot;
              </li>
              <li>
                <strong>Remaining:</strong> &quot;Need to add the refresh token interceptor.&quot;
              </li>
              <li>
                <strong>Next Session Prompt:</strong> A specific string you can paste to pick up
                exactly where you left off.
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <section className="article-panel">
        <h2 id="conclusion">Conclusion: Your Incremental Path to Success</h2>
        <p>
          You don&apos;t need to build this entire infrastructure on Day 1. Most experts build
          their system incrementally:
        </p>
        <ol style={gap}>
          <li>
            <strong>
              Start with <code>CLAUDE.md</code>:
            </strong>{' '}
            Simply document your project&apos;s tech stack and conventions.
          </li>
          <li>
            <strong>Add the Orchestrator:</strong> Define your Lead and at least one Specialist
            (like a Developer).
          </li>
          <li>
            <strong>Add Core Hooks:</strong> Implement <code>pre-write-check</code> and lint
            enforcement.
          </li>
          <li>
            <strong>Extract Skills:</strong> As you notice repeated mistakes, move the corrections
            into a Skill library.
          </li>
          <li>
            <strong>Manage Quality:</strong> Implement the 4-Gate system to ensure you approve
            every major phase.
          </li>
          <li>
            <strong>Ensure Continuity:</strong> Start using <code>HANDOFF.md</code> and{' '}
            <code>progress.txt</code> so you never start from zero.
          </li>
        </ol>
        <p style={gap}>
          Designing an AI workflow is exactly like designing software architecture. Start small,
          stay organized, and watch your AI transition from a simple tool into a professional
          engineering team.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="reference">Reference</h2>
        <ul className="bullet-list" style={gap}>
          <li>
            <a
              href="https://jeremy-kr.blog/en/blog/agents-skills-workflow"
              target="_blank"
              rel="noreferrer"
            >
              https://jeremy-kr.blog/en/blog/agents-skills-workflow
            </a>
          </li>
        </ul>
      </section>

      <section className="article-panel">
        <h2 id="getting-started">
          How did you develop AI skills, specifically how can one get started with orchestrating
          a team of AI agents?
        </h2>
        <p>
          To be honest, I can&apos;t point to a single book or course that taught me agent
          orchestration. Here&apos;s why: AI models are evolving so fast that paradigms shift on a
          weekly basis. Any book published 6 months ago is already outdated in terms of what&apos;s
          possible today.
        </p>
        <p style={gap}>So here&apos;s what actually worked for me:</p>
        <ol style={gap}>
          <li>
            <strong>Pick your model first, then study the docs.</strong> Decide which AI
            model/platform you want to work with (Claude, GPT, Gemini, etc.) and go deep on its
            official documentation. The docs are always the most up-to-date source of truth.
          </li>
          <li style={gap}>
            <strong>Study the docs with the model.</strong> This is the part that sounds ironic
            but is genuinely the most effective approach. Feed the model its own documentation and
            learn together. The model understands its own capabilities better than any
            third-party tutorial can explain.
          </li>
          <li style={gap}>
            <strong>Use the model to bootstrap itself.</strong> For example, when I wanted to
            create agent skills, I gave the agent the documentation about skills, then asked it to
            &quot;create a skill that helps me create better skills.&quot; The model building its
            own tooling: that&apos;s where the real leverage is.
          </li>
          <li style={gap}>
            <strong>One more tip:</strong> if you&apos;re using Claude Code, try running{' '}
            <code>/insights</code> in your Claude Code session. It gives you a snapshot of how the
            agent is understanding your project context, which is super useful for calibrating
            your workflow.
          </li>
        </ol>
        <p style={gap}>
          In short: the best teacher for how to use an AI model is the model itself. The meta-loop
          of &quot;teach the model about its own features → have it optimize its own workflow&quot;
          is how I built everything I described in that post.
        </p>
        <p style={gap}>
          As a data analyst, you already have strong analytical thinking, and that transfers
          directly. Start with one model, go deep on the docs, and let the model guide you from
          there. <em>— JeongIk Lee</em>
        </p>
      </section>
    </>
  );
}
