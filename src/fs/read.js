import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';

const read = async () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);
  const filePath = path.join(dirname, 'files', 'fileToRead.txt');

  try {
    await fs.access(filePath);
    const content = await fs.readFile(filePath, 'utf-8');
    console.log(content);

  } catch {
    throw new Error('FS operation failed');
  }
};

await read();
