const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const root = path.resolve(__dirname,'..');
const pub = path.join(root,'public');
const data = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(root,'assets/galon-public-assets.gz'))));
for (const [name, value] of Object.entries(data)) {
  const target = path.resolve(pub,name);
  if (!target.startsWith(pub + path.sep)) throw new Error('Invalid asset path');
  fs.mkdirSync(path.dirname(target),{recursive:true});
  fs.writeFileSync(target,Buffer.from(value,'base64'));
}
const rows = JSON.parse(fs.readFileSync(path.join(pub,'catalogue-recovery/catalogue.json'),'utf8'));
if (rows.length !== 502 || rows.filter(x => x.image_1024).length !== 494) throw new Error('Invalid recovered catalogue');
