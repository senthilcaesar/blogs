// Add new terms to the end of this list; each one renders as its own card.
const terms = [
  {
    term: 'Semantic Indexing',
    definition:
      'Semantic indexing is a method of organizing and retrieving data by understanding its contextual and conceptual meaning rather than relying solely on exact keyword matches. This is possible with advanced techniques like vectorization, which represent data points numerically and enable the clustering of semantically similar items in a multi-dimensional space. Rather than relying solely on keyword or lexical matching, the semantic index performs meaning-based retrieval of your data.',
  },
];

export function TerminologiesArticle() {
  return (
    <section className="article-stack">
      {terms.map(({ term, definition }) => (
        <article className="insight-card" key={term}>
          <div>
            <h3 style={{ marginTop: 0 }}>{term}</h3>
            <p>{definition}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
