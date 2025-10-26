import { createWriteStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { pipeline } from 'node:stream/promises';

const write = async () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);
  const filePath = path.join(dirname, 'files', 'fileToWrite.txt');

  const stream = createWriteStream(filePath, { encoding: 'utf-8' });

  try {
    await pipeline(process.stdin, stream);
  } 
  catch (err) {
    throw new Error(err.message);
  }
};

await write();
