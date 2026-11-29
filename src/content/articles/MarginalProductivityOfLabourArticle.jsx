import { useEffect, useRef, useState } from 'react';

const gap = { marginTop: '1rem' };

const figureStyle = {
  margin: '1.5rem 0',
  padding: '1rem',
  border: '1px solid var(--border)',
  borderRadius: '16px',
};

const svgText = { fill: 'var(--text)', fontFamily: 'inherit' };
const svgMuted = { fill: 'var(--text-muted)', fontFamily: 'inherit' };

const bakery = [
  { workers: 1, bread: 50 },
  { workers: 2, bread: 110 },
  { workers: 3, bread: 165 },
  { workers: 4, bread: 210 },
  { workers: 5, bread: 245 },
];

const PRICE = 40;

const marginal = bakery.slice(1).map((row, i) => ({
  worker: ['2nd', '3rd', '4th', '5th'][i],
  mpl: row.bread - bakery[i].bread,
}));

const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
const ORD = ['1st', '2nd', '3rd', '4th', '5th'];

// Starts the draw-in animation the first time the chart scrolls into view.
function useInView() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSeen(true);
      return undefined;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

// True on phone-width screens, where the charts get a narrower canvas so labels stay legible.
function useNarrow() {
  const query = '(max-width: 640px)';
  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && !!window.matchMedia && window.matchMedia(query).matches,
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

// A theme-aware line chart. Points are { key, x, y }; `active` is the key of the
// highlighted point, shared between charts so they light up together.
function LineChart({
  points,
  yMax,
  yStep,
  xLabel,
  yLabel,
  title,
  format = String,
  color = 'var(--accent)',
  steps = false,
  stepColor = 'var(--accent-purple)',
  showDeltas = false,
  active = null,
  onActive = () => {},
  drawn = true,
  ariaLabel,
  width: W = 640,
  height: H = 340,
  fs = 1,
}) {
  const m = { left: 58 + 14 * fs, right: steps ? 64 : 34, top: title ? 40 + 16 * fs : 34, bottom: 46 + 20 * fs };
  const plotW = W - m.left - m.right;
  const plotH = H - m.top - m.bottom;
  const x = (i) => m.left + (i * plotW) / (points.length - 1);
  const y = (v) => m.top + plotH - (v / yMax) * plotH;
  const ticks = [];
  for (let v = 0; v <= yMax; v += yStep) ticks.push(v);
  const line = points.map((p, i) => `${i ? 'L' : 'M'}${x(i)} ${y(p.y)}`).join(' ');
  const area = `${line} L${x(points.length - 1)} ${y(0)} L${x(0)} ${y(0)} Z`;
  const activeIdx = points.findIndex((p) => p.key === active);
  const colW = plotW / (points.length - 1);

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={ariaLabel}
      className={`mpl-chart${drawn ? ' is-drawn' : ''}`}
      style={{ width: '100%', height: 'auto', display: 'block' }}
      onMouseLeave={() => onActive(null)}
    >
      {title && (
        <text x={W / 2} y={16 + 12 * fs} textAnchor="middle" style={{ ...svgText, fontSize: 16 * fs, fontWeight: 700 }}>
          {title}
        </text>
      )}

      {ticks.map((v) => (
        <g key={v}>
          <line x1={m.left} x2={W - m.right} y1={y(v)} y2={y(v)} stroke="var(--border)" strokeWidth="1" />
          <text x={m.left - 10} y={y(v) + 4 * fs} textAnchor="end" style={{ ...svgMuted, fontSize: 12 * fs }}>
            {format(v)}
          </text>
        </g>
      ))}

      {points.map((p, i) => (
        <text
          key={`x-${p.key}`}
          x={x(i)}
          y={y(0) + 22 * fs}
          textAnchor="middle"
          style={{ ...(i === activeIdx ? svgText : svgMuted), fontSize: 13 * fs, fontWeight: i === activeIdx ? 700 : 400 }}
        >
          {p.x}
        </text>
      ))}
      <text x={m.left + plotW / 2} y={H - 8} textAnchor="middle" style={{ ...svgMuted, fontSize: 13 * fs }}>
        {xLabel}
      </text>
      <text
        x={14 * fs}
        y={m.top + plotH / 2}
        textAnchor="middle"
        transform={`rotate(-90 ${14 * fs} ${m.top + plotH / 2})`}
        style={{ ...svgMuted, fontSize: 13 * fs }}
      >
        {yLabel}
      </text>

      {activeIdx >= 0 && (
        <line
          x1={x(activeIdx)}
          x2={x(activeIdx)}
          y1={m.top}
          y2={y(0)}
          stroke="var(--border-strong)"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
      )}

      <path className="mpl-chart__fade" d={area} fill={color} fillOpacity="0.07" />

      {steps &&
        points.slice(1).map((p, j) => {
          const i = j + 1;
          const prev = points[j].y;
          const on = i === activeIdx;
          return (
            <g key={`s-${p.key}`} className="mpl-chart__fade">
              <g style={{ opacity: activeIdx >= 0 && !on ? 0.45 : 1, transition: 'opacity 0.2s ease' }}>
              <polygon
                points={`${x(j)},${y(prev)} ${x(i)},${y(prev)} ${x(i)},${y(p.y)}`}
                fill={stepColor}
                fillOpacity={on ? 0.22 : 0.1}
              />
              <line x1={x(j)} x2={x(i)} y1={y(prev)} y2={y(prev)} stroke={stepColor} strokeWidth="1.2" strokeDasharray="3 4" />
              <line x1={x(i)} x2={x(i)} y1={y(prev)} y2={y(p.y)} stroke={stepColor} strokeWidth={on ? 4 : 3} strokeLinecap="round" />
              <text
                x={x(i) + 8}
                y={(y(prev) + y(p.y)) / 2 + 5 * fs}
                style={{ fill: stepColor, fontFamily: 'inherit', fontSize: 13 * fs, fontWeight: 700 }}
              >
                +{format(p.y - prev)}
              </text>
              </g>
            </g>
          );
        })}

      <path
        className="mpl-chart__line"
        d={line}
        pathLength="1"
        fill="none"
        stroke={color}
        strokeWidth="3"
        strokeLinejoin="round"
        strokeLinecap="round"
      />

      {showDeltas &&
        points.slice(1).map((p, j) => {
          const d = p.y - points[j].y;
          return (
            <text
              key={`d-${p.key}`}
              className="mpl-chart__fade"
              x={(x(j) + x(j + 1)) / 2}
              y={(y(p.y) + y(points[j].y)) / 2 + 24 * fs}
              textAnchor="middle"
              style={{ ...svgMuted, fontSize: 12.5 * fs, fontStyle: 'italic' }}
            >
              {d > 0 ? `+${format(d)}` : `−${format(-d)}`}
            </text>
          );
        })}

      {points.map((p, i) => {
        const on = i === activeIdx;
        return (
          <g key={`p-${p.key}`} className="mpl-chart__fade">
            <circle cx={x(i)} cy={y(p.y)} r={on ? 8 : 5.5} fill={on ? color : 'var(--bg)'} stroke={color} strokeWidth="3" />
            <text
              x={x(i)}
              y={y(p.y) - 14}
              textAnchor="middle"
              style={{ ...svgText, fontSize: (on ? 15 : 13.5) * fs, fontWeight: on ? 800 : 600 }}
            >
              {format(p.y)}
            </text>
          </g>
        );
      })}

      {points.map((p, i) => (
        <rect
          key={`hit-${p.key}`}
          x={x(i) - colW / 2}
          y={m.top}
          width={colW}
          height={plotH + 30 * fs}
          fill="transparent"
          tabIndex={0}
          aria-label={`${ORD[p.key - 1]} baker: ${format(p.y)}`}
          style={{ cursor: 'pointer', outline: 'none' }}
          onMouseEnter={() => onActive(p.key)}
          onFocus={() => onActive(p.key)}
          onClick={() => onActive(p.key)}
        />
      ))}
    </svg>
  );
}

function pairReadout(key) {
  if (key == null) return 'Point at a baker, or tap one, to see how the two charts line up.';
  const i = key - 1;
  if (i === 0) {
    return (
      <>
        <strong>1st baker</strong> works alone and bakes 50 loaves a day. There&rsquo;s no earlier baker to compare with, so the 1st baker has no point on the <em>Marginal product</em> chart.
      </>
    );
  }
  const add = bakery[i].bread - bakery[i - 1].bread;
  const prevAdd = i > 1 ? bakery[i - 1].bread - bakery[i - 2].bread : null;
  return (
    <>
      <strong>{ORD[i]} baker</strong>: the daily total goes from {bakery[i - 1].bread} to {bakery[i].bread} loaves on the <em>Total output</em> chart. That rise of{' '}
      <strong>{add} loaves</strong> is this baker&rsquo;s point on the <em>Marginal product</em> chart
      {prevAdd == null
        ? ', 10 more than the 1st baker made alone.'
        : `, ${prevAdd - add} fewer than the ${ORD[i - 1]} baker added.`}
    </>
  );
}

function BakeryChartPair() {
  const [active, setActive] = useState(null);
  const [ref, seen] = useInView();
  const size = useNarrow() ? { width: 400, height: 360, fs: 1.3 } : { width: 520, height: 420, fs: 1.2 };
  return (
    <figure ref={ref} className="chart-breakout" style={figureStyle}>
      <div className="chart-pair">
        <LineChart
          {...size}
          title="Total output"
          points={bakery.map((r) => ({ key: r.workers, x: r.workers, y: r.bread }))}
          yMax={250}
          yStep={50}
          xLabel="Number of workers"
          yLabel="Bread per day"
          steps
          active={active}
          onActive={setActive}
          drawn={seen}
          ariaLabel="Line chart of total bread produced per day against the number of workers: 1 worker makes 50, 2 make 110, 3 make 165, 4 make 210 and 5 make 245. The rise from each worker to the next is drawn as a step: +60, +55, +45 and +35."
        />
        <div className="chart-pair__divider" aria-hidden="true" />
        <LineChart
          {...size}
          title="Marginal product"
          color="var(--accent-purple)"
          points={marginal.map((r, i) => ({ key: i + 2, x: r.worker, y: r.mpl }))}
          yMax={70}
          yStep={10}
          xLabel="Additional worker"
          yLabel="Extra bread per day"
          showDeltas
          active={active}
          onActive={setActive}
          drawn={seen}
          ariaLabel="Line chart of the marginal product of each additional worker: the 2nd worker adds 60 breads, the 3rd adds 55, the 4th adds 45 and the 5th adds 35. The line falls with every hire, by 5, then 10, then 10."
        />
      </div>
      <p className="chart-readout" aria-live="polite">
        {pairReadout(active)}
      </p>
      <figcaption>
        Each new baker raises the bakery&rsquo;s daily total, so the line on the <em>Total output</em> chart keeps rising, but by less with every hire. The <em>Marginal product</em> chart plots that increase on its own: the second baker adds 60 loaves, and the fifth adds only 35.
      </figcaption>
    </figure>
  );
}

function VmpChart() {
  const [active, setActive] = useState(null);
  const [ref, seen] = useInView();
  const row = marginal[(active ?? 0) - 2];
  const size = useNarrow() ? { width: 420, height: 340, fs: 1.35 } : { width: 760, height: 400, fs: 1.15 };
  return (
    <figure ref={ref} style={figureStyle}>
      <LineChart
        {...size}
        points={marginal.map((r, i) => ({ key: i + 2, x: r.worker, y: r.mpl * PRICE }))}
        yMax={2800}
        yStep={400}
        format={rupees}
        xLabel="Additional worker"
        yLabel="Value added per day"
        active={active}
        onActive={setActive}
        drawn={seen}
        ariaLabel="Line chart of the value of marginal product at ₹40 per bread: the 2nd worker adds ₹2,400 a day, the 3rd ₹2,200, the 4th ₹1,800 and the 5th ₹1,400."
      />
      <p className="chart-readout" aria-live="polite">
        {row ? (
          <>
            <strong>{row.worker} baker</strong>: {row.mpl} extra loaves &times; ₹{PRICE} = <strong>{rupees(row.mpl * PRICE)}</strong> a day.
          </>
        ) : (
          'Point at a baker, or tap one, to see the sum behind each point.'
        )}
      </p>
      <figcaption>Value of marginal product at ₹40 a loaf: the same falling line as before, priced in rupees.</figcaption>
    </figure>
  );
}

function Fraction({ top, bottom }) {
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', alignItems: 'center', verticalAlign: 'middle', margin: '0 0.3em' }}>
      <span style={{ padding: '0 0.3em', borderBottom: '1.5px solid currentColor' }}>{top}</span>
      <span style={{ padding: '0 0.3em' }}>{bottom}</span>
    </span>
  );
}

export function MarginalProductivityOfLabourArticle() {
  return (
    <>
      <p className="article-lead">
        Every business that hires has to answer the same question sooner or later: what does one more person actually add? Economists have a name for the answer. It&rsquo;s the <strong>Marginal Productivity of Labour (MPL)</strong>, also called the <strong>Marginal Product of Labour</strong>: <strong>the additional output produced when one more worker is employed, while keeping other factors of production constant.</strong>
      </p>

      <section className="article-panel">
        <p>
          Two words in that definition do most of the work. <em>Marginal</em> means &ldquo;at the edge&rdquo;: not what the whole team produces, but what changes when the last person joins. And the <em>other factors of production</em> are everything else the work needs, such as the equipment, the space and the raw materials. Holding them fixed is the point. If you hired a new worker and bought a new machine on the same day, you couldn&rsquo;t tell which of the two made the extra output.
        </p>
      </section>

      <section className="article-panel">
        <h2>A simple example</h2>
        <p>Imagine you own a bakery. Your ovens and your counter space stay the same, and you hire one baker at a time.</p>

        <div className="table-wrap" style={{ marginTop: '1.25rem' }}>
          <table>
            <thead>
              <tr>
                <th>Number of workers</th>
                <th>Bread produced per day</th>
              </tr>
            </thead>
            <tbody>
              {bakery.map((row) => (
                <tr key={row.workers}>
                  <td>{row.workers}</td>
                  <td>{row.bread}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p style={gap}>
          At first glance, more workers simply means more bread. But the interesting part is the gap between one row and the next. Now look at the additional production contributed by each new worker:
        </p>

        <div className="table-wrap" style={{ marginTop: '1.25rem' }}>
          <table>
            <thead>
              <tr>
                <th>Additional worker</th>
                <th>Marginal productivity</th>
              </tr>
            </thead>
            <tbody>
              {marginal.map((row) => (
                <tr key={row.worker}>
                  <td>{row.worker} worker</td>
                  <td>{row.mpl} breads</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <BakeryChartPair />

        <p>
          Notice something interesting: as you hire more workers, each additional worker contributes less additional output. The second baker added 60 loaves; the fifth adds only 35. That isn&rsquo;t because the fifth baker is worse at the job. With the ovens and the counter fixed, every new person has a little less of them to work with, so more of the day goes on waiting for an oven or sharing a workbench. (That&rsquo;s the usual explanation. The table itself only tells us <em>that</em> the extra output shrinks, not why.)
        </p>
        <p style={gap}>
          This is an example of the <strong>Law of Diminishing Marginal Returns</strong>: if you keep hiring while the ovens and counter space stay the same, each new worker eventually adds less than the one before. Note the word <em>eventually</em>: the decline doesn&rsquo;t have to start with the second hire. In our bakery, the first baker made 50 loaves alone and the second added 60, so the second hire added more than the first. The decline starts with the third worker, who adds 55.
        </p>
      </section>

      <section className="article-panel">
        <h2>The economic formula</h2>
        <p>The second table was quietly doing a calculation, and it&rsquo;s worth writing down:</p>

        <p style={{ textAlign: 'center', fontSize: '1.35em', margin: '1.5rem 0', fontStyle: 'italic' }}>
          MPL ={' '}
          <Fraction top="ΔQ" bottom="ΔL" />
        </p>

        <p>Where:</p>
        <ul className="bullet-list" style={{ marginTop: '0.5rem' }}>
          <li><strong>MPL</strong> = Marginal Product of Labour</li>
          <li><strong>ΔQ</strong> = Change in total output</li>
          <li><strong>ΔL</strong> = Change in number of workers</li>
        </ul>

        <p style={gap}>
          The symbol Δ (the Greek letter delta) is shorthand for &ldquo;change in&rdquo;. In our bakery, going from three workers to four takes output from 165 to 210 loaves, so ΔQ is 45 and ΔL is 1, and the MPL of the fourth worker is 45 &divide; 1 = 45 loaves. In practice ΔL is usually one person, which is why MPL reads as &ldquo;what the next worker adds&rdquo;.
        </p>
      </section>

      <section className="article-panel">
        <h2>One important distinction</h2>
        <p>There are two related concepts:</p>
        <ol className="bullet-list" style={{ marginTop: '0.5rem' }}>
          <li><strong>Marginal Productivity:</strong> How much additional output does one more worker produce?</li>
          <li><strong>Value of Marginal Product (VMP):</strong> What is the monetary value of that additional output?</li>
        </ol>

        <p style={gap}>
          The difference matters because loaves don&rsquo;t pay wages; money does. For example, if an additional worker produces 50 breads (as our first baker did) and each bread sells for ₹40:
        </p>

        <p style={{ textAlign: 'center', fontSize: '1.15em', margin: '1.25rem 0' }}>
          Value of Marginal Product = 50 &times; ₹40 = <strong>₹2,000</strong>
        </p>

        <p>
          Run the rest of the bakery&rsquo;s numbers through the same sum and the falling line comes back, this time in rupees per day.
        </p>

        <VmpChart />

        <p>
          This concept is particularly important in understanding how businesses decide how many employees to hire and how much they can afford to pay them. A new worker pays for themselves as long as the value they add each day is at least what they cost each day. Because that value falls with every hire, there comes a point where the next baker would cost more than the bread they add, and that&rsquo;s where a sensible bakery stops hiring.
        </p>
        <p style={gap}>
          The fifth baker isn&rsquo;t worse at baking than the second. They just arrived when the oven was already busy.
        </p>
      </section>
    </>
  );
}
