import { Bot, FileText, GraduationCap, Repeat, Scale, Sparkles, TrendingUp, User } from 'lucide-react';

// A vertical pipeline in two lanes.
// Left lane (the main line): base model → step 1 → SFT model → step 3 → RLHF model.
// Right lane (the branch): step 2 turns the SFT model's answers into the reward model, which feeds step 3.
const MODEL_W = 250;
const MODEL_H = 72;

function Model({ cx, y, icon: Icon, name, sub, tone }) {
  const x = cx - MODEL_W / 2;
  const cy = y + MODEL_H / 2;
  return (
    <g className={`rp-model rp-model--${tone}`}>
      <rect x={x} y={y} width={MODEL_W} height={MODEL_H} rx={MODEL_H / 2} />
      <circle cx={x + 38} cy={cy} r="23" className="rp-model__disc" />
      <Icon x={x + 26} y={cy - 12} size={24} strokeWidth={1.75} className="rp-model__icon" aria-hidden="true" />
      <text x={x + 74} y={cy - 3} className="rp-model__name">
        {name}
      </text>
      <text x={x + 74} y={cy + 17} className="rp-muted rp-small">
        {sub}
      </text>
    </g>
  );
}

function Stage({ x, y, w, h, step, title, children }) {
  return (
    <g className="rp-stage">
      <rect x={x} y={y} width={w} height={h} rx="16" />
      <text x={x + 24} y={y + 32} className="rp-step">
        {step}
      </text>
      <text x={x + 24} y={y + 56} className="rp-title">
        {title}
      </text>
      {children}
    </g>
  );
}

function Row({ x, y, icon: Icon, lines, tone, mutedSecond }) {
  return (
    <g>
      <Icon x={x} y={y - 16} size={21} strokeWidth={1.75} className={`rp-row-icon rp-row-icon--${tone}`} aria-hidden="true" />
      <text x={x + 34} y={y} className="rp-text">
        {lines.map((line, i) => (
          <tspan key={line} x={x + 34} dy={i === 0 ? 0 : 20} className={mutedSecond && i > 0 ? 'rp-muted' : undefined}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function Arrow({ d, label, lx, ly, anchor = 'start' }) {
  return (
    <g className="rp-flow">
      <path d={d} markerEnd="url(#rp-arrow)" />
      {label && (
        <text x={lx} y={ly} textAnchor={anchor} className="rp-muted rp-small rp-flow__label">
          {label}
        </text>
      )}
    </g>
  );
}

export function RlhfPipelineDiagram() {
  const L = 240; // centre of the left lane
  const R = 680; // centre of the right lane

  return (
    <figure className="rlhf-pipe">
      <div className="rlhf-pipe__scroll">
        <svg
          viewBox="0 0 900 980"
          role="img"
          aria-label="The RLHF pipeline. A base model goes through step 1, where it learns from labellers' good answers, and becomes the SFT model. In step 2 the SFT model writes four answers, a labeller ranks them, and the rankings train the reward model. In step 3 a copy of the SFT model answers new questions, the reward model scores each answer, and PPO adjusts the copy towards higher scores, thousands of times, with no person watching. The result is the RLHF model. Steps 2 and 3 can repeat."
        >
          <defs>
            <marker id="rp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M0,0 L10,5 L0,10 z" className="rp-arrowhead" />
            </marker>
          </defs>

          {/* ── Left lane ─────────────────────────────── */}
          <Model cx={L} y={24} icon={Bot} name="Base model" sub="guesses the next word" tone="base" />
          <Arrow d={`M${L},96 V142`} />

          <Stage x={50} y={146} w={380} h={200} step="STEP 1" title="Show it how">
            <Row x={74} y={108 + 146} icon={User} tone="person" lines={['A labeller writes a good answer']} />
            <Row x={74} y={146 + 146} icon={FileText} tone="plain" lines={['…for many different questions']} />
            <Row x={74} y={184 + 146} icon={GraduationCap} tone="plain" lines={['The model learns from them (SFT)']} />
          </Stage>
          <Arrow d={`M${L},346 V392`} label="produces" lx={L + 12} ly={374} />

          <Model cx={L} y={396} icon={Bot} name="SFT model" sub="copies good answers" tone="sft" />
          <Arrow d={`M${L},468 V556`} label="a copy goes in" lx={L + 12} ly={516} />

          <Stage x={50} y={560} w={380} h={306} step="STEP 3" title="Practise against the judge">
            <Row x={74} y={104 + 560} icon={Bot} tone="sft" lines={['A copy of the SFT model answers', 'a new question']} />
            <Row x={74} y={164 + 560} icon={Scale} tone="rm" lines={['The reward model scores the answer']} />
            <Row x={74} y={204 + 560} icon={TrendingUp} tone="plain" lines={['PPO adjusts the copy towards', 'higher-scoring answers']} />
            <Row x={74} y={264 + 560} icon={Repeat} tone="plain" mutedSecond lines={['Thousands of rounds,', 'with no person watching']} />
          </Stage>
          <Arrow d={`M${L},866 V890`} />

          <Model cx={L} y={894} icon={Sparkles} name="RLHF model" sub="e.g. InstructGPT" tone="final" />

          {/* ── Right lane ────────────────────────────── */}
          <Arrow d={`M${L + MODEL_W / 2},432 H${R - 172}`} label="writes answers" lx={(L + MODEL_W / 2 + R - 172) / 2} ly={422} anchor="middle" />

          <Stage x={R - 170} y={300} w={340} h={260} step="STEP 2" title="Teach a judge">
            <Row x={R - 146} y={404} icon={Bot} tone="sft" lines={['The SFT model writes four answers']} />
            {['A', 'B', 'C', 'D'].map((l, i) => (
              <g key={l} className="rp-chip">
                <rect x={R - 112 + i * 42} y={420} width={32} height={36} rx="6" />
                <text x={R - 96 + i * 42} y={443} textAnchor="middle">
                  {l}
                </text>
              </g>
            ))}
            <Row x={R - 146} y={496} icon={User} tone="person" mutedSecond lines={['A labeller ranks them', 'C > A > D > B']} />
          </Stage>
          <Arrow d={`M${R},560 V626`} label="trains" lx={R + 12} ly={598} />

          <Model cx={R} y={630} icon={Scale} name="Reward model" sub="the judge" tone="rm" />
          <Arrow d={`M${R - MODEL_W / 2},666 H432`} label="scores answers" lx={(R - MODEL_W / 2 + 432) / 2} ly={656} anchor="middle" />

          {/* ── Repeat loop ───────────────────────────── */}
          <path d={`M${L + MODEL_W / 2},930 H870 V270 H${R} V296`} className="rp-loop" markerEnd="url(#rp-arrow)" />
          <text x={620} y={898} textAnchor="middle" className="rp-loop-label">
            Repeat: rank the new model&apos;s answers,
          </text>
          <text x={620} y={918} textAnchor="middle" className="rp-loop-label">
            train a new judge, run step 3 again
          </text>
        </svg>
      </div>
      <figcaption>
        Each step leaves behind a trained model that the next step needs. The SFT model writes the answers, the reward
        model judges them, and step 3 turns a copy of the SFT model into the final RLHF model.
      </figcaption>
    </figure>
  );
}
