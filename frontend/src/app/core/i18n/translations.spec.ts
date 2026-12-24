import en from '../../../../public/i18n/en.json';
import ka from '../../../../public/i18n/ka.json';
import ru from '../../../../public/i18n/ru.json';
import { SERVICES } from '../data/services.data';

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

/** Flattens to "path" -> shape signature (type, and length for arrays). */
function shape(value: Json, path = '', out = new Map<string, string>()): Map<string, string> {
  if (Array.isArray(value)) {
    out.set(path, `array:${value.length}`);
  } else if (value !== null && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) {
      shape(child, path ? `${path}.${key}` : key, out);
    }
  } else {
    out.set(path, typeof value);
  }
  return out;
}

function emptyValues(value: Json, path = ''): string[] {
  if (typeof value === 'string') {
    return value.trim() ? [] : [path];
  }
  if (Array.isArray(value)) {
    return value.flatMap((child, i) => emptyValues(child, `${path}[${i}]`));
  }
  if (value !== null && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      emptyValues(child, path ? `${path}.${key}` : key),
    );
  }
  return [];
}

describe('translations', () => {
  const reference = shape(en as Json);

  for (const [code, file] of Object.entries({ ka, ru })) {
    it(`${code}.json has exactly the same keys and list lengths as en.json`, () => {
      const current = shape(file as Json);
      const missing = [...reference.keys()].filter(
        (key) => current.get(key) !== reference.get(key),
      );
      const extra = [...current.keys()].filter((key) => !reference.has(key));
      expect({ missing, extra }).toEqual({ missing: [], extra: [] });
    });
  }

  for (const [code, file] of Object.entries({ en, ka, ru })) {
    it(`${code}.json has no empty strings`, () => {
      expect(emptyValues(file as Json)).toEqual([]);
    });
  }

  it('covers every service in the data model', () => {
    for (const service of SERVICES) {
      expect(en.services.items[service.key].title).toBeTruthy();
    }
  });
});
