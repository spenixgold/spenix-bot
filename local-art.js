'use strict';
const Module = require('module');
const fs = require('fs'), path = require('path');
const cp = require('child_process');
let Jimp;
try { const _m = require('jimp'); Jimp = _m.Jimp || _m.default || _m; } catch(e){ console.error('[local-art] jimp missing', e.message); }
// Jimp v1 compat helpers
async function mkImg(W,H,color){ try{ return await new Jimp({width:W,height:H,color:color}); }catch(e){ try{ return new Jimp(W,H,color); }catch(e2){ const im = await Jimp.read(Buffer.alloc(0)).catch(()=>null); throw e2; } } }
async function getBuf(img, mime){ if(img.getBufferAsync) return await img.getBufferAsync(mime); if(img.getBuffer){ const r = img.getBuffer(mime); if(r && typeof r.then==='function') return await r; return await new Promise((res,rej)=>img.getBuffer(mime,(e,b)=>e?rej(e):res(b))); } if(img.encode) return img.encode(mime); throw new Error('no getBuffer'); }
const _JimpMod = require('jimp');
const _LoadFont = _JimpMod.loadFont;
let _Fonts = {}; try{ _Fonts = require('jimp/fonts'); }catch(e){}
async function loadFontSafe(name){
  try{
    let key = name;
    if(typeof key==='string'){
      key = key.replace(/^FONT_/,'').replace(/^SANS_/,'SANS_');
      if(!key.startsWith('SANS_')) key = 'SANS_'+key;
    }
    const fp = _Fonts[key] || _Fonts['SANS_64_WHITE'];
    if(_LoadFont && fp) return await _LoadFont(fp);
  }catch(e){ console.error('[local-art] font fail', e.message); }
  return null;
}
function printSafe(img, font, x, y, txt, W){
  if(!font) return;
  try{
    let s = (typeof txt==='object' && txt!==null) ? (txt.text||'') : String(txt||'');
    if(!s) return;
    const alignX = (typeof txt==='object' && txt!==null) ? (txt.alignmentX ?? Jimp.HORIZONTAL_ALIGN_LEFT) : Jimp.HORIZONTAL_ALIGN_LEFT;
    try{ img.print({font, x, y, text: s, alignmentX: alignX, maxWidth: W || undefined}); return; }
    catch(e1){ if(W) img.print(font, x, y, s, W); else img.print(font, x, y, s); }
  }catch(e){ console.error('[local-art] print fail', e.message); }
}
const origLoad = Module._load;
Module._load = function(req,...rest){
  if(req==='sharp') return sharpShim;
  if(req==='wa-sticker-formatter'){
    try{ return origLoad.apply(this,[req,...rest]); }catch(e){
      const toSticker = async(b)=>{
        // 1. Real sharp for WebP - Jimp cannot encode WebP at all
        try{
          const realSharp = origLoad('sharp', module, false);
          const out = await realSharp(b).resize(512, 512, {fit:'contain', background:{r:0,g:0,b:0,alpha:0}}).webp({quality:90}).toBuffer();
          if(out && out.length > 1000) return out;
        }catch(e){ console.error('[local-art] sharp webp fail, fallback to Jimp:', e.message); }
        // 2. Jimp fallback - PNG (WhatsApp may still show it, but not as proper sticker)
        let img = await Jimp.read(b);
        try{ const r = img.contain({w:512,h:512, align: Jimp.HORIZONTAL_ALIGN_CENTER|Jimp.VERTICAL_ALIGN_MIDDLE}); if(r) img = r; }catch(e){ try{ img.resize({w:512,h:512}); }catch(e2){} }
        return await getBuf(img,'image/png');
      };
      class Sticker{
        constructor(d,o){ this.data=d; this.opts=o||{}; }
        setPack(){return this;} setAuthor(){return this;} setType(){return this;}
        async build(){
          const b = Buffer.isBuffer(this.data)?this.data:fs.readFileSync(this.data);
          return toSticker(b);
        }
        async toBuffer(){ return this.build(); }
      }
      return { Sticker, createSticker:(d,o)=>new Sticker(d,o).build(), StickerTypes:{DEFAULT:'default',CROPPED:'crop',FULL:'full',CIRCLE:'circle',ROUNDED:'rounded'} };
    }
  }
  return origLoad.apply(this,[req,...rest]);
};

// ---- ffmpeg webp->png shim ----
const origExec = cp.exec;
cp.exec = function(cmd, ...args){
  const m = String(cmd).match(/ffmpeg\s+-i\s+"([^"]+)"\s+"([^"]+)"/);
  if(m && Jimp){
    const cb = args.find(a=>typeof a==='function');
    (async()=>{
      try{
        const img = await Jimp.read(fs.readFileSync(m[1]));
        await img.writeAsync(m[2]);
        cb && cb(null, '', '');
      }catch(e){ cb && cb(e); }
    })();
    return { on(){}, kill(){} };
  }
  return origExec.call(cp, cmd, ...args);
};

const realFetch = global.fetch;
async function dl(url){
  const r = await realFetch(url);
  if(!r.ok) throw new Error('dl '+r.status);
  return Buffer.from(await r.arrayBuffer());
}
async function textImage(text, mode){
  const W = mode==='brat'?1024:900, H = mode==='brat'?360:500;
  let img;
  if(mode==='brat'){ img = await mkImg(W,H, 0x8ACE00FF); }
  else if(mode==='ttp'){ img = await mkImg(W,H, 0xFFFFFFFF); }
  else { // attp - dark bg
    img = await mkImg(W,H, 0x111111FF);
  }
  const font = mode==='ttp'
    ? await loadFontSafe('SANS_64_BLACK')
    : await loadFontSafe('SANS_64_WHITE');
  // word wrap simple
  const words = String(text||'').split(/\s+/); let lines=[], cur='';
  for(let w of words){ if((cur+' '+w).length>18){ lines.push(cur); cur=w; } else cur=(cur?cur+' ':'')+w; }
  if(cur) lines.push(cur);
  const lineH = 70, startY = (H - lines.length*lineH)/2;
  for(let i=0;i<lines.length;i++){
    printSafe(img, font, 0, startY+i*lineH, {text: lines[i], alignmentX: Jimp.HORIZONTAL_ALIGN_CENTER}, W);
  }
  return await getBuf(img,'image/png');
}
async function qcImage(text, name){
  const img = await mkImg(900, 320, 0x1A1A1AFF);
  const f1 = await loadFontSafe('SANS_32_WHITE');
  const f2 = await loadFontSafe('SANS_16_WHITE');
  printSafe(img, f2, 30, 25, name||'User');
  const words = String(text||'').split(/\s+/); let lines=[], cur='';
  for(let w of words){ if((cur+' '+w).length>32){ lines.push(cur); cur=w; } else cur=(cur?cur+' ':'')+w; }
  if(cur) lines.push(cur);
  for(let i=0;i<Math.min(lines.length,4);i++) printSafe(img, f1, 30, 70+i*38, lines[i]);
  return await getBuf(img,'image/png');
}
async function memeImage(top, bottom, bgBuf){
  let img;
  try{ img = await Jimp.read(bgBuf); }catch(e){ img = await mkImg(800,600,0x222222FF); }
  img.cover(800,600);
  const font = await loadFontSafe('SANS_32_WHITE');
  if(top) printSafe(img, font, 0, 15, {text: String(top).toUpperCase(), alignmentX: Jimp.HORIZONTAL_ALIGN_CENTER}, 800);
  if(bottom) printSafe(img, font, 0, 540, {text: String(bottom).toUpperCase(), alignmentX: Jimp.HORIZONTAL_ALIGN_CENTER}, 800);
  return await getBuf(img,'image/png');
}
function resp(buf, type){ return new Response(buf,{status:200, headers:{'content-type':type}}); }

global.fetch = async function(input, init){
  let urlStr = typeof input==='string'?input:(input.url||String(input));
  let u; try{ u=new URL(urlStr); }catch(e){ return realFetch(input,init); }
  try{
    // --- siputzx ---
    if(u.hostname==='api.siputzx.my.id'){
      const src = u.searchParams.get('url');
      // text tools - no url needed
      if(u.pathname.includes('/m/brat')) return resp(await textImage(u.searchParams.get('text')||'', 'brat'), 'image/png');
      if(u.pathname.includes('/m/attp')) return resp(await textImage(u.searchParams.get('text')||'', 'attp'), 'image/png');
      if(u.pathname.includes('/m/ttp')) return resp(await textImage(u.searchParams.get('text')||'', 'ttp'), 'image/png');
      if(u.pathname.includes('/canvas/qc')) return resp(await qcImage(u.searchParams.get('text')||'', u.searchParams.get('name')||'User'), 'image/png');
      if(!src) return realFetch(input,init);
      const b = await dl(src);
      let img = await Jimp.read(b);
      if(u.pathname.includes('sticker-to-image')) return resp(await getBuf(img,'image/png'), 'image/png');
      if(u.pathname.includes('sticker-to-video')) throw new Error('tomp4 needs ffmpeg');
      if(u.pathname.includes('upscale')){ img.scale(2); return resp(await getBuf(img,'image/jpeg'), 'image/jpeg'); }
      if(u.pathname.includes('removebg')){
        // simple: flood white corners -> transparent (best-effort, no API key needed)
        img.rgba(true);
        const {width:W,height:H}=img.bitmap;
        const isWhite=(x,y)=>{ const i=(y*W+x)*4; return img.bitmap.data[i]>230 && img.bitmap.data[i+1]>230 && img.bitmap.data[i+2]>230; };
        const seen=new Uint8Array(W*H); const q=[[0,0],[W-1,0],[0,H-1],[W-1,H-1]];
        for(let [sx,sy] of q) if(isWhite(sx,sy)) seen[sy*W+sx]=1;
        let qi=[...q];
        while(qi.length){ const [x,y]=qi.pop(); for(let [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){ const nx=x+dx, ny=y+dy; if(nx<0||ny<0||nx>=W||ny>=H) continue; const k=ny*W+nx; if(seen[k]) continue; if(isWhite(nx,ny)){ seen[k]=1; img.bitmap.data[k*4+3]=0; qi.push([nx,ny]); } } }
        return resp(await getBuf(img,'image/png'), 'image/png');
      }
      if(u.pathname.includes('wasted')){
        img.resize(1024, Jimp.AUTO).greyscale().brightness(-0.3);
        const f = await loadFontSafe('SANS_64_WHITE');
        printSafe(img, f, 0, img.bitmap.height*0.4, {text:'WASTED', alignmentX: Jimp.HORIZONTAL_ALIGN_CENTER}, img.bitmap.width);
        return resp(await getBuf(img,'image/png'), 'image/png');
      }
      if(u.pathname.includes('circle')){
        const s=Math.min(img.bitmap.width, img.bitmap.height);
        img.crop((img.bitmap.width-s)/2,(img.bitmap.height-s)/2,s,s).circle();
        return resp(await getBuf(img,'image/png'), 'image/png');
      }
      if(u.pathname.includes('blur')){ img.blur(12); return resp(await getBuf(img,'image/png'), 'image/png'); }
      if(u.pathname.includes('crop')){
        const s=Math.min(img.bitmap.width, img.bitmap.height);
        img.crop((img.bitmap.width-s)/2,(img.bitmap.height-s)/2,s,s);
        return resp(await getBuf(img,'image/png'), 'image/png');
      }
      return realFetch(input,init);
    }
    // --- memegen ---
    if(u.hostname==='api.memegen.link'){
      // /images/custom/TOP/BOTTOM.png
      const m = u.pathname.match(/\/custom\/([^\/]*)\/([^\/]*)\.png/);
      const top = m?decodeURIComponent(m[1]):''; const bottom = m?decodeURIComponent(m[2]):'';
      // try background param, else solid
      let bgBuf = null;
      const bg = u.searchParams.get('background');
      if(bg){ try{ bgBuf = await dl(bg); }catch(e){} }
      return resp(await memeImage(top, bottom, bgBuf), 'image/png');
    }
    // --- emojimix fallback: use Google Emoji Kitchen ---
    if(u.hostname==='emojik.vercel.app'){
      try{ return await realFetch(input,init); }catch(e){
        // fallback: return a simple sticker with the emojis as text
        return resp(await textImage(u.searchParams.get('emoji1')+' + '+u.searchParams.get('emoji2'), 'attp'), 'image/png');
      }
    }
    return realFetch(input,init);
  }catch(e){
    console.error('[local-art]', u.pathname, e.message);
    return new Response('local-art failed: '+e.message, {status:500});
  }
};
console.log('[local-art] loaded (jimp v3 - v1 compat) JimpType:'+typeof Jimp);
