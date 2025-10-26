import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const read = async () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);
  const filePath = path.join(dirname, 'files', 'fileToRead.txt');

  const stream = createReadStream(filePath, { encoding: 'utf-8' });

  try {
    await new Promise((resolve, reject) => {
      stream.pipe(process.stdout);
      stream.on('end', () => {
        process.stdout.write('\n');
        resolve();
      });
      stream.on('error', reject);
    });
  } catch (err) {
    throw new Error(err.message);
  }
};

await read();
