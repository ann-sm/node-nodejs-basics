import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';

const rename = async () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);
  const dirPath = path.join(dirname, 'files');
  
  const originFile = path.join(dirPath, 'wrongFilename.txt');
  const newFile = path.join(dirPath, 'properFilename.md');

  try {
    await fs.access(originFile);
    try {
      await fs.access(newFile);
      throw new Error('FS operation failed');
    } 
    catch (err) {
      if (err.message === 'FS operation failed') {
        throw new Error(err.message);
      }
    }
    await fs.rename(originFile, newFile);

  } catch {
    throw new Error('FS operation failed');
  }
};

await rename();
