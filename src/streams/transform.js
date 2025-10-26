import { Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';

const transform = async () => {
  const stream = new Transform({
    transform(chunk, _, callback) {
      const reversed = chunk.toString().split('').reverse().join('');
      callback(null, reversed);
    }
  });

  try {
    await pipeline(process.stdin, stream, process.stdout);
  } 
  catch (err) {
    throw new Error(err.message);
  }
};

await transform();
