import { afterEach, describe, expect, it } from 'bun:test';
import { readFile } from 'fs/promises';
import { Jimp } from 'jimp';
import { resizeImageIfNeeded } from '../src/resize';

afterEach(() => {
  delete process.env['INPUT_RESIZE-WIDTH'];
  delete process.env['INPUT_RESIZE-HEIGHT'];
});

describe('resizeImageIfNeeded', () => {
  it('matches the transparent-pixel resize baseline', async () => {
    process.env['INPUT_RESIZE-WIDTH'] = '16';
    const input = await readFile(
      new URL('./fixtures/transparent-input.png', import.meta.url)
    );
    const expectedBuffer = await readFile(
      new URL('./fixtures/transparent-resized.png', import.meta.url)
    );

    const actualBuffer = await resizeImageIfNeeded(input, {
      read: Jimp.read.bind(Jimp)
    });
    const [actual, expected] = await Promise.all([
      Jimp.read(actualBuffer),
      Jimp.read(expectedBuffer)
    ]);

    expect({
      width: actual.bitmap.width,
      height: actual.bitmap.height
    }).toEqual({ width: 16, height: 16 });
    expect(actual.bitmap.data).toEqual(expected.bitmap.data);
  });
});
