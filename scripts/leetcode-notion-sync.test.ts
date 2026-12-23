import { describe, expect, it } from 'vitest';
import { extractProblemSlugs, slugFromLeetCodeUrl } from './leetcode-notion-sync';

describe('extractProblemSlugs', () => {
  it('reads zero-padded and plain problem folders', () => {
    expect(extractProblemSlugs(['0217-contains-duplicate/solution.ts', '1-two-sum/README.md'])).toEqual([
      'contains-duplicate',
      'two-sum',
    ]);
  });

  it('ignores non-problem folders and root files', () => {
    expect(
      extractProblemSlugs([
        'app/page.tsx',
        'practice/foo.ts',
        '.github/workflows/x.yml',
        'README.md',
        '0001-two-sum.ts',
      ]),
    ).toEqual([]);
  });

  it('matches nested file paths and collapses duplicates', () => {
    expect(
      extractProblemSlugs([
        '0200-number-of-islands/src/a.ts',
        '0200-number-of-islands/README.md',
        '0200-number-of-islands/src/b.ts',
      ]),
    ).toEqual(['number-of-islands']);
  });
});

describe('slugFromLeetCodeUrl', () => {
  it('returns the slug from a problem URL', () => {
    expect(slugFromLeetCodeUrl('https://leetcode.com/problems/two-sum-ii/description/')).toBe('two-sum-ii');
  });

  it('reads URLs saved without https://', () => {
    expect(slugFromLeetCodeUrl('leetcode.com/problems/contains-duplicate/')).toBe('contains-duplicate');
  });

  it('returns undefined for non-problem or invalid URLs', () => {
    expect(slugFromLeetCodeUrl('https://leetcode.com/u/someone/')).toBeUndefined();
    expect(slugFromLeetCodeUrl('not a url')).toBeUndefined();
  });
});
