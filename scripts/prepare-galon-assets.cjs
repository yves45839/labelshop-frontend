// Recover verified public assets from an immutable GitHub commit at build time.
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const {createHash} = require('node:crypto');
const root = path.resolve(__dirname,'..');
const pub = path.join(root,'public');
const pack = path.join(root,'assets/galon-public-assets.gz');
const expectedSize = 1680067;
const expectedGitBlob = '18bfcb93f48f2773d55d059549fbd76ac45f8891';
const url = 'https://raw.githubusercontent.com/yves45839/labelshop-frontend/d60f4331369cf48ed66b92944c9e022bfb3bead1/assets/galon-public-assets.gz';
function check(bytes) {
  const hash = createHash('sha1').update(Buffer.from('blob '+bytes.length+'\0')).update(bytes).digest('hex');
  if (bytes.length !== expectedSize || hash !== expectedGitBlob) throw new Error('Recovered asset integrity check failed');
  return bytes;
}
function localReady() {
  try {
    const rows = JSON.parse(fs.readFileSync(path.join(pub,'catalogue-recovery/catalogue.json'),'utf8'));
    return rows.length===502 && rows.filter(x=>x.image_1024).length===494 &&
      rows.every(x=>!x.image_1024 || (x.image_1024.startsWith('/catalogue-recovery/images/') && fs.existsSync(path.join(pub,x.image_1024)))) &&
      fs.existsSync(path.join(pub,'images/lr.png'));
  } catch { return false; }
}
async function main() {
  if (localReady()) return;
  let bytes;
  if (fs.existsSync(pack)) bytes = check(fs.readFileSync(pack));
  else {
    const response = await fetch(url,{signal:AbortSignal.timeout(60000),redirect:'error'});
    if (!response.ok) throw new Error('Public asset download failed: '+response.status);
    bytes = check(Buffer.from(await response.arrayBuffer()));
  }
  const data = JSON.parse(zlib.gunzipSync(bytes,{maxOutputLength:20*1024*1024}));
  for (const [name,value] of Object.entries(data)) {
    if (!/^(catalogue-recovery\/(catalogue\.json|images\/[a-f0-9]{40}\.jpg)|images\/[A-Za-z0-9_.-]+)$/.test(name)) throw new Error('Invalid asset path');
    const target = path.resolve(pub,name);
    if (!target.startsWith(pub+path.sep)) throw new Error('Invalid asset path');
    fs.mkdirSync(path.dirname(target),{recursive:true});
    fs.writeFileSync(target,Buffer.from(value,'base64'));
  }
  if (!localReady()) throw new Error('Recovered catalogue failed validation');
  console.log('Validated 502 product records and 494 linked product photographs');
}
main().catch(e=>{console.error(e.message);process.exitCode=1});
