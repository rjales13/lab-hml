import { describe, expect, it } from 'vitest';
import pt from '../../messages/pt.json';
import en from '../../messages/en.json';
import de from '../../messages/de.json';

type Tree = { [key: string]: string | Tree };

const flatten = (tree: Tree, prefix = ''): string[] =>
  Object.entries(tree).flatMap(([key, value]) =>
    typeof value === 'string'
      ? [`${prefix}${key}`]
      : flatten(value, `${prefix}${key}.`)
  );

// Names of the arguments a message expects: `{name}` and `{name, plural, ...}`.
const placeholders = (text: string) =>
  [
    ...new Set([...text.matchAll(/\{(\w+)\s*[,}]/g)].map(([, name]) => name)),
  ].sort();

const leaves = (tree: Tree, prefix = ''): Record<string, string> =>
  Object.fromEntries(
    Object.entries(tree).flatMap(([key, value]) =>
      typeof value === 'string'
        ? [[`${prefix}${key}`, value]]
        : Object.entries(leaves(value, `${prefix}${key}.`))
    )
  );

describe.each([
  ['en', en],
  ['de', de],
])('%s catalog', (_name, catalog) => {
  it('has exactly the same keys as the Portuguese catalog', () => {
    expect(flatten(catalog).sort()).toEqual(flatten(pt).sort());
  });

  it('keeps the same interpolation placeholders as the Portuguese catalog', () => {
    const base = leaves(pt);
    const current = leaves(catalog);

    for (const key of Object.keys(base)) {
      expect(placeholders(current[key]), key).toEqual(placeholders(base[key]));
    }
  });

  it('has no empty translations', () => {
    expect(Object.values(leaves(catalog)).every((v) => v.trim() !== '')).toBe(
      true
    );
  });
});
