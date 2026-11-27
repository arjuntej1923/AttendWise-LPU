const fs=require('node:fs'); const path=require('node:path');
const root=process.cwd(), dest=path.join(root,'public','ocr'); fs.mkdirSync(dest,{recursive:true});
const modules=path.join(root,'node_modules');
fs.copyFileSync(path.join(modules,'tesseract.js','dist','worker.min.js'),path.join(dest,'worker.min.js'));
const core=path.join(modules,'tesseract.js-core');
for(const name of fs.readdirSync(core)) if(name.startsWith('tesseract-core') && /\.(js|wasm)$/.test(name)) fs.copyFileSync(path.join(core,name),path.join(dest,name));
fs.copyFileSync(path.join(modules,'@tesseract.js-data','eng','4.0.0_best_int','eng.traineddata.gz'),path.join(dest,'eng.traineddata.gz'));
console.log('Local OCR resources ready');
