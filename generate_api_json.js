// generate_api_json.js
import fs from 'fs';
import path from 'path';

const GITHUB_USER = 'Mohnsgshsb';
const REPO = 'apii';

const apiDir = path.join(process.cwd(), 'api');
const outFile = path.join(process.cwd(), 'apis.json');

if (!fs.existsSync(apiDir)) {
  console.error('❌ لم يتم العثور على مجلد "api"');
  process.exit(1);
}

const files = fs.readdirSync(apiDir).filter(f => f.endsWith('.js'));

const apis = files.map(filename => {
  const filePath = path.join(apiDir, filename);
  const content = fs.readFileSync(filePath, 'utf8');
  let meta = {};

  const match = content.match(/\/\*\s*META([\s\S]*?)\*\//i);
  if (match) {
    try {
      meta = JSON.parse(match[1].trim());
    } catch {
      console.warn('⚠️ خطأ في JSON داخل', filename);
    }
  }

  return {
    name: meta.name || filename.replace('.js', ''),
    description: meta.description || 'لا يوجد وصف',
    category: meta.category || 'General',
    url: meta.url || `https://raw.githubusercontent.com/${GITHUB_USER}/${REPO}/main/api/${filename}`,
    file: `api/${filename}`
  };
});

fs.writeFileSync(outFile, JSON.stringify(apis, null, 2), 'utf8');
console.log(`✅ تم إنشاء ${outFile} (${apis.length} APIs)`);
