import { useId } from 'react';

const FOUNDRY_IQ_TIP =
  'Foundry IQ connects all knowledge across the enterprise. It serves as a fully managed knowledge system that grounds agents in structured and unstructured content from Work IQ, Fabric IQ, enterprise data including via Model Context Protocol (MCP), and even the public web. Rather than building separate connectors for each knowledge source, Foundry IQ provides reusable knowledge bases for retrieval augmented generation across everything, while respecting user permissions. No complex RAG.';

const FABRIC_IQ_TIP =
  'Fabric IQ understands how the business operates. It provides a unified, always current view of business data from Power BI, Dataverse, Azure SQL, and other sources in a way which understands your business terms, how your processes work, and steps agents can take to improve operations.';

function TermTip({ children, tip, start = false }) {
  const tooltipId = useId();

  return (
    <span
      className={start ? 'term-tip term-tip--start' : 'term-tip'}
      tabIndex={0}
      aria-describedby={tooltipId}
    >
      {children}
      <span id={tooltipId} role="tooltip" className="term-tip__bubble">
        {tip}
      </span>
    </span>
  );
}

const workflowImg = new URL('../../../images/support-agent-pipeline-workflow.png', import.meta.url).href;

const foundryQueryImg = new URL('../../../images/foundry-iq-query-flow.png', import.meta.url).href;
const fabricQueryImg = new URL('../../../images/fabric-iq-query-flow.png', import.meta.url).href;
const demoSrc = `${import.meta.env.BASE_URL}demos/support-agent-pipeline/index.html`;

const microsoftIqWorkshopPdf = new URL(
  '../../../files/build-with-microsoft-iq-workshop.pdf',
  import.meta.url,
).href;

const resources = [
  {
    label:
      'Build with Microsoft IQ: A hands-on workshop for context-aware AI (PDF, Pamela Fox and Ayca Bas, Microsoft Ignite)',
    href: microsoftIqWorkshopPdf,
  },
  {
    label: 'What is Foundry IQ?',
    href: 'https://learn.microsoft.com/azure/foundry/agents/concepts/what-is-foundry-iq',
  },
  {
    label: 'Agentic retrieval in Foundry IQ (Azure AI Search)',
    href: 'https://learn.microsoft.com/azure/search/agentic-retrieval-overview',
  },
  {
    label: 'What is Fabric IQ?',
    href: 'https://learn.microsoft.com/fabric/iq/overview',
  },
  {
    label: 'Connect agents to Microsoft Fabric with Fabric IQ (preview)',
    href: 'https://learn.microsoft.com/azure/foundry/agents/how-to/tools/fabric-iq',
  },
  {
    label: 'Connect GitHub Copilot cloud agent to the Azure MCP Server',
    href: 'https://learn.microsoft.com/azure/developer/azure-mcp-server/how-to/github-copilot-cloud-agent',
  },
];

export function SupportToEngineeringPipelineArticle() {
  return (
    <>
      <section className="article-panel">
        <p>
          Every software company has a support inbox, and somewhere in it there&rsquo;s a bug
          report that will take weeks to reach an engineer. Not because the bug is hard, but
          because the report has to be read, checked, rewritten and queued before anyone who
          can fix it ever sees it. One SaaS platform company shortened that journey by putting
          two agents on either side of it. A support agent, deployed with the help of a
          Microsoft expert, answers product questions and triages bug reports. A coding agent
          picks up whatever the support agent can&rsquo;t solve and prepares it overnight.
          Simply put, the first agent decides what engineering should see, and the second makes
          sure it&rsquo;s ready to act on by morning.
        </p>

        <figure className="chart-breakout">
          <img
            src={workflowImg}
            alt="Workflow in two lanes. Support side: a seller reports unexpected behaviour, the support agent checks the help docs in Foundry IQ, verifies the seller's configuration in Fabric IQ, then either resolves it by replying to the seller or creates a GitHub issue with full context. Engineering side: overnight, a coding agent reviews new issues, drafts an investigation plan for bugs or proposes an implementation for feature requests, and the result is ready for engineer review each morning."
            loading="lazy"
          />
          <figcaption>
            A report enters at the top left. Some end at &ldquo;Resolve&rdquo;; the rest cross
            to engineering as a GitHub issue, and by morning someone has already thought about
            them.
          </figcaption>
        </figure>

        <p>
          The result, by the company&rsquo;s account: the time from customer report to
          engineering action dropped from weeks to days.
        </p>
      </section>

      <section className="article-panel">
        <h2>What support can&rsquo;t tell from a ticket</h2>
        <p>
          A seller with an account on the Amazon seller central platform writes in: &ldquo;We set up a 10% discount, but shoppers are seeing 20% off
          at checkout.&rdquo; From that one line, Amazon support team can&rsquo;t tell what&rsquo;s wrong.
          It might be something the help docs already explain, such as two discounts
          overlapping. Or it might be a real bug in how seller central applies discounts.
        </p>
        <p>
          So someone has to check, and that&rsquo;s the trade-off. Send every ticket like this
          to engineering, and engineers lose days to questions the help docs already answer. Have support check each
          one by hand, and tickets wait in a queue. And when a ticket finally reaches
          engineering, it&rsquo;s often just a one-line note, so the engineer has to ask the
          seller the same questions support already asked. The weeks
          go to waiting and re-asking, not fixing.
        </p>
      </section>

      <section className="article-panel">
        <h2>How the support agent decides</h2>
        <p>
          A good support engineer would do two things before escalating: check whether the help docs
          already explain this, then look at how this seller has set things up. The support
          agent does the same, using two parts of what Microsoft calls Microsoft IQ.
        </p>
        <p>
          The first check goes to <TermTip tip={FOUNDRY_IQ_TIP}><mark className="highlight-green">Foundry IQ</mark></TermTip>, the service formerly called
          Azure AI Search. It holds a <em>knowledge base</em>, one place where the company&rsquo;s documents,
          such as help articles and release notes, can be searched together, so that
          many agents can use them without being connected to each source separately. When
          the agent asks <mark className="highlight-cyan">&ldquo;is there a documented reason shoppers could
          see a bigger discount than the seller set?&rdquo;</mark>, a process called agentic retrieval can break that question into smaller ones, run them
          in parallel, rank the results and return a grounded answer with citations. For our
          seller, it finds a help article: when two discounts are active on the same product,
          seller central applies both by design, so two 10% discounts add up to 20% off. Sellers
          who forget that an older discount is still running see exactly this. That only
          explains the report if this seller really has two discounts running, and finding that
          out is the second check.
        </p>
        <figure className="chart-breakout">
          <img
            src={foundryQueryImg}
            alt="How Foundry IQ answers the question. The support agent asks whether there is a documented reason shoppers could see a bigger discount. Step 1: an LLM in the knowledge base splits the question into subqueries: discount stacking rules, larger discount at checkout, known discount issues. Step 2: the subqueries search both knowledge sources in parallel, help articles in a search index and release notes on a SharePoint site. Step 3: a semantic ranker scores the matches, and the help article When discounts stack comes out on top. Step 4: the answer, with a citation, goes back to the support agent: two active discounts on one product both apply, so 10% plus 10% is 20% off."
            loading="lazy"
          />
          <figcaption>
            The question is split into smaller searches that run across every source at once.
            The best match comes back as an answer that names the article it came from.
            (Document names, sources and scores are illustrative.)
          </figcaption>
        </figure>
        <p>
          The second check goes to <TermTip tip={FABRIC_IQ_TIP}><mark className="highlight-yellow">Fabric IQ</mark></TermTip>, a workload in Microsoft Fabric
          that describes the company&rsquo;s live data in business terms. Its core is an{' '}
          <em>ontology</em> (in preview), a shared dictionary of the things the business cares
          about, such as Seller, Discount or Product, with their properties and
          relationships, each tied to the real tables underneath. Fabric IQ doesn&rsquo;t store the data
          itself. The tables stay where they already live, in OneLake, Fabric&rsquo;s shared data
          lake, and the ontology only records what each one means and where to find it. If
          OneLake is the filing cabinet, the ontology is the index card that says which drawer
          holds the discounts. In short, Fabric IQ is an <em>ontology over OneLake</em>, and that&rsquo;s
          how the demo below labels it. Because of that dictionary,
          the agent can ask <mark className="highlight-cyan">&ldquo;how many discounts does this seller have
          running right now?&rdquo;</mark> in plain words, and <TermTip tip={FABRIC_IQ_TIP}><mark className="highlight-yellow">Fabric IQ</mark></TermTip> turns the question into a query against the
          right data, seeing only what it&rsquo;s allowed to see in Fabric. For our seller, the answer comes back: just one, a single 10% discount on the product
          shoppers were buying.
        </p>
        <figure className="chart-breakout">
          <img
            src={fabricQueryImg}
            alt="How Fabric IQ answers the question. The support agent asks how many discounts the seller has running. Step 1: Fabric IQ's ontology turns the words into terms, Seller runs Discount, filtered to this seller and active now. Step 2: its bindings say Seller lives in the sellers table and Discount in the discounts table. Step 3: the query runs on the discounts table in OneLake, with the agent's Fabric permissions. One row matches: seller S-1042, desk lamp, 10%, active. Step 4: the answer, just one discount, goes back to the support agent."
            loading="lazy"
          />
          <figcaption>
            The question goes in as words. Fabric IQ works out what they mean and which table
            holds the answer, and the query runs on the data in OneLake. Only one row matches,
            so the answer comes back as one discount. (Table names and rows are illustrative.)
          </figcaption>
        </figure>
        <p>
          Now the agent compares the two answers:
        </p>
        <ul className="bullet-list">
          <li>
            <TermTip tip={FOUNDRY_IQ_TIP} start><mark className="highlight-green">Foundry IQ</mark></TermTip>: 20% off is expected if two 10%
            discounts are running at the same time, because seller central applies both.
          </li>
          <li>
            <TermTip tip={FABRIC_IQ_TIP} start><mark className="highlight-yellow">Fabric IQ</mark></TermTip>: this seller has just one
            discount running.
          </li>
        </ul>
        <p>
          So the help article doesn&rsquo;t explain this case, and the seller set up the discount
          correctly. That leaves one explanation: seller central is giving 20% off when it was
          told to give 10%, which is a real bug.
          The agent opens a GitHub issue that records three things: what the seller reported,
          the single discount it found, and the help article it ruled out.
        </p>
        <p>
          If <TermTip tip={FABRIC_IQ_TIP}><mark className="highlight-yellow">Fabric IQ</mark></TermTip> had found two discounts, there would be no bug. The agent
          would have pointed the seller to the help article and suggested ending one discount, and engineering would never have seen the
          ticket.
        </p>
      </section>

      <section className="article-panel">
        <h2>What happens overnight</h2>
        <p>
          Every night, a coding agent reads the new issues. For a bug, it drafts an
          investigation plan: where in the code the fault probably lives and how to confirm it.
          For our seller, that probably means the code that adds up discounts at checkout.
          For a feature request, it proposes an implementation approach instead. Neither is merged or
          shipped; both are left for an engineer to review the next morning. (The case
          doesn&rsquo;t name the coding agent. GitHub Copilot&rsquo;s cloud agent is one
          documented way to do this kind of work, by assigning it an issue.)
        </p>
        <p>
          Crucially, nobody had to teach the coding agent what the seller meant. The support
          agent&rsquo;s issue already carries that context, so the engineer starts from a plan
          instead of a question. That hand-off, more than any code an agent writes, is arguably
          where the weeks came back.
        </p>
      </section>

      <section className="article-panel">
        <h2>Watch one report make the trip</h2>
        <p>
          Press <b>Play</b> to follow our seller&rsquo;s report through both agents, one step at
          a time. Click any box to see what it does, or use <b>Step</b> to go at your own pace.
        </p>
        <figure className="chart-breakout demo-embed">
          <iframe
            src={demoSrc}
            title="Interactive demo of the support-to-engineering agent pipeline"
            loading="lazy"
          />
          <figcaption>
            The seller&rsquo;s discount report, from the first message to an engineer&rsquo;s
            morning review. <a href={demoSrc} target="_blank" rel="noreferrer">Open full screen</a>.
          </figcaption>
        </figure>
      </section>

      <section className="article-panel">
        <h2>Resources</h2>
        <ul className="bullet-list" style={{ marginTop: '1rem' }}>
          {resources.map((r) => (
            <li key={r.href}>
              <a href={r.href} target="_blank" rel="noreferrer">
                {r.label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
