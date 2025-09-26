import path from 'path';
import fs from 'fs';
import { IncomingForm } from 'formidable';

export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Metode tidak didukung' });
  }

  const form = new IncomingForm();
  form.uploadDir = '/tmp';
  form.keepExtensions = true;

  form.parse(req, async (err, fields, files) => {
    if (err) {
      console.error('Form parsing error:', err);
      return res.status(500).json({ error: 'Gagal memproses upload' });
    }

    const destDir = path.join(process.cwd(), 'public', 'frame');
    if (!fs.existsSync(destDir)) {
      fs.mkdirSync(destDir, { recursive: true });
    }

    const extensions = ['jpg', 'png', 'json'];
    try {
      for (const ext of extensions) {
        const fileArray = files[ext];
        if (Array.isArray(fileArray) && fileArray.length > 0) {
          const file = fileArray[0];
          const originalName = file.originalFilename || `${Date.now()}.${ext}`;
          const destPath = path.join(destDir, originalName);
          fs.copyFileSync(file.filepath, destPath);
          console.log(`✅ Uploaded ${ext}: ${originalName}`);
        }
      }
      return res.status(200).json({ success: true });
    } catch (copyErr) {
      console.error(copyErr);
      return res.status(500).json({ error: 'Gagal menyimpan file' });
    }
  });
}
