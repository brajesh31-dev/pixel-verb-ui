'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),cp=require('node:child_process');
const root=path.resolve(__dirname,'..'),target=JSON.parse(fs.readFileSync(path.join(root,'target.json'))),html=fs.readFileSync(path.join(root,'index.html'),'utf8'),pkg=JSON.parse(fs.readFileSync(path.join(root,'package.json')));
assert.ok(target.target>=30&&target.target<=300);assert.equal(new Set(target.components.map(x=>x.tag)).size,target.components.length);
assert.equal(Object.keys(pkg.dependencies||{}).length,0);
assert.ok(html.includes('id="collection-total">'+String(target.components.length).padStart(2,'0')+'</span>'));assert.equal((html.match(/class="entry"/g)||[]).length,target.components.length);
for(const c of target.components){const f=path.join(root,'controls',c.id+'.js'),s=fs.readFileSync(f,'utf8');assert.equal(cp.spawnSync(process.execPath,['--check',f]).status,0);assert.ok(s.includes(c.tag));assert.ok(s.includes('attachShadow'));assert.ok(s.includes('attachInternals'));assert.ok(s.includes('formResetCallback'));assert.ok(s.includes('prefers-reduced-motion'));assert.ok(s.includes('shape-rendering'));assert.ok(!/(?:^|\n)\s*import\s/.test(s));assert.ok(!/fetch\s*\(|new URL\s*\(/.test(s));assert.ok(html.includes('<'+c.tag+' ')&&html.includes('controls/'+c.id+'.js'));}
console.log('PASS',target.components.length,'self-contained control modules, registry and gallery');
