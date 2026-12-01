import { ArticleToc } from '../../components/ArticleToc';

// Diagrams are redrawn from Jesús Barrasa's slides (Neo4j) as inline SVG so they follow the site theme.

const figureStyle = {
  margin: '1.5rem 0',
  padding: '1rem',
  border: '1px solid var(--border)',
  borderRadius: '16px',
};
const svgBase = { width: '100%', height: 'auto', display: 'block' };
const edgeStyle = { stroke: 'var(--text-muted)', strokeWidth: 1.6, fill: 'none' };
const edgeLabel = {
  fill: 'var(--text-muted)',
  fontFamily: 'inherit',
  fontSize: 11,
  fontWeight: 600,
  letterSpacing: '0.02em',
};
const propText = { fill: 'var(--text-muted)', fontFamily: 'inherit', fontSize: 11.5 };
const nodeInk = '#1f2328';

function ArrowMarker({ id, color = 'var(--text-muted)' }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10z" style={{ fill: color }} />
    </marker>
  );
}

function Node({ x, y, r, fill, lines, fontSize = 13 }) {
  return (
    <g>
      <circle cx={x} cy={y} r={r} fill={fill} stroke={nodeInk} strokeWidth="2" />
      {lines.map((line, i) => (
        <text
          key={line}
          x={x}
          y={y + 4.5 + (i - (lines.length - 1) / 2) * (fontSize + 2)}
          textAnchor="middle"
          style={{ fill: nodeInk, fontFamily: 'inherit', fontSize, fontWeight: 700 }}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

const teal = '#5fc4cc';
const amber = '#f2b632';

function MetadataModelDiagram() {
  return (
    <figure style={figureStyle}>
      <svg
        viewBox="0 0 760 560"
        role="img"
        aria-label="A metadata ontology for a relational database. A Database contains tables. A Table has indexes, constraints and columns. Indexes index columns and constraints constrain columns. A Column can reference another column, has values, and has client aliases. Tables and columns carry an LLM-generated description and a vector embedding."
        style={svgBase}
      >
        <defs>
          <ArrowMarker id="meta-arrow" />
        </defs>

        {/* edges */}
        <path d="M380 89V147" style={edgeStyle} markerEnd="url(#meta-arrow)" />
        <text x="390" y="123" style={edgeLabel}>CONTAINS_TABLE</text>

        <path d="M356 209L230 280" style={edgeStyle} markerEnd="url(#meta-arrow)" />
        <text x="282" y="234" textAnchor="end" style={edgeLabel}>HAS_INDEX</text>

        <path d="M404 209L530 280" style={edgeStyle} markerEnd="url(#meta-arrow)" />
        <text x="478" y="234" style={edgeLabel}>HAS_CONSTRAINT</text>

        <path d="M380 219V342" style={edgeStyle} markerEnd="url(#meta-arrow)" />
        <text x="388" y="292" style={edgeLabel}>HAS_COLUMN</text>

        <path d="M226 318L348 366" style={edgeStyle} markerEnd="url(#meta-arrow)" />
        <text x="287" y="342" dy="-6" textAnchor="middle" transform="rotate(21.5 287 342)" style={edgeLabel}>INDEXES_COLUMN</text>

        <path d="M534 318L412 366" style={edgeStyle} markerEnd="url(#meta-arrow)" />
        <text x="473" y="342" dy="-6" textAnchor="middle" transform="rotate(-21.5 473 342)" style={edgeLabel}>CONSTRAINS_COLUMN</text>

        <path d="M354 402C300 440 280 380 344 382" style={edgeStyle} markerEnd="url(#meta-arrow)" />
        <text x="296" y="430" textAnchor="end" style={edgeLabel}>REFERENCES</text>

        <path d="M380 414V476" style={edgeStyle} markerEnd="url(#meta-arrow)" />
        <text x="372" y="452" textAnchor="end" style={edgeLabel}>HAS_VALUE</text>

        <path d="M402 406L558 482" style={edgeStyle} markerEnd="url(#meta-arrow)" />
        <text x="496" y="440" style={edgeLabel}>HAS_CLIENT_ALIAS</text>

        {/* nodes */}
        <Node x={380} y={55} r={34} fill={teal} lines={['Database']} fontSize={12} />
        <Node x={380} y={185} r={34} fill={teal} lines={['Table']} />
        <Node x={200} y={300} r={32} fill={amber} lines={['Index']} />
        <Node x={560} y={300} r={32} fill={amber} lines={['Constraint']} fontSize={11} />
        <Node x={380} y={380} r={34} fill={teal} lines={['Column']} />
        <Node x={380} y={510} r={30} fill={amber} lines={['Value']} />
        <Node x={590} y={505} r={34} fill={amber} lines={['Column', 'Alias']} fontSize={11.5} />

        {/* properties */}
        <text x="425" y="50" style={propText}>name</text>
        <text x="425" y="66" style={propText}>description (LLM-generated)</text>

        <text x="425" y="176" style={propText}>name · rowCount · lastUpdated</text>
        <text x="425" y="192" style={propText}>description (LLM-generated) · embedding</text>

        <text x="158" y="296" textAnchor="end" style={propText}>name · type</text>
        <text x="158" y="312" textAnchor="end" style={propText}>isUnique</text>

        <text x="602" y="296" style={propText}>name · type</text>
        <text x="602" y="312" style={propText}>isEnabled</text>

        <text x="430" y="384" style={propText}>name · type · nullable · keyType</text>
        <text x="430" y="400" style={propText}>description (LLM-generated) · embedding</text>

        <text x="420" y="530" style={propText}>value · clientCode</text>
        <text x="632" y="550" textAnchor="middle" style={propText}>name · clientCode · embedding</text>
      </svg>
      <figcaption>
        The database describes itself here: its tables, columns, indexes and constraints all become nodes in the graph. Because each table and column also carries a written description and an embedding, you can find the right column by asking in plain words.
      </figcaption>
    </figure>
  );
}

function DomainModelDiagram() {
  return (
    <figure style={figureStyle}>
      <svg
        viewBox="0 0 640 360"
        role="img"
        aria-label="A business domain model for legal agreements. An Agreement has a Contract Clause, and the clause has a Clause Type. The Agreement is governed by the law of a Country. An Organization is party to the Agreement and is incorporated in a Country."
        style={svgBase}
      >
        <defs>
          <ArrowMarker id="domain-arrow" />
        </defs>

        <path d="M248 100H496" style={edgeStyle} markerEnd="url(#domain-arrow)" />
        <text x="372" y="90" textAnchor="middle" style={edgeLabel}>HAS_CLAUSE</text>

        <path d="M540 142V248" style={edgeStyle} markerEnd="url(#domain-arrow)" />
        <text x="550" y="200" style={edgeLabel}>HAS_TYPE</text>

        <path d="M180 142L128 252" style={edgeStyle} markerEnd="url(#domain-arrow)" />
        <text x="146" y="196" textAnchor="end" style={edgeLabel}>GOVERNED_BY_LAW</text>

        <path d="M334 259L232 137" style={edgeStyle} markerEnd="url(#domain-arrow)" />
        <text x="292" y="196" style={edgeLabel}>IS_PARTY_TO</text>

        <path d="M318 290H152" style={edgeStyle} markerEnd="url(#domain-arrow)" />
        <text x="235" y="280" textAnchor="middle" style={edgeLabel}>INCORPORATED_IN</text>

        <Node x={200} y={100} r={46} fill="#cf8cc4" lines={['Agreement']} />
        <Node x={540} y={100} r={42} fill="#6f9be3" lines={['Contract', 'Clause']} fontSize={12} />
        <Node x={540} y={290} r={40} fill="#f2acbd" lines={['Clause', 'Type']} fontSize={12} />
        <Node x={360} y={290} r={42} fill="#7cc47f" lines={['Organization']} fontSize={10.5} />
        <Node x={110} y={290} r={40} fill="#f39a5a" lines={['Country']} fontSize={12} />
      </svg>
      <figcaption>
        In this contracts example, an organization is party to an agreement, and the agreement is governed by a country&apos;s law. Every link is named in business words, so a lawyer could read the model without knowing a single table name.
      </figcaption>
    </figure>
  );
}

const roles = {
  agent: { fill: 'color-mix(in srgb, #38bdf8 28%, transparent)', stroke: '#38bdf8', label: 'Agent' },
  mcp: { fill: 'color-mix(in srgb, #a78bfa 30%, transparent)', stroke: '#a78bfa', label: 'Data Modeling MCP Server' },
  user: { fill: 'color-mix(in srgb, #34d399 26%, transparent)', stroke: '#34d399', label: 'User' },
};

function Box({ x, y, w, h = 48, role, label }) {
  const r = roles[role];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" style={{ fill: r.fill, stroke: r.stroke, strokeWidth: 1.4 }} />
      <text x={x + w / 2} y={y + h / 2 + 4.5} textAnchor="middle" style={{ fill: 'var(--text)', fontFamily: 'inherit', fontSize: 13 }}>
        {label}
      </text>
    </g>
  );
}

function ModelingProcessDiagram() {
  const dashed = { ...edgeStyle, strokeDasharray: '5 4' };
  return (
    <figure style={figureStyle}>
      <svg
        viewBox="0 0 760 450"
        role="img"
        aria-label="The LLM-assisted data modeling process. In data discovery, an agent analyzes sample data and assesses use cases, and the Data Modeling MCP Server finds example data models. The agent then generates a data model. The MCP server validates it; if validation fails, the agent corrects the model and it is validated again. The MCP server visualizes the model, which leads to Cypher generation by the MCP server and to user feedback, which goes back to data model correction."
        style={svgBase}
      >
        <defs>
          <ArrowMarker id="flow-arrow" />
        </defs>

        {/* legend */}
        {Object.entries(roles).map(([key, r], i) => {
          const x = [20, 120, 360][i];
          return (
            <g key={key}>
              <rect x={x} y="12" width="18" height="18" rx="4" style={{ fill: r.fill, stroke: r.stroke, strokeWidth: 1.4 }} />
              <text x={x + 26} y="26" style={{ fill: 'var(--text-muted)', fontFamily: 'inherit', fontSize: 13 }}>
                {r.label}
              </text>
            </g>
          );
        })}

        {/* data discovery group */}
        <rect x="20" y="60" width="240" height="250" rx="14" style={{ fill: 'none', stroke: 'var(--border)', strokeWidth: 1.4 }} />
        <text x="140" y="84" textAnchor="middle" style={{ fill: 'var(--text)', fontFamily: 'inherit', fontSize: 13, fontWeight: 700 }}>
          Data Discovery
        </text>
        <Box x={35} y={100} w={210} role="agent" label="Analyze Sample Data" />
        <Box x={35} y={170} w={210} role="agent" label="Assess Use Cases" />
        <Box x={35} y={240} w={210} role="mcp" label="Find Example Data Models" />

        {/* main flow */}
        <path d="M260 104H306" style={edgeStyle} markerEnd="url(#flow-arrow)" />
        <Box x={310} y={80} w={190} role="agent" label="Generate Data Model" />

        <path d="M405 128V166" style={edgeStyle} markerEnd="url(#flow-arrow)" />
        <Box x={310} y={170} w={190} role="mcp" label="Validate Data Model" />

        <path d="M500 184H546" style={edgeStyle} markerEnd="url(#flow-arrow)" />
        <path d="M550 206H504" style={edgeStyle} markerEnd="url(#flow-arrow)" />
        <Box x={550} y={170} w={190} role="agent" label="Data Model Correction" />

        <path d="M405 218V256" style={edgeStyle} markerEnd="url(#flow-arrow)" />
        <Box x={310} y={260} w={190} role="mcp" label="Data Model Visualization" />

        <path d="M360 308L300 358" style={dashed} markerEnd="url(#flow-arrow)" />
        <path d="M450 308L510 358" style={dashed} markerEnd="url(#flow-arrow)" />
        <Box x={190} y={362} w={180} role="mcp" label="Cypher Generation" />
        <Box x={440} y={362} w={180} role="user" label="User Feedback" />

        <path d="M620 386H690V222" style={edgeStyle} markerEnd="url(#flow-arrow)" />
      </svg>
      <figcaption>
        The agent studies sample data and use cases, then drafts a model that the MCP server checks and draws. When validation fails or the user disagrees, the agent corrects the model and sends it round again.
      </figcaption>
    </figure>
  );
}

const qualityMetrics = [
  { title: 'Structural Metrics', line: 'The shape and richness of the ontology' },
  { title: 'Requirements Fitness', line: 'Answering the right questions effectively' },
  { title: 'Pragmatic Metrics', line: 'Usable and accessible for humans and machines' },
  { title: 'Logical Soundness', line: 'Valid, consistent, and without errors' },
];

function QualityMetricsDiagram() {
  return (
    <figure style={figureStyle}>
      <svg
        viewBox="0 0 480 404"
        role="img"
        aria-label="Measuring ontology quality along four dimensions. Structural metrics: the shape and richness of the ontology. Requirements fitness: answering the right questions effectively. Pragmatic metrics: usable and accessible for humans and machines. Logical soundness: valid, consistent, and without errors."
        style={svgBase}
      >
        <text x="240" y="24" textAnchor="middle" style={{ fill: 'var(--text)', fontFamily: 'inherit', fontSize: 15, fontWeight: 700, letterSpacing: '0.04em' }}>
          MEASURING ONTOLOGY QUALITY
        </text>
        {qualityMetrics.map((m, i) => {
          const y = 44 + i * 90;
          return (
            <g key={m.title}>
              <rect x="10" y={y} width="460" height="76" rx="12" style={{ fill: 'color-mix(in srgb, #34d399 10%, transparent)', stroke: 'var(--border)', strokeWidth: 1.2 }} />
              <circle cx="46" cy={y + 38} r="17" style={{ fill: 'color-mix(in srgb, #34d399 30%, transparent)', stroke: '#34d399', strokeWidth: 1.4 }} />
              <text x="46" y={y + 43.5} textAnchor="middle" style={{ fill: 'var(--text)', fontFamily: 'inherit', fontSize: 15, fontWeight: 700 }}>
                {i + 1}
              </text>
              <text x="78" y={y + 32} style={{ fill: 'var(--text)', fontFamily: 'inherit', fontSize: 16, fontWeight: 700 }}>
                {m.title}
              </text>
              <text x="78" y={y + 55} style={{ fill: 'var(--text-muted)', fontFamily: 'inherit', fontSize: 14.5 }}>
                {m.line}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        Each dimension asks a different question of the same ontology, from its shape to whether it answers what it was built for. An ontology can pass one check and fail another, which is why all four get measured.
      </figcaption>
    </figure>
  );
}

const tocGroups = [
  { id: 'intro', label: 'Introduction' },
  { id: 'why-hard', label: 'Why this is hard' },
  { id: 'building-shared-meaning', label: 'Building shared meaning' },
  { id: 'metadata-extraction', label: 'Step 1: Metadata extraction' },
  { id: 'domain-modeling', label: 'Step 2: Domain modeling' },
  { id: 'ontology', label: 'Step 3: The ontology' },
  { id: 'mapping-layer', label: 'Step 4: The mapping layer' },
  { id: 'process', label: 'How do you run it?' },
  { id: 'measurement', label: 'Semantic discipline requires measurement' },
  { id: 'back-to-the-meeting', label: 'Back to the Monday meeting' },
  { id: 'source', label: 'Source' },
];

const gap = { marginTop: '1rem' };

export function BuildingSharedMeaningArticle() {
  return (
    <>
      <ArticleToc groups={tocGroups} />

      <p className="article-lead" id="intro">
        Ask two teams how many active customers you have, and you may get two different numbers.
      </p>

      <section className="article-panel">
        <p>
          Picture a Monday meeting. Someone asks a simple question: <em>how many active customers do we have?</em> Sales counts every account with a recent order. Finance counts only the accounts that paid an invoice this quarter. Both numbers come from real systems, both are correct by their own rules, and they don&apos;t match.
        </p>
        <p style={gap}>
          Neither database is broken. Each was built to serve one application, and inside that application the word <em>active</em> meant exactly one thing. The trouble starts when the same data has to serve the whole company. In a talk on building shared meaning for knowledge graphs, Jesús Barrasa of Neo4j puts it in two sentences:
        </p>
        <blockquote>
          <p>
            When data only serves an application, structure can be enough. When data must serve an enterprise, meaning becomes essential.
          </p>
        </blockquote>
        <p>
          He calls this the move from application-centric to data-centric, and it comes as four shifts:
        </p>
        <ul className="bullet-list" style={gap}>
          <li>Application-Centric → Data-Centric</li>
          <li>Local optimization → Enterprise reuse</li>
          <li>Model supports one app → Model supports many unknown future uses</li>
          <li>Local meaning → Shared meaning</li>
        </ul>
        <p style={gap}>
          The last shift is the one our Monday meeting is missing. Sales has local meaning, Finance has local meaning, and nobody has shared meaning. So why is it so hard to get?
        </p>
      </section>

      <section className="article-panel">
        <h2 id="why-hard">Why this is hard</h2>
        <p>
          Many teams reach for a knowledge graph at this point. A knowledge graph stores data as things and the named connections between them, so you can add a new kind of connection without redesigning a set of tables. That flexibility is real, but it doesn&apos;t settle what the words mean. As Barrasa puts it:
        </p>
        <blockquote>
          <p>
            Graph brings flexibility but only solid data/knowledge management practices will guarantee semantic clarity.
          </p>
        </blockquote>
        <p>
          Semantic clarity means that every person and every program reading <em>active customer</em> understands the same thing. Four things stand in the way:
        </p>
        <ul className="bullet-list" style={gap}>
          <li>&quot;Active Customer&quot; means different things in Sales and Finance</li>
          <li>Vocabulary divergence: &quot;Supplier&quot; vs &quot;Vendor&quot; ambiguity</li>
          <li>Models mirror source systems, not business reality</li>
          <li>AI amplifies inconsistencies</li>
        </ul>
        <p style={gap}>
          The first is our meeting. The second is the same problem with a different word: one team keeps a list of suppliers, another a list of vendors, and nobody can say for sure whether the two lists hold the same companies. The third explains why the problem survives a move to a graph. If you copy the sales system&apos;s tables into the graph one for one, you&apos;ve moved Sales&apos; definition of a customer, not the business&apos;s.
        </p>
        <p style={gap}>
          The fourth is why this matters more now. Ask an AI agent how many active customers you have, and it won&apos;t hesitate the way a person in the meeting would. It&apos;ll pick whichever table it finds first and answer with confidence. In practice, a mismatch that used to cause one awkward meeting now turns up, unannounced, in every answer the agent gives.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="building-shared-meaning">Building shared meaning</h2>
        <p>Barrasa&apos;s answer is four steps, taken in order:</p>
        <ol className="question-list">
          <li>Understand the structure of your sources</li>
          <li>Model the business reality (domain modeling)</li>
          <li>Formalize and stabilize meaning (ontology)</li>
          <li>Link semantics to data (mapping layer)</li>
        </ol>
        <p>
          After the four steps comes a check that the result is any good, because meaning that nobody measures slowly drifts back into ambiguity. The rest of this post takes the steps in that order and follows our active customer through each one. The first question is the humble one: where does <em>active</em> actually live today?
        </p>
      </section>

      <section className="article-panel">
        <h2 id="metadata-extraction">Step 1: Metadata extraction</h2>
        <p>
          Before anyone can agree on what the data means, you need a map of what data exists. That&apos;s the job of metadata extraction:
        </p>
        <blockquote>
          <p>Capture the structure of the sources providing data to the Knowledge Graph.</p>
        </blockquote>
        <p>
          Metadata is data about data. It isn&apos;t the customer records themselves, but the fact that a table of accounts exists and has a column called <code>status</code>. What you capture depends on the kind of source:
        </p>
        <ul className="bullet-list" style={gap}>
          <li>
            Structured
            <ul className="bullet-list">
              <li>Database, Schema, Table, Column, PK, FK, etc</li>
              <li>Database, Collection, Document, Field, Reference</li>
              <li>…</li>
            </ul>
          </li>
          <li>
            Unstructured
            <ul className="bullet-list">
              <li>Document, Section, Subsection, Fragment, Chart</li>
            </ul>
          </li>
        </ul>
        <p style={gap}>
          The first structured line describes a relational database. PK is the primary key, the column that identifies each row, and FK is a foreign key, a column that points at a row in another table. The second line is the same idea for a document database, which keeps records as documents grouped in collections. Unstructured sources such as reports and contracts get broken into sections, fragments and charts.
        </p>
        <p style={gap}>
          The metadata goes into the graph too, with its own small model, a metadata ontology. Here is one for a relational database:
        </p>
        <MetadataModelDiagram />
        <p>
          Two properties on the Table and Column nodes do most of the work. The <code>description</code> is an LLM-generated description of the column for semantic search: a large language model (LLM) reads the column&apos;s name, type and sample values and writes a sentence about what it holds. The <code>embedding</code> is a vector embedding of that description, a list of numbers that places the sentence in a space where similar meanings sit close together. A ColumnAlias records another name a client uses for the same column.
        </p>
        <p style={gap}>
          In practice, you can now search for &quot;is this customer still active?&quot; and land on the account status column in the sales system and the payment date column in the finance system. You&apos;ve found where the two definitions hide. You haven&apos;t decided which one is right, and that&apos;s a business question, not a database one.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="domain-modeling">Step 2: Domain modeling: capturing business reality</h2>
        <p>
          Domain modeling sets the tables aside and describes the business the way the people in it talk about it. A domain model captures:
        </p>
        <ul className="bullet-list" style={gap}>
          <li>Core business concepts</li>
          <li>Relationships that carry meaning</li>
          <li>Constraints and rules</li>
          <li>Context boundaries</li>
          <li>Consensus language</li>
        </ul>
        <p style={gap}>
          Context boundaries are what settle our meeting. <em>Active customer</em> can mean one thing inside Sales and another inside Finance, and both are legitimate, as long as the model says which context each meaning belongs to. Consensus language is the agreement on which names everyone uses from then on. And a relationship that carries meaning says what the link <em>is</em>, which a bare foreign key never does.
        </p>
        <p style={gap}>Barrasa&apos;s example business domain model comes from legal contracts:</p>
        <DomainModelDiagram />
        <p>
          Notice that nothing in it mentions a table. Country appears at the end of two different links, and the names alone tell you that the law an agreement is governed by and the place an organization is incorporated are not the same fact, even when they point at the same country.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="ontology">Step 3: The ontology: formalizing meaning</h2>
        <p>
          A domain model on a whiteboard is still a drawing. An ontology writes it down formally, so that people and software read it the same way and it stays stable while the systems underneath change. So what&apos;s in an ontology?
        </p>
        <ul className="bullet-list" style={gap}>
          <li>
            <strong>categories, classes, entity types, node types</strong>, such as Customer, Location, Product
          </li>
          <li>
            <strong>properties, attributes, characteristics of categories</strong>, such as customer_id, product_description, latitude
          </li>
          <li>
            <strong>relationships, connections between categories</strong>, such as purchases (Customer - Product)
          </li>
        </ul>
        <p style={gap}>
          Each line gives several names for one idea. It&apos;s the vocabulary problem again, inside the field that sets out to fix it, and a good reason to pick one name and stick to it.
        </p>
        <p style={gap}>
          For our example, the ontology replaces one vague <em>active</em> flag with two named concepts, say an active sales customer and a paying customer, each with its rule written down. Now the Monday question has to say which one it means, and both numbers can sit on the same slide without contradicting each other.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="mapping-layer">Step 4: The mapping layer</h2>
        <p>
          The ontology describes meaning; the data still lives in its source systems. The mapping layer joins the two:
        </p>
        <blockquote>
          <p>Linking the domain concepts with the data assets</p>
        </blockquote>
        <p>
          A mapping says, in effect, that a paying customer in the ontology is an account in the finance system with a paid invoice this quarter. Barrasa&apos;s advice for this layer is short:
        </p>
        <ul className="bullet-list" style={gap}>
          <li>Keep it as simple as possible</li>
          <li>Introduce transformations on the data source side to simplify mappings</li>
          <li>Decide on how to make it actionable: ETL, data access on-demand.</li>
        </ul>
        <p style={gap}>
          The second point means fixing awkward data where it lives. If a date is stored as text, clean it up in the source, for example with a database view, instead of teaching the mapping to parse it. The third is a choice between copying and asking. ETL (extract, transform, load) copies the data into the graph on a schedule, so queries are fast but the copy can go stale. On-demand access leaves the data where it is and fetches it when someone asks, so it&apos;s always current but only as fast as the source.
        </p>
        <p style={gap}>
          In practice, the mapping layer is what lets the ontology stay clean while the systems underneath it are renamed, merged and replaced.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="process">How do you run it?</h2>
        <p>Four steps is a lot to start from cold. The talk gives the (simplified) process:</p>
        <ul className="bullet-list" style={gap}>
          <li>
            Inputs:
            <ul className="bullet-list">
              <li><strong>WHY?</strong> Requirements, Competency questions</li>
              <li><strong>WHAT?</strong> Source data</li>
              <li><strong>HOW?</strong> Pre-existing models (ontologies)</li>
            </ul>
          </li>
          <li>
            Output:
            <ul className="bullet-list">
              <li>New ontology or Extension to existing ontology</li>
              <li>(and mapping rules)</li>
            </ul>
          </li>
        </ul>
        <p style={gap}>
          A competency question is a question the finished model must be able to answer. &quot;How many active customers do we have?&quot; is ours, and writing it down at the start is what forces the Sales and Finance definitions into the open. The HOW input is a reminder to look for an existing ontology to extend before building one from scratch.
        </p>

        <h3>LLMs as accelerators/assistants</h3>
        <p>
          Language models can take on much of the legwork. Barrasa&apos;s data modeling process has three actors: an agent, an LLM working through the steps; a Data Modeling MCP Server, a set of tools the agent can call through the Model Context Protocol (MCP), a standard way for AI agents to use outside tools; and the user.
        </p>
        <ModelingProcessDiagram />
        <p>
          Cypher, at the end of the flow, is Neo4j&apos;s query language, so the server can turn an approved model into the code that builds it. Crucially, the user stays in the loop: their feedback goes straight to correction. The LLM speeds up the drafts. It doesn&apos;t get to decide what <em>active</em> means.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="measurement">Semantic discipline requires measurement</h2>
        <p>The last step is the one most teams skip:</p>
        <ul className="bullet-list" style={gap}>
          <li>Ontologies are knowledge artifacts 🧠, but they&apos;re also software artifacts 💻.</li>
          <li>And like any software, their quality should be measured in a systematic, operationalizable way.</li>
        </ul>
        <QualityMetricsDiagram />
        <p>
          Requirements fitness brings us back to the competency question: can the ontology actually answer &quot;how many active customers do we have?&quot; for both contexts? Logical soundness catches a quieter failure, such as a rule that lets one account be a paying customer and a closed account at the same time. And pragmatic metrics ask whether the agent from the start of this post can find and use the definitions as easily as a person can.
        </p>
      </section>

      <section className="article-panel">
        <h2 id="back-to-the-meeting">Back to the Monday meeting</h2>
        <p>
          Graph flexibility requires semantic discipline, and structure alone does not create shared meaning. That&apos;s why copying both systems into a graph wouldn&apos;t have ended the argument about active customers. Domain modeling captures business reality, which is where Sales and Finance get their separate, named contexts. Ontologies formalize and stabilize that meaning, mapping keeps semantics clean and implementation flexible, and quality must be measured: structurally, pragmatically, and logically.
        </p>
        <p style={gap}>
          Run the meeting again with all of that in place, and the question changes before anyone answers it. Someone asks how many active customers there are; the first reply is &quot;active for Sales, or paying for Finance?&quot;, and both numbers come back from the same graph, each with its rule attached. The AI agent asked the same question gives the same two answers. Well-designed semantics unlock scalable graph, analytics, and AI systems.
        </p>
        <p style={gap}>The database was never the hard part. The word was.</p>
      </section>

      <section className="article-panel">
        <h2 id="source">Source</h2>
        <p>
          Based on the slides from a talk by Jesús Barrasa, Neo4j, on moving from application-centric to data-centric data and building shared meaning for knowledge graphs. The diagrams are redrawn from his slides.
        </p>
      </section>
    </>
  );
}
