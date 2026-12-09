// Both figures are illustrations with their labels and keys drawn into the image.

const figureStyle = {
  margin: '1.5rem 0',
  padding: '1rem',
  border: '1px solid var(--border)',
  borderRadius: '16px',
};
const imageStyle = { width: '100%', height: 'auto', display: 'block', borderRadius: '10px' };

/* ---------- Figure 1: a steam-era factory floor ---------- */

const steamFactoryImage = new URL('../../../images/steam-factory-floor.webp', import.meta.url).href;

function SteamFactoryAnatomy() {
  return (
    <figure style={figureStyle}>
      <img
        src={steamFactoryImage}
        alt="Illustration of a steam-powered factory floor. On the left, a tall riveted boiler (1) glows at its coal firebox and pipes steam to a cylinder that turns a large red-rimmed flywheel (2). A leather belt runs from the flywheel up to a long iron line shaft (3) hung from the ceiling beams. Pulleys (4) on the shaft carry leather belts (5) down to a lathe, a drill press and a grinder (6) standing in a row beneath it. A key below explains each numbered part."
        loading="lazy"
        style={imageStyle}
      />
      <figcaption style={{ marginTop: '1rem' }}>
        Power starts as burning coal in the corner, spins one rod across the ceiling, and drops down a belt to each machine. Because every machine hangs off that one rod, the shaft decides where the machines stand.
      </figcaption>
    </figure>
  );
}

/* ---------- Before and after the first electric upgrade ---------- */

const firstUpgradeImage = new URL('../../../images/first-electric-upgrade.webp', import.meta.url).href;

function FirstUpgradeFigure() {
  return (
    <figure style={figureStyle}>
      <img
        src={firstUpgradeImage}
        alt="Two hand-drawn factory scenes, one above the other. Before, the steam-powered setup: a steam engine turns a large flywheel, and a main drive belt runs up to an overhead line shaft, from which belts drop to a row of machines with workers. After, the first electric upgrade: one big electric motor sits where the steam engine was and drives the same overhead line shaft. Labels point out that the owners kept the shaft, kept the belts, and kept the rows of machines exactly where they were."
        loading="lazy"
        style={imageStyle}
      />
      <figcaption style={{ marginTop: '1rem' }}>
        The owners pulled out the steam engine and rolled in a motor, then left everything else exactly where it stood. Same shaft, same belts, same rows, so the work moved no faster than before.
      </figcaption>
    </figure>
  );
}

/* ---------- Figure 2: three panels, before and after ---------- */

const transitionImage = new URL('../../../images/factory-transition-panels.webp', import.meta.url).href;

function TransitionDiagram() {
  return (
    <figure style={figureStyle}>
      <img
        src={transitionImage}
        alt="Three cut-away factory rooms side by side. 1. Steam, 1880s: a boiler and flywheel drive a ceiling shaft, and belts drop to every machine in a row beneath it. 2. Electric, old floor, 1890s to 1910s: a big electric motor marked M replaces the engine, but the shaft and belts stay put. 3. Electric, new floor, 1920s: a bright room with no shaft, where each machine has its own small motor and the machines are laid out in the order of the work, cut, drill, weld, finish, with an arrow showing the flow. The caption reads: the middle picture looks almost the same as the first, and that's why it changed so little. Productivity only jumped once the owners pulled out the shaft and arranged the floor around the work instead of around the power."
        loading="lazy"
        style={imageStyle}
      />
    </figure>
  );
}

export function FactoryElectrificationAgenticAiArticle() {
  return (
    <>
      <p className="article-lead">
        By the 1890s, a factory owner could buy an electric motor. The big jump in factory productivity didn&rsquo;t arrive until the 1920s. The thirty years between those dates hold a lesson for anyone adding AI agents to their business today: <strong>the technology matters, but the payoff waits on the reorganisation.</strong>
      </p>

      <section className="article-panel">
        <h2>How a factory got its power</h2>
        <p>
          To see why electricity took so long to pay off, it helps to picture a factory before it. A single <strong>steam engine</strong> sat in a corner or the basement, burning coal to make steam. The steam drove a heavy wheel, and a belt carried that spin up to a <strong>line shaft</strong>, a long iron rod hung just below the ceiling that ran the length of the building. Wheels on the shaft, called <strong>pulleys</strong>, each had a leather <strong>belt</strong> looped around them, and each belt dropped down to drive one machine.
        </p>
        <SteamFactoryAnatomy />
        <p>
          This arrangement shaped everything about the building. Machines had to stand in straight rows directly under the shaft, near the power, whether or not that suited the work. If one lathe needed to run, the entire shaft had to spin, so the factory burned coal to turn every belt in the room. And when the engine broke down, the whole factory went quiet.
        </p>
      </section>

      <section className="article-panel">
        <h2>The first switch barely helped</h2>
        <p>
          When electric motors arrived, the obvious move was to pull out the steam engine and put one big electric motor in its place. Owners kept the shaft, the belts and the rows of machines exactly where they were. It&rsquo;s a bit like replacing a horse with an engine but keeping the cart, the reins and the road. The new power ran cleaner, but the factory worked the same way it always had, so output barely moved.
        </p>
        <FirstUpgradeFigure />
      </section>

      <section className="article-panel">
        <h2>The real payoff: redesigning the floor</h2>
        <p>
          The gains came when owners asked a different question: <em>if every machine can have its own small motor, why keep the shaft at all?</em> Without the shaft, machines no longer had to line up under the ceiling. Owners could place them in the order the work happened, so a part moved from cutting to drilling to finishing without crossing the building. They could build bright, single-storey factories with skylights where the shafts used to hang. An idle machine could be switched off, and a broken motor stopped one machine instead of the whole floor.
        </p>
        <TransitionDiagram />
        <p>
          These changes made the moving assembly line practical, and in the United States factory productivity finally surged in the 1920s. The economist Paul David made this story famous in a 1990 paper called &ldquo;The Dynamo and the Computer&rdquo;, where he argued that the delay came from the time it took to rebuild factories, not from any weakness in the motors.
        </p>
      </section>

      <section className="article-panel">
        <h2>Agentic AI is at the same turning point</h2>
        <p>
          A chatbot answers a question and waits. An <strong>AI agent</strong> takes a goal and works through the steps itself. Take a supplier invoice that lands in the accounts payable inbox. The agent reads the PDF and pulls out the supplier, line items, quantities and prices. It then looks up the matching purchase order and the warehouse&rsquo;s goods receipt in the company&rsquo;s ERP system, and checks that all three agree. This is the check finance teams call a three-way match. If everything lines up, the agent posts the invoice for payment. If the price is 4% higher than the order or only 80 of the 100 units arrived, it sends the case to the buyer with the mismatch already explained, and a person steps in only for that exception. In the factory story, the agent is the small electric motor, a source of effort you can put almost anywhere in a workflow.
        </p>
        <p>
          Most companies today are at the middle picture in the diagram. They take a process built around people passing spreadsheets and approvals to each other, and drop an AI tool into one step. Someone writes the email faster, but the email still goes through the same five approvals. The gain is real but small. The bigger payoff would come from asking the 1920s question: <em>if an agent can do this step on its own, why does the process still have this shape?</em>
        </p>
      </section>

      <section className="article-panel">
        <h2>One important difference: no concrete to pour</h2>
        <p>
          A factory owner who wanted to try a new layout had to tear down walls, pour new floors and buy machines built to last twenty years. Each experiment was a bet on the business, so owners waited, copied competitors who had already taken the risk, and changed only when the old equipment wore out. That&rsquo;s a big part of why the transition took decades.
        </p>
        <p>
          A digital workflow lives in software and habits, so changing it costs far less. A team can try a new way of working on Monday, look at the results on Friday, and switch back if it didn&rsquo;t help, without constructing a new building. When an experiment costs that little, thousands of teams can run their own at the same time. Good ideas spread faster because others can copy them cheaply, and companies don&rsquo;t all have to settle on one design.
        </p>
      </section>

      <section className="article-panel">
        <h2>Conclusion</h2>
        <p>
          The factories that won in the 1920s didn&rsquo;t ask where they could plug in a motor. They asked how a part should move from raw metal to finished product, and then placed the motors to serve that flow. The same lesson applies to agentic AI.
        </p>
        <p>
          <strong>Start with a desired outcome and work backwards to determine how AI, software and human judgement should contribute, rather than simply automating the existing processes.</strong>
        </p>
        <p>
          The motor alone didn&rsquo;t make the factories more productive. The redesigned floor did, and agentic AI will probably work the same way.
        </p>
      </section>

      <section className="article-panel">
        <h2>References</h2>
        <ul className="bullet-list" style={{ marginTop: '1rem' }}>
          <li>
            <a
              href="https://hbr.org/2026/12/research-how-companies-are-organizing-work-around-agents"
              target="_blank"
              rel="noreferrer"
            >
              Research: How Companies Are Organizing Work Around Agents (Harvard Business Review, December 2026)
            </a>
          </li>
          <li>
            <a
              href="https://claude.com/resources/articles/how-anthropics-engineers-turn-ideas-into-ai-agents"
              target="_blank"
              rel="noreferrer"
            >
              How Anthropic's engineers turn ideas into AI agents (Claude, December 2026)
            </a>
          </li>
        </ul>
      </section>
    </>
  );
}
