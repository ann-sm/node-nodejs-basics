import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';

const remove = async () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);
  const filePath = path.join(dirname, 'files', 'fileToRemove.txt');
  
  try {
    await fs.access(filePath);
    await fs.unlink(filePath);

  } catch {
    throw new Error('FS operation failed');
  }
};

await remove();
