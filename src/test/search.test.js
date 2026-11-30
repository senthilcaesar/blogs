import { filterPosts } from '../lib/posts';
import searchIndex from 'virtual:search-index';
import { posts } from '../data/posts';

const slugs = (list) => list.map((p) => p.slug);
const SLUG = 'support-to-engineering-agent-pipeline';

describe('post search', () => {
  it('matches a term written without its space or hyphen', () => {
    const sample = [{ slug: 'a', title: 'Notes on Fabric IQ', excerpt: '', category: 'AI', tags: [] }];
    expect(slugs(filterPosts(sample, 'FabricIQ', 'All'))).toEqual(['a']);
    expect(slugs(filterPosts(sample, 'fabric-iq', 'All'))).toEqual(['a']);
  });

  it('matches words that only appear inside a post', () => {
    const sample = [{ slug: 'a', title: 'Card title', excerpt: '', category: 'AI', tags: [] }];
    const index = { a: 'the ontology records where each table lives in onelake' };
    expect(slugs(filterPosts(sample, 'OneLake', 'All', index))).toEqual(['a']);
    expect(slugs(filterPosts(sample, 'OneLake', 'All'))).toEqual([]);
  });

  it('does not match a short query inside other words of the post body', () => {
    const sample = [{ slug: 'a', title: 'Card title', excerpt: '', category: 'Health', tags: [] }];
    const index = { a: 'she said they maintain it' };
    expect(filterPosts(sample, 'ai', 'All', index)).toEqual([]);
  });

  it('indexes the real article text, so FoundryIQ finds the pipeline post', () => {
    expect(searchIndex[SLUG]).toContain('agentic retrieval');
    expect(slugs(filterPosts(posts, 'FoundryIQ', 'All', searchIndex))).toContain(SLUG);
    expect(slugs(filterPosts(posts, 'FabricIQ', 'All', searchIndex))).toContain(SLUG);
    expect(slugs(filterPosts(posts, 'OneLake', 'All', searchIndex))).toContain(SLUG);
  });
});
