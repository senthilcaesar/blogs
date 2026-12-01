import { useEffect, useState } from 'react';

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

// Add new terms to the end of this list; each one renders as its own card.
// A term can carry an optional `figure` component, drawn under its definition.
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
];

export function TerminologiesArticle() {
  return (
    <section className="article-stack">
      {terms.map(({ term, definition, figure: Figure }) => (
        <article className="insight-card" key={term}>
          <div style={{ minWidth: 0, flex: 1 }}>
            <h3 style={{ marginTop: 0 }}>{term}</h3>
            <p>{definition}</p>
            {Figure && <Figure />}
          </div>
        </article>
      ))}
    </section>
  );
}
