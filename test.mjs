import {readFileSync as read, writeFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const names = 'banner-background banner-text banner-heading banner-accent fee-original-text fee-new-text cta-background cta-text'.split(' ');
const component = read('style.css','utf8');
const report = ['# Contrast checks','','Ratios use sRGB relative luminance. The test checks unrounded values against 4.5 before formatting.','','| Theme | Foreground | Background | Source | Built |','|---|---|---|---:|---:|'];
function luminance(hex) {
  const [r,g,b]=hex.slice(1).match(/../g).map(pair=>{
    const x=parseInt(pair,16)/255;
    return x<=0.04045 ? x/12.92 : ((x+0.055)/1.055)**2.4;
  });
  return 0.2126*r+0.7152*g+0.0722*b;
}
function ratio(a,b) {
  const x=luminance(a),y=luminance(b);
  return (Math.max(x,y)+0.05)/(Math.min(x,y)+0.05);
}
for (const brand of ['doordash','instacart']) {
  const css=read('dist/'+brand+'.css','utf8');
  assert(css.startsWith('.'+brand+' {'));
  const matches=[...css.matchAll(/--([a-z-]+): (#[0-9A-F]{6});/g)];
  assert.deepEqual(matches.map(m=>m[1]).sort(),[...names].sort());
  const colors=Object.fromEntries(matches.map(([,key,value])=>[key,value]));
  const raw=JSON.parse(read('tokens/'+brand+'.source.json','utf8'));
  const mapping=JSON.parse(read('tokens/'+brand+'.theme.json','utf8'));
  const original={};
  for (const key of names) {
    assert(component.includes('var(--'+key+')'));
    const src=mapping[key].source.split('.').reduce((v,k)=>v[k],raw);
    original[key]=(src.value??src.$value).slice(0,7).toUpperCase();
    assert.equal(colors[key],mapping[key].override??original[key]);
  }
  for (const fg of ['banner-text','banner-heading','fee-original-text','fee-new-text','cta-text']) {
    const bg=fg==='cta-text'?'cta-background':'banner-background';
    const score=ratio(colors[fg],colors[bg]);
    assert(score>=4.5,brand+' '+fg+' failed');
    report.push('| '+[brand,fg,bg,ratio(original[fg],original[bg]).toFixed(3),score.toFixed(3)].join(' | ')+' |');
  }
}
writeFileSync('CONTRAST.md',report.join('\n')+'\n');
console.log('Two sets of eight variables and all ten contrast checks passed.');
