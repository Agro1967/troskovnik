import { describe, it, expect } from 'vitest';
import { readFileText } from './read-file-text';

describe('readFileText', () => {
  it('reads UTF-8', async () => {
    const file = new Blob([new TextEncoder().encode('Šabac;Čačak')]);
    expect(await readFileText(file)).toBe('Šabac;Čačak');
  });

  it('falls back to windows-1250 when the bytes are not UTF-8', async () => {
    // "Šđčćž" in windows-1250
    const file = new Blob([new Uint8Array([0x8a, 0xf0, 0xe8, 0xe6, 0x9e])]);
    expect(await readFileText(file)).toBe('Šđčćž');
  });
});
