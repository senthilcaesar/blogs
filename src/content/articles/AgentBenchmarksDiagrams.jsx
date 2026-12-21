import { Bot, Check, X } from 'lucide-react';

// Theme-aware redraws of the three benchmark diagrams. Every colour comes from
// the site's CSS tokens, so they follow light and dark mode.

const RESULTS = [true, false, true, true, false, true, true, false, true, false];
const VERSIONS = [
  ['A', 6],
  ['B', 8],
  ['C', 4],
  ['D', 9],
  ['E', 5],
];

// 1 · Ten tasks run through the agent; six pass, so the score is 6/10.
export function TaskScoreDiagram() {
  const top = 24;
  const step = 48;
  const rowY = (i) => top + i * step + 18;
  const cx = 450;
  const cy = rowY(4.5);
  const passed = RESULTS.filter(Boolean).length;

  return (
    <svg
      className="abd"
      viewBox="0 0 900 520"
      role="img"
      aria-label={`An agent runs ten tasks; ${passed} pass and ${10 - passed} fail, giving a score of ${passed}/10`}
    >
      {RESULTS.map((_, i) => (
        <path
          key={`in-${i}`}
          className="abd-line"
          d={`M 200 ${rowY(i)} C 300 ${rowY(i)}, 330 ${cy}, 400 ${cy}`}
        />
      ))}
      {RESULTS.map((_, i) => (
        <path
          key={`out-${i}`}
          className="abd-line"
          d={`M 500 ${cy} C 570 ${cy}, 600 ${rowY(i)}, 684 ${rowY(i)}`}
        />
      ))}

      {RESULTS.map((_, i) => (
        <g key={`task-${i}`} className="abd-box">
          <rect x="20" y={rowY(i) - 18} width="180" height="36" rx="8" />
          <text x="40" y={rowY(i) + 5} className="abd-text">
            Task {i + 1}
          </text>
        </g>
      ))}

      <g className="abd-agent">
        <circle cx={cx} cy={cy} r="50" />
        <Bot x={cx - 30} y={cy - 30} size={60} strokeWidth={1.5} aria-hidden="true" />
      </g>

      {RESULTS.map((pass, i) => {
        const Icon = pass ? Check : X;
        return (
          <g key={`res-${i}`} className={pass ? 'abd-pass' : 'abd-fail'}>
            <circle cx="700" cy={rowY(i)} r="16" />
            <Icon x={700 - 10} y={rowY(i) - 10} size={20} strokeWidth={2.25} aria-hidden="true" />
          </g>
        );
      })}

      <text x="830" y={cy + 18} textAnchor="middle" className="abd-score">
        <tspan className="abd-score__num">{passed}</tspan>
        <tspan className="abd-score__of">/10</tspan>
      </text>
    </svg>
  );
}

// 2 · The same benchmark scored across five versions of the agent.
export function VersionScoresDiagram() {
  const best = Math.max(...VERSIONS.map(([, s]) => s));
  return (
    <svg
      className="abd"
      viewBox="0 0 900 150"
      role="img"
      aria-label={`Benchmark scores for five agent versions: ${VERSIONS.map(([v, s]) => `${v} ${s}/10`).join(', ')}`}
    >
      {VERSIONS.map(([version, score], i) => {
        const x = 90 + i * 180;
        return (
          <g key={version} className={score === best ? 'abd-version abd-version--best' : 'abd-version'}>
            <text x={x} y="78" textAnchor="middle" className="abd-score">
              <tspan className="abd-score__num">{score}</tspan>
              <tspan className="abd-score__of">/10</tspan>
            </text>
            <text x={x} y="122" textAnchor="middle" className="abd-text abd-text--soft">
              Version {version}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

// 3 · The hill-climbing loop: change, run, look at the failures, repeat.
export function HillClimbLoopDiagram() {
  const W = 260;
  const H = 64;
  const boxes = [
    { label: 'Make a change', x: 450, y: 60 },
    { label: 'Run the benchmark', x: 700, y: 300 },
    { label: 'Look at the failures', x: 200, y: 300 },
  ];
  return (
    <svg
      className="abd"
      viewBox="0 0 900 370"
      role="img"
      aria-label="A loop: make a change, run the benchmark, look at the failures, then make another change"
    >
      <defs>
        <marker id="abd-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" className="abd-arrowhead" />
        </marker>
      </defs>

      <path className="abd-flow" d="M 540 100 L 660 258" markerEnd="url(#abd-arrow)" />
      <path className="abd-flow" d="M 562 300 L 338 300" markerEnd="url(#abd-arrow)" />
      <path className="abd-flow" d="M 240 258 L 360 100" markerEnd="url(#abd-arrow)" />

      {boxes.map(({ label, x, y }) => (
        <g key={label} className="abd-box">
          <rect x={x - W / 2} y={y - H / 2} width={W} height={H} rx="10" />
          <text x={x} y={y + 7} textAnchor="middle" className="abd-text abd-text--lg">
            {label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export function AgentBenchmarksDiagramStyles() {
  return (
    <style>{`
      .abd {
        display: block;
        width: 100%;
        height: auto;
        margin: 1.25rem 0;
        padding: 1.25rem;
        box-sizing: border-box;
        background: var(--surface-strong);
        border: 1px solid var(--border);
        border-radius: 16px;
        font-family: var(--font-article);
      }
      .ab-refresher {
        margin: 1.25rem 0;
        padding: 1.1rem 1.4rem;
        background: color-mix(in srgb, #7dd3fc 14%, var(--surface-strong));
        border: 1px solid var(--border);
        border-radius: 16px;
        box-shadow: 5px 5px 12px -6px rgba(0, 0, 0, 0.22);
      }
      .ab-refresher > p { margin-top: 0; }
      .ab-eval-highlight {
        background: color-mix(in srgb, #facc15 24%, transparent);
        padding: 0.12em 0.3em;
        border-radius: 3px;
        -webkit-box-decoration-break: clone;
        box-decoration-break: clone;
      }
      .ab-refresher > ul { margin-bottom: 0; }
      .ab-task-parts {
        margin: 1rem 0 1.25rem;
        padding: 1rem 1.4rem;
        background: var(--surface-strong);
        border: 1px solid var(--border);
        border-radius: 14px;
        box-shadow: 4px 4px 10px -5px rgba(0, 0, 0, 0.2);
      }
      .ab-task-parts > p { margin-top: 0; }
      .ab-task-parts > ul { margin-bottom: 0; }
      .abd-line {
        fill: none;
        stroke: var(--text-muted);
        stroke-width: 1.25;
        opacity: 0.45;
      }
      .abd-box rect {
        fill: var(--surface-soft);
        stroke: var(--border-strong);
        stroke-width: 1.25;
      }
      .abd-text {
        fill: var(--text);
        font-size: 17px;
      }
      .abd-text--lg { font-size: 22px; }
      .abd-text--soft { fill: var(--text-soft); font-size: 19px; }
      .abd-agent circle {
        fill: var(--surface-soft);
        stroke: var(--border-strong);
        stroke-width: 1.5;
      }
      .abd-agent svg { color: var(--text); }
      .abd-pass circle,
      .abd-fail circle {
        fill: var(--surface-strong);
        stroke-width: 1.5;
      }
      .abd-pass circle { stroke: var(--success); }
      .abd-pass svg { color: var(--success); }
      .abd-fail circle { stroke: var(--border-strong); }
      .abd-fail svg { color: var(--text-muted); }
      .abd-score { font-size: 64px; font-weight: 500; }
      .abd-score__num { fill: var(--text); }
      .abd-score__of { fill: var(--text-muted); }
      .abd-version--best .abd-score__num { fill: var(--accent); }
      .abd-version--best .abd-text--soft { fill: var(--accent); }
      .abd-flow {
        fill: none;
        stroke: var(--text-muted);
        stroke-width: 2;
      }
      .abd-arrowhead { fill: var(--text-muted); }
    `}</style>
  );
}
