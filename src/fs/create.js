import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'url';


const create = async () => {
  const filename = fileURLToPath(import.meta.url);
  const dirname = path.dirname(filename);
  const filePath = path.join(dirname, 'files', 'fresh.txt');

  const content = 'I am fresh and young';

  try {
    await fs.access(filePath);
    throw new Error('FS operation failed');
  } catch (err) {
    if (err.message === 'FS operation failed') {
      throw new Error(err.message);
    } else {
      try {
        await fs.writeFile(filePath, content);
      } catch {
        throw new Error('Some error');
      }
    }
  }
};

await create();
