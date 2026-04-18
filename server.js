import express from 'express';
import fetch from 'node-fetch';
import multer from 'multer';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { Blob } from 'buffer';
import fs from 'fs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });

const KIE_KEY = '3f4225b107b8136516867992475f0b5d';
const FAL_KEY = process.env.FAL_KEY || '';

// ─── PRÉ-UPLOAD DES MOCKUPS AU DÉMARRAGE ─────────────────────────────────────
// Les mockups vides sont uploadés sur catbox.moe pour pouvoir les passer
// en style_reference à Nanobanana Pro (qui n'accepte que des URLs publiques)
const mockupUrls = {};

const MOCKUPS = {
  blanc: join(__dirname, 'mockup_blanc.png'),
  gris:  join(__dirname, 'mockup_gris.png'),
};

async function uploadFileToCatbox(buffer, filename) {
  const formData = new FormData();
  formData.append('reqtype', 'fileupload');
  formData.append('time', '72h');
  formData.append('fileToUpload', new Blob([buffer], { type: 'image/png' }), filename);
  const resp = await fetch('https://litterbox.catbox.moe/resources/internals/api.php', {
    method: 'POST', body: formData
  });
  const url = (await resp.text()).trim();
  if (!url.startsWith('http')) throw new Error('Upload catbox échoué: ' + url);
  return url;
}

(async () => {
  console.log('\n⏳ Pré-upload des mockups vides vers catbox.moe...');
  await Promise.all(
    Object.entries(MOCKUPS).map(async ([name, filePath]) => {
      try {
        if (!fs.existsSync(filePath)) { console.warn(`⚠️  Mockup ${name} introuvable: ${filePath}`); return; }
        const buffer = fs.readFileSync(filePath);
        const url = await uploadFileToCatbox(buffer, `mockup_${name}.png`);
        mockupUrls[name] = url;
        console.log(`  ✅ ${name} → ${url}`);
      } catch (e) {
        console.warn(`  ⚠️  ${name} échoué:`, e.message);
      }
    })
  );
  console.log(`✅ ${Object.keys(mockupUrls).length}/5 mockups prêts\n`);
})();

// ─── ROUTE: URLs des mockups (pour le frontend) ───────────────────────────────
app.get('/api/mockup-urls', (req, res) => {
  res.json(mockupUrls);
});

// ─── ROUTE 1: Upload photo → URL publique ────────────────────────────────────
app.post('/api/upload', upload.single('photo'), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: 'Pas de fichier reçu' });
  try {
    const url = await uploadFileToCatbox(req.file.buffer, req.file.originalname || 'photo.jpg');
    console.log('✅ Photo uploadée:', url);
    res.json({ url });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// ─── ROUTE 2: KIE nanobanana ──────────────────────────────────────────────────
// image_input = [mockupUrl (style ref), facePhotoUrl (face ref)]
app.post('/api/generate', async (req, res) => {
  const { prompt, image_input = [], aspect_ratio = '3:4', resolution = '1K' } = req.body;
  console.log('KIE generate — images:', image_input.length, '— prompt:', prompt.slice(0, 80) + '...');

  try {
    const createResp = await fetch('https://api.kie.ai/api/v1/jobs/createTask', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${KIE_KEY}` },
      body: JSON.stringify({
        model: 'nano-banana-pro',
        input: { prompt, image_input, aspect_ratio, resolution, output_format: 'png' }
      })
    });

    const createData = await createResp.json();
    const taskId = createData.data?.taskId;
    if (!taskId) return res.status(500).json({ error: 'No taskId', details: createData });
    console.log('Task KIE:', taskId);

    let attempts = 0;
    while (attempts < 24) {
      await new Promise(r => setTimeout(r, attempts === 0 ? 15000 : 5000));
      const s = await (await fetch(`https://api.kie.ai/api/v1/jobs/recordInfo?taskId=${taskId}`, {
        headers: { 'Authorization': `Bearer ${KIE_KEY}` }
      })).json();
      const record = s.data;
      console.log(`Poll ${attempts + 1}: ${record?.state}`);
      if (record?.state === 'success') {
        let imageUrl;
        try { imageUrl = JSON.parse(record.resultJson || '{}').resultUrls?.[0]; } catch {}
        if (!imageUrl) imageUrl = record.resultUrl;
        return res.json({ success: true, imageUrl, taskId });
      }
      if (record?.state === 'fail') return res.status(500).json({ error: record.failMsg });
      attempts++;
    }
    res.status(504).json({ error: 'Timeout' });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.listen(3001, () => {
  console.log('✅  http://localhost:3001');
  console.log('   /api/generate       → KIE Nanobanana Pro');
  console.log('   /api/mockup-urls    → URLs publiques des mockups\n');
});
