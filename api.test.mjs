import assert from 'node:assert/strict';
import { unlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

import { uploadFileRequest } from './api.mjs';

test('uploadFileRequest sends the image MIME type', async (t) => {
  const filePath = join(tmpdir(), `visionary-cli-${Date.now()}.PNG`);
  await writeFile(filePath, Buffer.from([0x89, 0x50, 0x4e, 0x47]));

  const originalFetch = globalThis.fetch;
  t.after(async () => {
    globalThis.fetch = originalFetch;
    await unlink(filePath);
  });

  globalThis.fetch = async (_url, init) => {
    const file = init.body.get('file');
    assert.equal(file.name, filePath.split('/').at(-1));
    assert.equal(file.type, 'image/png');
    return new Response(JSON.stringify({ ok: true, data: { Location: 'example.com/image.png' } }));
  };

  const result = await uploadFileRequest({ token: 'test-token' }, '/api/articles/images', filePath);
  assert.equal(result.Location, 'example.com/image.png');
});
