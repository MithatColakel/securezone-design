// Build the small font files (only the glyphs of texts.json) for the all-languages page.
import fs from 'fs'; import path from 'path'; import subset from 'subset-font';
const D=process.argv[2]; const data=JSON.parse(fs.readFileSync(D+'/texts.json','utf8'));
const KB='ضصثقفغعهخحجةشسيبلاتنمكظطذدزروىءئ';
const all=(L,v)=>[v.texts,v.texts2126||{c:{}}].flatMap(t=>Object.values(t).flatMap(x=>typeof x==='string'?[x]:Object.values(x))).join('')+(L==='ar'?KB:'');
const S={ar:'noto-sans-arabic',he:'noto-sans-hebrew',ur:'noto-nastaliq-urdu',hi:'noto-sans-devanagari',mr:'noto-sans-devanagari',bn:'noto-sans-bengali',gu:'noto-sans-gujarati',kn:'noto-sans-kannada',ml:'noto-sans-malayalam',ta:'noto-sans-tamil',te:'noto-sans-telugu',pa:'noto-sans-gurmukhi',or:'noto-sans-oriya',th:'noto-sans-thai',ko:'noto-sans-kr','zh-Hans':'noto-sans-sc','zh-Hant':'noto-sans-tc',ja:'noto-sans-jp'};
// Vowel signs that the shaper splits into parts (Odia AU, Kannada OO/EE, Telugu AI …) need the parts too.
const parts=s=>s+s.normalize('NFD')+(/[\u0c80-\u0cff]/.test(s)?'\u0cd5\u0cd6':'')+(/[\u0b00-\u0b7f]/.test(s)?'\u0b56\u0b57':'')+(/[\u0c00-\u0c7f]/.test(s)?'\u0c55\u0c56':'')+(/[\u0900-\u0dff]/.test(s)?'\u25cc\u200c\u200d':'');
const uses={inter:new Set([...' 0123456789:.,/·{}abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'])};
for(const [L,v] of Object.entries(data.locales)){const cs=[...parts(all(L,v))];for(const c of cs)if(!/[\u0300-\u036f\u25cc\u200c\u200d\u0900-\u0dff]/.test(c))uses.inter.add(c);const b=v.base||L;if(S[b]){(uses[S[b]]??=new Set());for(const c of cs)uses[S[b]].add(c);}}
const inR=(cp,r)=>r.some(([a,b])=>cp>=a&&cp<=b);
let css='/* Subsets (only the glyphs of texts.json) of Inter and Noto, SIL Open Font License 1.1. See fonts/OFL.txt. */\n';let total=0;const covered={};
for(const [pkg,set] of Object.entries(uses)){
  const base='node_modules/@fontsource-variable/'+pkg; const faces=fs.readFileSync(base+'/index.css','utf8').split('@font-face').slice(1);
  covered[pkg]=new Set(); let i=0;
  for(const f of faces){
    const file=f.match(/url\(\.\/(files\/[^)]+)\)/)[1]; const rs=(f.match(/unicode-range:\s*([^;]+)/)||[])[1];
    const r=rs?rs.split(',').map(x=>{const [a,b]=x.trim().slice(2).split('-');return [parseInt(a,16),parseInt(b||a,16)]}):[[0,0x10ffff]];
    const chars=[...set].filter(c=>inR(c.codePointAt(0),r)&&(pkg==='inter'||!/[A-Za-z0-9 {}\/.,:]/.test(c))); if(!chars.length)continue;
    const buf=await subset(fs.readFileSync(path.join(base,file)),chars.join(''),{targetFormat:'woff2'});
    const out=`${pkg}-${i++}.woff2`; fs.writeFileSync(`${D}/fonts/${out}`,buf); total+=buf.length; chars.forEach(c=>covered[pkg].add(c));
    css+=`@font-face{font-family:'SZ ${pkg}';font-weight:400 700;src:url(fonts/${out}) format('woff2');unicode-range:${chars.map(c=>'U+'+c.codePointAt(0).toString(16)).join(',')}}\n`;
  }
}
fs.writeFileSync(D+'/fonts.css',css);
for(const [L,v] of Object.entries(data.locales)){const p=S[v.base||L];const miss=new Set([...all(L,v)].filter(c=>!covered.inter.has(c)&&!(p&&covered[p].has(c))));if(miss.size)console.log('no glyph',L,[...miss].map(c=>c+' U+'+c.codePointAt(0).toString(16)).join(' '));}
console.log('files',fs.readdirSync(D+'/fonts').length,'bytes',total);
