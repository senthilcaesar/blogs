const modelCityImg = new URL(
  '../../../images/knowledge-driven-model-city.webp',
  import.meta.url,
).href;

const dashList = { listStyleType: '"-  "' };

export function KnowledgeDrivenExportModelArticle() {
  return (
    <>
      <p>
        A knowledge-driven export model is an economic strategy where a country earns money from the rest of the world by selling expertise, innovation, intellectual property, and high-tech services rather than just raw materials or factory goods.
      </p>
      <p>
        Instead of exporting things you dig out of the ground (like coal or cotton) or assemble with labor (like basic t-shirts), you export what your people know.
      </p>

      <h2>How it works in practice</h2>
      <ul style={dashList}>
        <li>
          <strong className='lead-label'>High-value services:</strong> Exporting software, IT consulting, engineering design, financial services, and R&amp;D (like India's IT sector or the UK's financial services).
        </li>
        <li>
          <strong className='lead-label'>Intellectual property and licensing:</strong> Creating patents, software code, pharmaceuticals, or media that can be sold globally over and over without shipping physical boxes.
        </li>
        <li>
          <strong className='lead-label'>Advanced manufacturing:</strong> Making products that are hard to copy because they rely on deep science and engineering—like semiconductors, jet engines, or precision medical devices (think Germany, Switzerland, or South Korea).
        </li>
      </ul>

      <h2>Why countries aim for it</h2>
      <ul style={dashList}>
        <li>
          <strong className='lead-label'>Better margins:</strong> Knowledge scales cheaply. Once you write a piece of software or invent a drug, selling it to the next million customers costs almost nothing compared to mining another million tons of iron ore.
        </li>
        <li>
          <strong className='lead-label'>Higher wages:</strong> These industries pay more because they rely on specialized skills rather than low-cost labor.
        </li>
        <li>
          <strong className='lead-label'>Resilience:</strong> Countries aren't as vulnerable to commodity price swings or competitors undercutting them on labor.
        </li>
      </ul>

      <h2>What it takes to build one</h2>
      <p>
        You can't just flip a switch and get this model. It usually requires:
      </p>
      <ul style={dashList}>
        <li>Strong universities and technical education.</li>
        <li>Heavy investment in research and development (R&amp;D).</li>
        <li>Reliable digital and physical infrastructure.</li>
        <li>Legal systems that protect intellectual property.</li>
      </ul>
      <p>
        The trade-off? It takes decades to build, and it can widen income inequality if only a small, highly educated slice of the workforce gets to participate in the export boom.
      </p>

      <img
        src={modelCityImg}
        alt='A model city titled "Knowledge-Driven Expert Model". Walkways link a Central Intelligence Center to six buildings: Research & Innovation, Data & Analytics, Engineering & Tech, Finance & Economics, Legal & Compliance, and Strategy & Operations.'
        style={{ display: 'block', width: '100%', height: 'auto', marginTop: '1.5rem' }}
      />
    </>
  );
}
