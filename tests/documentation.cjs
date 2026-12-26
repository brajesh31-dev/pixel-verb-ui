'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const cp = require('node:child_process');

const root = path.resolve(__dirname,'..');
const registry = JSON.parse(fs.readFileSync(path.join(root,'target.json'),'utf8'));
const required = [
  'README.md','SECURITY.md','CONTRIBUTING.md','SUPPORT.md','CODE_OF_CONDUCT.md','CHANGELOG.md',
  'docs/CONTROLS.md','docs/DISTRIBUTION.md','docs/TESTING.md','docs/ARCHITECTURE.md',
  'docs/INTEGRATION.md','docs/ACCESSIBILITY.md','docs/BROWSER-SUPPORT.md','docs/DESIGN.md',
  'docs/PROVENANCE.md','docs/TROUBLESHOOTING.md','docs/SECURITY-MODEL.md','docs/MAINTAINER.md'
];
const safeFile = (relative) => {
  const absolute = path.resolve(root,relative);
  assert.ok(absolute.startsWith(root+path.sep), 'path outside repository: '+relative);
  assert.ok(fs.existsSync(absolute),'missing documentation path: '+relative);
  return absolute;
};
const allDocs = [...required, ...registry.components.map(c=>'docs/components/'+c.id+'.md')];
const slug = (text) => text.toLowerCase().trim().replace(/[^a-z0-9\s_-]/g,'').replace(/\s+/g,'-');
let links = 0;
for (const file of allDocs) {
  const absolute = safeFile(file);
  const source = fs.readFileSync(absolute,'utf8');
  assert.match(source,/^# [^\n]+/,'missing primary heading: '+file);
  for (const item of source.matchAll(/\]\(([^)\n]+)\)/g)) {
    const href = item[1].trim();
    if (/^(?:https?:|mailto:)/i.test(href)) continue;
    const [raw,fragment] = href.split('#',2);
    const target = raw ? path.resolve(path.dirname(absolute),decodeURIComponent(raw)) : absolute;
    assert.ok(target===root||target.startsWith(root+path.sep),'outside repository link in '+file+': '+href);
    assert.ok(fs.existsSync(target),'broken relative link in '+file+': '+href);
    if (fragment && fs.statSync(target).isFile() && target.endsWith('.md')) {
      const headings = [...fs.readFileSync(target,'utf8').matchAll(/^#{1,6}\s+(.+)$/gm)].map(m=>slug(m[1]));
      assert.ok(headings.includes(decodeURIComponent(fragment)),'missing Markdown heading in '+file+': '+href);
    }
    links++;
  }
}
const readme = fs.readFileSync(safeFile('README.md'),'utf8');
assert.ok(readme.includes(registry.components.length+' distinct source controls'),'README control count must follow source inventory');
for (const c of registry.components) {
  const guide = fs.readFileSync(safeFile('docs/components/'+c.id+'.md'),'utf8');
  assert.ok(guide.includes('../../controls/'+c.id+'.js') && guide.includes('../../controls/'+c.id+'.d.ts') &&
            guide.includes('../../examples/'+c.id+'.html'),'guide must directly link actual consumer material: '+c.id);
  assert.ok(guide.includes(c.tag) && guide.includes('## Exact API reference'),'missing concrete API contract: '+c.id);
  assert.match(guide,/keyboard|accessib/i,'missing interaction guidance: '+c.id);
  assert.match(guide,/FormData|form data|form value/i,'missing form shape: '+c.id);
  assert.match(guide,/reset/i,'missing reset semantics: '+c.id);
  assert.match(guide,/disabled/i,'missing disabled semantics: '+c.id);
  assert.match(guide,/reduced motion|reduced-motion/i,'missing reduced-motion discussion: '+c.id);
  assert.match(guide,/hosted|browser tests|browser suite/i,'missing verification scope: '+c.id);
  assert.ok(readme.includes('docs/components/'+c.id+'.md')&&readme.includes('/examples/'+c.id+'.html'),
            'README developer index missing '+c.id);
}
const assets = ['docs/assets/gallery-workshop.svg','docs/assets/state-flow.svg'];
for (const asset of assets) {
  const absolute = safeFile(asset),source = fs.readFileSync(absolute,'utf8');
  assert.match(source,/<svg\b[^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.match(source,/<title>[^<]+<\/title>/,'missing SVG title: '+asset);
  assert.match(source,/<desc>[^<]+<\/desc>/,'missing SVG description: '+asset);
  assert.ok(!/<(?:script|foreignObject)\b|\b(?:href|src)\s*=\s*["']https?:/i.test(source),'active or external content in documentation art: '+asset);
  assert.ok(readme.includes(asset),'README illustration must be linked: '+asset);
  const parsed = cp.spawnSync('python3',['-c','import sys; import xml.etree.ElementTree as E; E.parse(sys.argv[1])',absolute],{encoding:'utf8'});
  assert.equal(parsed.status,0,'invalid SVG XML: '+asset+' '+parsed.stderr);
}
for(const file of ['.github/ISSUE_TEMPLATE/control_bug.yml','.github/ISSUE_TEMPLATE/control_proposal.yml','.github/ISSUE_TEMPLATE/accessibility.yml','.github/ISSUE_TEMPLATE/documentation.yml','.github/ISSUE_TEMPLATE/config.yml','.github/pull_request_template.md']){
  assert.ok(fs.readFileSync(safeFile(file),'utf8').trim(),'empty governance template: '+file);
}
console.log('PASS documentation graph',allDocs.length,'documents,',links,'local links,',registry.components.length,'component contracts and',assets.length,'original SVG illustrations');
