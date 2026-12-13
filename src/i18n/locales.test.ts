import { expect, it } from 'vitest';
import de from './locales/de.json';
import en from './locales/en.json';

const keys = (value: unknown, path = ''): string[] =>
  typeof value === 'object' && value !== null
    ? Object.entries(value).flatMap(([key, child]) => keys(child, `${path}.${key}`))
    : [path];

it('hat auf Deutsch und Englisch dieselben Texte', () => {
  expect(keys(en).sort()).toEqual(keys(de).sort());
});
