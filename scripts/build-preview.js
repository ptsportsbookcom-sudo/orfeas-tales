// Isolated prototype output. Never use this configuration for production.
const fs=require('fs'),path=require('path'),vm=require('vm'),crypto=require('crypto'),assert=require('assert');
const root=path.resolve(__dirname,'..'),output=path.join(root,'preview-dist'),context={window:{}};
vm.runInNewContext(fs.readFileSync(path.join(root,'story47-preview-data.js'),'utf8'),context);
const data=context.window.story47Preview,files=new Set(['story47-preview.html','story47-preview.css','story47-preview.js','story47-preview-data.js']);
for(const panel of data.panels){files.add(panel.src);if(panel.animation)files.add(panel.animation);}
for(const language of Object.values(data.languages))files.add(language.audio.split('?')[0]);
const hash=b=>crypto.createHash('sha256').update(b).digest('hex');
assert(!fs.existsSync(output),'Use a fresh checkout; preview-dist already exists');
let total=0;for(const file of files){assert(!file.includes('..')&&!path.isAbsolute(file)&&!file.includes('\\'));assert(fs.existsSync(path.join(root,file)),'Missing preview dependency '+file);total+=fs.statSync(path.join(root,file)).size;}
assert(total<100000000,'Review prototype media growth');fs.mkdirSync(output);
for(const file of files){const dest=path.join(output,file),bytes=fs.readFileSync(path.join(root,file));fs.mkdirSync(path.dirname(dest),{recursive:true});fs.writeFileSync(dest,bytes);assert.equal(hash(fs.readFileSync(dest)),hash(bytes));}
fs.copyFileSync(path.join(root,'story47-preview.html'),path.join(output,'index.html'));
console.log('Verified standalone preview:',files.size,'files,',total,'bytes. Production reader unchanged.');
