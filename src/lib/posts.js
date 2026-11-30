// "FabricIQ", "fabric iq" and "fabric-iq" should all find "Fabric IQ", so a
// query also matches with spaces and punctuation stripped from both sides.
const compact = (text) => text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Text inside a post is long, so a short query like "ai" would match almost
// every post as a fragment of other words ("said", "maintain"). There, a match
// must start at a word boundary, and the space-insensitive match only kicks in
// for queries long enough not to match by accident.
const MIN_COMPACT_CONTENT = 5;

function matchesContent(content, query, compactQuery) {
  if (!content) return false;
  const wordStart = new RegExp(`(^|[^\\p{L}\\p{N}])${escapeRegExp(query)}`, 'u');
  if (wordStart.test(content)) return true;
  return compactQuery.length >= MIN_COMPACT_CONTENT && compact(content).includes(compactQuery);
}

// contentIndex is optional: slug → plain text of the post's article, so a
// search also finds words inside a post, not only on its card.
export function filterPosts(posts, query, activeCategory, contentIndex = {}) {
  const normalizedQuery = query.trim().toLowerCase();
  const compactQuery = compact(normalizedQuery);

  return posts.filter((post) => {
    const matchesCategory =
      activeCategory === 'All' || post.category === activeCategory;
    if (!matchesCategory) return false;
    if (!normalizedQuery) return true;

    const card = [post.title, post.excerpt, post.category, ...(post.tags ?? [])]
      .join(' ')
      .toLowerCase();

    return (
      card.includes(normalizedQuery) ||
      (compactQuery.length > 0 && compact(card).includes(compactQuery)) ||
      matchesContent(contentIndex[post.slug], normalizedQuery, compactQuery)
    );
  });
}

export function getDailySpotlight(posts, date = new Date()) {
  if (!posts.length) {
    return null;
  }

  const normalizedDay = Date.UTC(
    date.getUTCFullYear(),
    date.getUTCMonth(),
    date.getUTCDate(),
  );
  const dayNumber = Math.floor(normalizedDay / 86400000);
  return posts[dayNumber % posts.length];
}
