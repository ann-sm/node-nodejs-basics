import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';

const list = async () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);

  const dirPath = path.join(dirname, 'files');

  try {
    await fs.access(dirPath);
    const files = await fs.readdir(dirPath);
    console.log(files);
  } 
  catch {
    throw new Error('FS operation failed');
  }
};

await list();
