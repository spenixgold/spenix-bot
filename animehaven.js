// 🌸 ANIME HAVEN - V7 - 4 APIs via CURL, no fetch
const { execSync } = require('child_process');
function curlJson(url){
  const out = execSync(`curl -s -m 15 -A "Mozilla/5.0" "${url}"`, {maxBuffer: 1024*1024});
  return JSON.parse(out.toString());
}
async function getJson(url){
  const r = await fetch(url, {headers:{'User-Agent':'Mozilla/5.0'}});
  if(!r.ok) throw new Error('API '+r.status);
  return r.json();
}
async function sendImg(sock, from, url, caption){
  try{ await sock.sendMessage(from, {image: {url}, caption}); }
  catch(e){ await sock.sendMessage(from, {text: caption + `\n\n🔗 Link:\n${url}`}); }
}
function getAnimeUrl(cat){
  // Try 4 APIs in order - first one that works wins
  const tries = [
    () => { const j = curlJson(`https://nekos.best/api/v2/${cat}`); return j.results?.[0]?.url; },
    () => { const j = curlJson(`https://nekos.life/api/v2/img/${cat==='waifu'?'waifu':cat==='neko'?'neko':'waifu'}`); return j.url; },
    () => { const j = curlJson(`https://api.waifu.pics/sfw/${cat==='neko'?'neko':cat==='waifu'?'waifu':'neko'}`); return j.url; },
    () => { const j = curlJson(`https://api.nekosapi.com/v3/images/random?rating=safe`); return j.data?.[0]?.image_url || j.data?.image_url; },
  ];
  for(const t of tries){
    try{ const u = t(); if(u) return u; }catch(e){ console.log('ANIMEHAVEN try fail', e.message.slice(0,80)); continue; }
  }
  return null;
}
async function handle(cmd, args, ctx){
  const {reply, from, sock} = ctx;
  const c = cmd.toLowerCase().trim();
  const q = (args||'').trim().toLowerCase();
  if(c==='pokemon'){
    try{
      const name = q || String(Math.floor(Math.random()*1010)+1);
      const p = await getJson(`https://pokeapi.co/api/v2/pokemon/${encodeURIComponent(name)}`);
      const img = p.sprites?.other?.['official-artwork']?.front_default || p.sprites?.front_default;
      await sendImg(sock, from, img, `⚡ *POKEMON #${p.id} - ${p.name.toUpperCase()}*\n\n✨ Type: ${p.types.map(t=>t.type.name).join(', ')}\n👑 Caught by SPENIX GOLD`);
    }catch(e){ reply('❌ Pokemon not found!'); }
    return true;
  }
  if(c==='pokepic'){
    try{
      const id = Math.floor(Math.random()*1010)+1;
      const p = await getJson(`https://pokeapi.co/api/v2/pokemon/${id}`);
      const img = p.sprites?.other?.['official-artwork']?.front_default || p.sprites?.front_default;
      await sendImg(sock, from, img, `⚡ *POKEPIC*\n\n✨ ${p.name.toUpperCase()} #${p.id}\n👑 SPENIX GOLD`);
    }catch(e){ reply('❌ Pokepic failed'); }
    return true;
  }
  if(c==='animepic'){
    try{
      const cats = ['neko','waifu','husbando','kitsune','hug','kiss','pat','smug','cuddle'];
      const cat = q || cats[Math.floor(Math.random()*cats.length)];
      const url = getAnimeUrl(cat);
      if(!url) throw new Error('all APIs failed');
      await sendImg(sock, from, url, `🌸 *ANIME HAVEN - ANIMEPIC*\n\n✨ Category: ${cat}\n👑 SPENIX GOLD`);
    }catch(e){ reply('❌ Animepic failed: '+e.message); }
    return true;
  }
  if(c==='waifu'){
    try{
      const url = getAnimeUrl('waifu');
      if(!url) throw new Error('all APIs failed');
      const names=['Asuna','Rem','Zero Two','Hinata','Nezuko','Mikasa','Nami','Sakura','Emilia','Marin'];
      const n=names[Math.floor(Math.random()*names.length)];
      await sendImg(sock, from, url, `💖 *ANIME HAVEN - WAIFU*\n\n✨ Your Waifu: ${n}\n👑 Claimed by SPENIX GOLD`);
    }catch(e){ reply('❌ Waifu failed: '+e.message); }
    return true;
  }
  if(c==='animewall' || c==='wallpaper'){
    try{
      const url = getAnimeUrl('neko') || getAnimeUrl('waifu');
      if(!url) throw new Error('all APIs failed');
      await sendImg(sock, from, url, `🖼️ *ANIME HAVEN - WALLPAPER*\n\n✨ Anime Wall\n📱 Set as wallpaper!\n👑 SPENIX GOLD`);
    }catch(e){ reply('❌ Wallpaper failed: '+e.message); }
    return true;
  }
  return false;
}
module.exports = { handle };
