import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const calculateHash = async () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);
  const filePath = path.join(dirname, 'files', 'fileToCalculateHashFor.txt');

  try {
    const hash = createHash('sha256');
    const stream = createReadStream(filePath);

    for await (const chunk of stream) {
      hash.update(chunk);
    }
    
    console.log(hash.digest('hex'));
  } catch {
    throw new Error('FS operation failed');
  }
};

await calculateHash();
