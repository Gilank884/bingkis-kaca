import fs from 'fs';
import path from 'path';

export default function handler(req, res) {
  const frameDir = path.join(process.cwd(), 'public', 'frame');
  fs.readdir(frameDir, (err, files) => {
    if (err) return res.status(500).json({ error: 'Gagal membaca folder frame' });

    const names = files.map(file => path.parse(file).name);
    const uniqueNames = [...new Set(names)];

    const validFrames = uniqueNames.filter(name =>
      files.includes(`${name}.jpg`) &&
      files.includes(`${name}.png`) &&
      files.includes(`${name}.json`)
    );

    res.status(200).json(validFrames);
  });
}
