import StyleDictionary from 'style-dictionary';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';

for (const brand of ['doordash','instacart']) {
  const load = part => JSON.parse(readFileSync('tokens/'+brand+'.'+part+'.json','utf8'));
  const raw = load('source');
  const tokens = {};
  for (const [name, role] of Object.entries(load('theme'))) {
    const source = role.source.split('.').reduce((obj,key)=>obj[key],raw);
    assert.equal(source.$type ?? source.type,'color');
    const hex = (source.$value ?? source.value).toUpperCase();
    assert.match(hex,/^#[0-9A-F]{6}(FF)?$/);
    // Only a fully opaque alpha channel can be removed.
    tokens[name] = {type:'color',value:role.override ?? hex.slice(0,7)};
  }
  const sd = new StyleDictionary({tokens,platforms:{css:{
    transforms:['name/kebab'], buildPath:'dist/',
    files:[{format:'css/variables',destination:brand+'.css',
      options:{selector:'.'+brand,showFileHeader:false}}]
  }}});
  await sd.buildAllPlatforms();
}
