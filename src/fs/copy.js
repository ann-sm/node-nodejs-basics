import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';

const copy = async () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);

  const originDir = path.join(dirname, 'files');
  const copyDir = path.join(dirname, 'files_copy');
  
  try {
    await fs.access(originDir);
    try {
      await fs.access(copyDir);
      throw new Error('FS operation failed');
    }
    catch (err) {
      if (err.message === 'FS operation failed') {
        throw new Error(err.message);
      }
    }
    await fs.cp(originDir, copyDir, { recursive: true });
  }
  catch {
    throw new Error('FS operation failed');
  }
};

await copy();
