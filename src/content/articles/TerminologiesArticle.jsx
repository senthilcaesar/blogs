import { useEffect, useId, useState } from 'react';
import { NotepadText } from 'lucide-react';

// True on phone-width screens, where diagrams stack their panels vertically.
function useNarrow() {
  const query = '(max-width: 640px)';
  const [narrow, setNarrow] = useState(
    () =>
      typeof window !== 'undefined' &&
      !!window.matchMedia &&
      window.matchMedia(query).matches,
  );
  useEffect(() => {
    if (!window.matchMedia) return undefined;
    const mq = window.matchMedia(query);
    const update = () => setNarrow(mq.matches);
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return narrow;
}

// A dotted term that shows a short definition on hover or keyboard focus.
function TermTip({ children, tip }) {
  const tooltipId = useId();
  return (
    <span className="term-tip" tabIndex={0} aria-describedby={tooltipId}>
      {children}
      <span id={tooltipId} role="tooltip" className="term-tip__bubble">
        {tip}
      </span>
    </span>
  );
}

const mambaTip =
  'Mamba is a neural network architecture built on State Space Models (SSMs) designed as a fast, linear-time alternative to Transformers for long sequences like text, audio, and genomics';

const ink = { fill: 'var(--text)', fontFamily: 'var(--font-article)' };
const muted = { fill: 'var(--text-muted)', fontFamily: 'var(--font-article)' };
const mono = { fill: 'var(--text-soft)', fontFamily: 'var(--font-mono)' };
const line = { stroke: 'var(--border-strong)', strokeWidth: 1.5, fill: 'none' };

// Each panel is drawn in its own box (width set per panel, shared height),
// then placed side by side on wide screens or stacked on phones.
const PANEL_H = 360;
const SIDE_W = 210;
const ONTOLOGY_W = 510;

function PanelFrame({ width, title, subtitle }) {
  return (
    <>
      <rect
        x="0"
        y="0"
        width={width}
        height={PANEL_H}
        rx="12"
        fill="var(--surface-soft)"
        stroke="var(--border)"
      />
      <text x="18" y="30" fontSize="15" fontWeight="600" style={ink}>
        {title}
      </text>
      <text x="18" y="49" fontSize="12" style={muted}>
        {subtitle}
      </text>
    </>
  );
}

function RawDataPanel() {
  const rows = [
    ['cust_id', '10482'],
    ['ord_id', '5571'],
    ['line_no', '1'],
    ['prod_id', '42'],
    ['cat_id', '8'],
    ['ship_via', '3'],
    ['emp_id', '7'],
  ];
  return (
    <>
      <PanelFrame width={SIDE_W} title="Raw data" subtitle="Columns without meaning" />
      <rect x="18" y="84" width="174" height="248" rx="8" fill="var(--surface-strong)" stroke="var(--border-strong)" />
      <text x="32" y="108" fontSize="12" fontWeight="600" style={mono}>
        orders_tbl
      </text>
      <line x1="18" y1="120" x2="192" y2="120" {...line} />
      {rows.map(([col, val], i) => (
        <g key={col}>
          <text x="32" y={146 + i * 28} fontSize="12" style={mono}>
            {col}
          </text>
          <text x="178" y={146 + i * 28} fontSize="12" textAnchor="end" style={muted}>
            {val}
          </text>
        </g>
      ))}
    </>
  );
}

// Ontology: business concepts and the named relationships between them.
const PILL_H = 28;
const concepts = {
  customer: { x: 74, y: 104, w: 96, label: 'Customer' },
  order: { x: 74, y: 160, w: 96, label: 'Order' },
  manager: { x: 74, y: 216, w: 112, label: 'Account Manager' },
  shipper: { x: 275, y: 104, w: 100, label: 'Shipper' },
  detail: { x: 275, y: 160, w: 100, label: 'Order Detail' },
  product: { x: 444, y: 160, w: 92, label: 'Product' },
  category: { x: 444, y: 216, w: 92, label: 'Category' },
};

const edge = (id) => concepts[id];
const right = (id) => edge(id).x + edge(id).w / 2;
const left = (id) => edge(id).x - edge(id).w / 2 - 2;
const top = (id) => edge(id).y - PILL_H / 2 - 2;
const bottom = (id) => edge(id).y + PILL_H / 2;

// [path, label, label x, label y, text-anchor]
const relations = [
  [`M74 ${bottom('customer')} V${top('order')}`, 'Places Order', 82, 136, 'start'],
  [`M74 ${bottom('order')} V${top('manager')}`, 'has Account Manager', 82, 192, 'start'],
  [`M${right('order')} 160 H${left('detail')}`, 'has Detail', 196, 154, 'middle'],
  [
    `M${right('order')} 154 C180 154 180 104 ${left('shipper')} 104`,
    'Order Shipper',
    219,
    96,
    'end',
  ],
  [`M${right('detail')} 160 H${left('product')}`, 'for Product', 362, 154, 'middle'],
  [`M444 ${bottom('product')} V${top('category')}`, 'Product Category', 436, 192, 'end'],
];

// Semantic model: which raw column carries which business concept.
const mappings = [
  ['cust_id', 'Customer'],
  ['ord_id', 'Order'],
  ['line_no', 'Order Detail'],
  ['prod_id', 'Product'],
  ['cat_id', 'Category'],
  ['ship_via', 'Shipper'],
  ['emp_id', 'Account Manager'],
];

const halo = {
  ...muted,
  stroke: 'var(--surface-soft)',
  strokeWidth: 4,
  paintOrder: 'stroke',
  strokeLinejoin: 'round',
};
const sectionLabel = {
  ...muted,
  fontSize: 10,
  fontWeight: 600,
  letterSpacing: '0.08em',
};

function ContextPanel() {
  return (
    <>
      <PanelFrame width={ONTOLOGY_W} title="Business context" subtitle="Ontology + semantic model" />
      <text x="18" y="76" style={sectionLabel}>
        ONTOLOGY
      </text>
      {relations.map(([d, label, lx, ly, anchor]) => (
        <g key={label}>
          <path d={d} stroke="var(--border-strong)" strokeWidth="1.5" fill="none" markerEnd="url(#sm-arrow)" />
          <text x={lx} y={ly} fontSize="10.5" textAnchor={anchor} style={halo}>
            {label}
          </text>
        </g>
      ))}
      {Object.entries(concepts).map(([key, { x, y, w, label }]) => (
        <g key={key}>
          <rect
            x={x - w / 2}
            y={y - PILL_H / 2}
            width={w}
            height={PILL_H}
            rx={PILL_H / 2}
            fill="var(--surface-strong)"
            stroke="var(--accent)"
            strokeWidth="1.5"
          />
          <text x={x} y={y + 4} fontSize="11.5" fontWeight="600" textAnchor="middle" style={ink}>
            {label}
          </text>
        </g>
      ))}
      <line x1="18" y1="248" x2={ONTOLOGY_W - 18} y2="248" stroke="var(--border)" />
      <text x="18" y="268" style={sectionLabel}>
        SEMANTIC MODEL
      </text>
      {mappings.map(([col, concept], i) => (
        <text key={col} x={18 + (i % 3) * 160} y={292 + Math.floor(i / 3) * 22} fontSize="11">
          <tspan style={mono}>{col}</tspan>
          <tspan style={muted}> → </tspan>
          <tspan style={ink} fontWeight="600">
            {concept}
          </tspan>
        </text>
      ))}
    </>
  );
}

function Reader({ y, label }) {
  return (
    <g>
      <rect x="18" y={y} width="174" height="62" rx="8" fill="var(--surface-strong)" stroke="var(--border-strong)" />
      <text x="32" y={y + 20} fontSize="12.5" fontWeight="600" style={ink}>
        {label}
      </text>
      <text x="32" y={y + 37} fontSize="11" style={muted}>
        Customer → Order
      </text>
      <text x="32" y={y + 52} fontSize="11" style={muted}>
        → Order Detail → Product
      </text>
    </g>
  );
}

function SharedPanel() {
  return (
    <>
      <PanelFrame width={SIDE_W} title="Shared understanding" subtitle="One meaning for all" />
      <text x={SIDE_W / 2} y="106" fontSize="11.5" fontStyle="italic" textAnchor="middle" style={muted}>
        “What did customer 10482 buy?”
      </text>
      <Reader y={126} label="AI agent" />
      <text x={SIDE_W / 2} y="220" fontSize="13" fontWeight="600" textAnchor="middle" fill="var(--success)" fontFamily="var(--font-article)">
        = same answer =
      </text>
      <Reader y={238} label="Your team" />
    </>
  );
}

function SemanticMeaningDiagram() {
  const narrow = useNarrow();
  const gap = 40;
  const panels = [
    { Panel: RawDataPanel, w: SIDE_W },
    { Panel: ContextPanel, w: ONTOLOGY_W },
    { Panel: SharedPanel, w: SIDE_W },
  ];
  const widest = Math.max(...panels.map((p) => p.w));
  const width = narrow
    ? widest + 20
    : panels.reduce((sum, p) => sum + p.w, 0) + gap * 2 + 20;
  const height = narrow ? PANEL_H * 3 + gap * 2 + 20 : PANEL_H + 20;

  let cursor = 10;
  const placed = panels.map((p, i) => {
    const x = narrow ? 10 + (widest - p.w) / 2 : cursor;
    const y = narrow ? 10 + i * (PANEL_H + gap) : 10;
    cursor += p.w + gap;
    return { ...p, x, y };
  });

  return (
    <figure style={{ margin: '1.5rem 0 0.5rem' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label="Raw columns such as cust_id, ord_id and prod_id map through a semantic model to an ontology where a Customer places an Order, an Order has an Order Detail, a Shipper and an Account Manager, an Order Detail is for a Product, and a Product has a Category, so an AI agent and your team read the data the same way."
        style={{ display: 'block', margin: '0 auto' }}
      >
        <defs>
          <marker id="sm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--border-strong)" />
          </marker>
          <marker id="sm-flow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
          </marker>
        </defs>
        {placed.map(({ Panel, x, y }, i) => (
          <g key={i} transform={`translate(${x} ${y})`}>
            <Panel />
          </g>
        ))}
        {[0, 1].map((i) => {
          const a = placed[i];
          const b = placed[i + 1];
          const [x1, y1, x2, y2] = narrow
            ? [width / 2, a.y + PANEL_H + 6, width / 2, b.y - 6]
            : [a.x + a.w + 6, a.y + PANEL_H / 2, b.x - 6, b.y + PANEL_H / 2];
          return (
            <line
              key={i}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="var(--accent)"
              strokeWidth="2"
              markerEnd="url(#sm-flow)"
            />
          );
        })}
      </svg>
    </figure>
  );
}

// State-space model: read one word at a time, update a fixed-size state,
// and use that state to work out the next word.
const ssmSteps = [
  { word: 'The', next: 'cat', bars: [0.35, 0.6, 0.2, 0.45] },
  { word: 'cat', next: 'sat', bars: [0.7, 0.4, 0.55, 0.3] },
  { word: 'sat', next: 'on', bars: [0.5, 0.8, 0.35, 0.6] },
  { word: 'on', next: 'the', bars: [0.3, 0.55, 0.75, 0.45] },
  { word: 'the', next: 'mat', bars: [0.6, 0.35, 0.5, 0.85] },
];
const SSM_IN_W = 70;
const SSM_IN_H = 30;
const SSM_STATE_W = 84;
const SSM_STATE_H = 44;

function SsmState({ x, y, bars }) {
  const barW = 10;
  const gap = 7;
  const total = bars.length * barW + (bars.length - 1) * gap;
  const maxH = 26;
  const base = y + maxH / 2;
  return (
    <g>
      <rect
        x={x - SSM_STATE_W / 2}
        y={y - SSM_STATE_H / 2}
        width={SSM_STATE_W}
        height={SSM_STATE_H}
        rx="10"
        fill="var(--surface-strong)"
        stroke="var(--accent)"
        strokeWidth="1.5"
      />
      {bars.map((v, i) => (
        <rect
          key={i}
          x={x - total / 2 + i * (barW + gap)}
          y={base - v * maxH}
          width={barW}
          height={v * maxH}
          rx="2"
          fill="var(--accent)"
          opacity="0.75"
        />
      ))}
    </g>
  );
}

function StateSpaceDiagram() {
  const narrow = useNarrow();
  const n = ssmSteps.length;

  // Wide: steps run left to right. Narrow: steps run top to bottom.
  const step = narrow ? 92 : 120;
  const first = narrow ? 76 : 140;
  const width = narrow ? 340 : first + (n - 1) * step + 70;
  const height = narrow ? first + (n - 1) * step + 50 : 286;
  const pos = (i) =>
    narrow
      ? { inX: 55, stateX: 170, outX: 285, y: first + i * step }
      : { x: first + i * step, outY: 52, stateY: 148, inY: 244 };

  const arrow = { stroke: 'var(--border-strong)', strokeWidth: 1.5, markerEnd: 'url(#ssm-arrow)' };
  const carry = { stroke: 'var(--accent)', strokeWidth: 2, markerEnd: 'url(#ssm-carry)' };

  return (
    <figure style={{ margin: '1.5rem 0 0.5rem' }}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        width="100%"
        role="img"
        aria-label="A state-space model reads the sentence 'The cat sat on the' one word at a time. After each word it updates a small state of the same size and passes it on to the next step. At every step it uses the state to work out the next word: cat, sat, on, the, mat."
        style={{ display: 'block', margin: '0 auto', maxWidth: narrow ? 420 : 720 }}
      >
        <defs>
          <marker id="ssm-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--border-strong)" />
          </marker>
          <marker id="ssm-carry" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" fill="var(--accent)" />
          </marker>
        </defs>

        {narrow
          ? [
              ['Input', 55],
              ['State', 170],
              ['Next word', 285],
            ].map(([label, x]) => (
              <text key={label} x={x} y="26" fontSize="12" fontWeight="600" textAnchor="middle" style={muted}>
                {label}
              </text>
            ))
          : [
              ['Next word', 52],
              ['State', 148],
              ['Input', 244],
            ].map(([label, y]) => (
              <text key={label} x="14" y={y + 4} fontSize="12" fontWeight="600" style={muted}>
                {label}
              </text>
            ))}

        {ssmSteps.map(({ word, next, bars }, i) => {
          const p = pos(i);
          const isLast = i === n - 1;
          const [inX, inY] = narrow ? [p.inX, p.y] : [p.x, p.inY];
          const [stX, stY] = narrow ? [p.stateX, p.y] : [p.x, p.stateY];
          const [outX, outY] = narrow ? [p.outX, p.y] : [p.x, p.outY];

          // Arrow ends sit just outside each box.
          const inToState = narrow
            ? [inX + SSM_IN_W / 2 + 2, inY, stX - SSM_STATE_W / 2 - 4, stY]
            : [inX, inY - SSM_IN_H / 2 - 2, stX, stY + SSM_STATE_H / 2 + 4];
          const stateToOut = narrow
            ? [stX + SSM_STATE_W / 2 + 2, stY, outX - SSM_IN_W / 2 - 4, outY]
            : [stX, stY - SSM_STATE_H / 2 - 2, outX, outY + SSM_IN_H / 2 + 4];
          const toNext = narrow
            ? [stX, stY + SSM_STATE_H / 2 + 2, stX, stY + step - SSM_STATE_H / 2 - 4]
            : [stX + SSM_STATE_W / 2 + 2, stY, stX + step - SSM_STATE_W / 2 - 4, stY];

          return (
            <g key={word + i}>
              <line x1={inToState[0]} y1={inToState[1]} x2={inToState[2]} y2={inToState[3]} {...arrow} />
              <line x1={stateToOut[0]} y1={stateToOut[1]} x2={stateToOut[2]} y2={stateToOut[3]} {...arrow} />
              {!isLast && <line x1={toNext[0]} y1={toNext[1]} x2={toNext[2]} y2={toNext[3]} {...carry} />}

              <rect
                x={inX - SSM_IN_W / 2}
                y={inY - SSM_IN_H / 2}
                width={SSM_IN_W}
                height={SSM_IN_H}
                rx="8"
                fill="var(--surface-strong)"
                stroke="var(--border-strong)"
              />
              <text x={inX} y={inY + 4} fontSize="12.5" fontWeight="600" textAnchor="middle" style={ink}>
                {word}
              </text>

              <SsmState x={stX} y={stY} bars={bars} />
              {i === 0 && (
                <text
                  x={stX + 9}
                  y={stY + SSM_STATE_H / 2 + 20}
                  fontSize="11"
                  fontStyle="italic"
                  style={halo}
                >
                  numbers, not words
                </text>
              )}

              <rect
                x={outX - SSM_IN_W / 2}
                y={outY - SSM_IN_H / 2}
                width={SSM_IN_W}
                height={SSM_IN_H}
                rx={SSM_IN_H / 2}
                fill="none"
                stroke="var(--border-strong)"
                strokeDasharray="4 3"
              />
              <text x={outX} y={outY + 4} fontSize="12.5" textAnchor="middle" style={muted}>
                {next}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption
        style={{
          marginTop: '0.75rem',
          fontSize: '0.9rem',
          color: 'var(--text-muted)',
          textAlign: 'center',
        }}
      >
        The model reads “The cat sat on the” one word at a time. After each word, it updates
        the same small state and passes it on. Then it uses that state to work out the next word.
      </figcaption>
    </figure>
  );
}

// A "Notes" button that shows or hides a term's note. The note flips down from
// its top edge when it opens and flips back up when it closes.
const FLIP_OUT_MS = 420;

function NotesToggle({ children }) {
  // 'closed' → hidden; 'open' → flipping down / shown; 'closing' → flipping up.
  const [phase, setPhase] = useState('closed');
  const noteId = useId();
  const open = phase === 'open';

  // Hide the note once the flip-up finishes. The timer is a fallback for
  // browsers (and reduced-motion settings) where no animationend event fires.
  useEffect(() => {
    if (phase !== 'closing') return undefined;
    const timer = setTimeout(() => setPhase('closed'), FLIP_OUT_MS);
    return () => clearTimeout(timer);
  }, [phase]);

  const toggle = () => setPhase((p) => (p === 'open' ? 'closing' : 'open'));

  return (
    <div className="notes-toggle">
      <button
        type="button"
        className="notes-toggle__button"
        aria-expanded={open}
        aria-controls={noteId}
        onClick={toggle}
      >
        <NotepadText className="notes-toggle__icon" size={17} aria-hidden="true" />
        <span className="notes-toggle__label">{open ? 'Hide notes' : 'Notes'}</span>
      </button>
      <div
        id={noteId}
        className={`notes-toggle__panel notes-toggle__panel--${phase}`}
        hidden={phase === 'closed'}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget && phase === 'closing') setPhase('closed');
        }}
      >
        {children}
      </div>
    </div>
  );
}

// Add new terms to the end of this list; each one renders as its own card.
// A term can carry an optional `figure` component, drawn under its definition,
// and an optional `note`, hidden behind a "Notes" button under the figure.
const terms = [
  {
    term: 'Semantic Indexing',
    definition:
      'Semantic indexing is a method of organizing and retrieving data by understanding its contextual and conceptual meaning rather than relying solely on exact keyword matches. This is possible with advanced techniques like vectorization, which represent data points numerically and enable the clustering of semantically similar items in a multi-dimensional space. Rather than relying solely on keyword or lexical matching, the semantic index performs meaning-based retrieval of your data.',
  },
  {
    term: 'Create Semantic Meaning',
    definition:
      'Add business context to data through ontologies and semantic models, so agents understand data the same way your teams do. This way, agents interpret data using business language, relationships, properties and rules, not raw technical tables.',
    figure: SemanticMeaningDiagram,
  },
  {
    term: 'State-Space Models',
    definition: (
      <>
        State-space models are designed to process sequences of data. A sequence is anything that comes in order, like the words in a sentence or the readings from a sensor. The model reads a sequence one step at a time. As it goes, it keeps a short summary of everything it has seen so far. That summary is called the state. At each new step, the model updates the state and uses it to work out what comes next. Transformers, the design behind most AI chat tools, work differently. They compare every word with every other word, so the work grows very fast as the text gets longer. A state-space model only carries its summary forward, so the work grows in step with the length. That makes it a good fit for very long sequences.{' '}
        <TermTip tip={mambaTip}>Mamba</TermTip> is a well-known example.
      </>
    ),
    figure: StateSpaceDiagram,
    note: (
      <aside className="sticky-note" aria-label="Note: what the state saves">
        <div className="sticky-note__paper">
          <h4 className="sticky-note__title">So will “The cat” be saved as the state?</h4>
          <p>
            Not as the words themselves. The model never saves the text “The cat” anywhere. The
            state is a fixed-size list of numbers, and after each word the model mixes that word
            into those numbers.
          </p>
          <ul className="sticky-note__checks">
            <li>
              After “The”: the numbers hold something like “a sentence is starting, and a noun
              probably comes next.”
            </li>
            <li>
              After “cat”: the model updates the same numbers. Now they hold something like “the
              subject is an animal, and an action probably comes next.”
            </li>
          </ul>
          <p>
            So the state is a summary of what has mattered so far, not a copy of it. That’s why it
            can stay the same size whether the model has read two words or two million. Because
            the space is fixed, some details fade as new words come in. The model learns during
            training what is worth keeping. Transformers make the opposite trade: they keep every
            word, which costs more but loses nothing.
          </p>
        </div>
      </aside>
    ),
  },
];

export function TerminologiesArticle() {
  return (
    <section className="article-stack">
      {terms.map(({ term, definition, figure: Figure, note }) => (
        <article className="insight-card" key={term}>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3 style={{ marginTop: 0 }}>{term}</h3>
            <p>{definition}</p>
            {Figure && <Figure />}
            {note && <NotesToggle>{note}</NotesToggle>}
          </div>
        </article>
      ))}
    </section>
  );
}
