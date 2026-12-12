// 💎 PIXEL FORGE - Batch 1 - SPENIX GOLD
// All 27 commands in 1 file, saved like playarena.js

function fancyStyles(text){
  const maps = {
    bold: {}, script: {}, mono: {}, bubble: {}
  };
  // Simple unicode maps
  const boldMap = {}; const scriptMap = {}; const monoMap = {};
  const A='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  const boldChars='𝐀𝐁𝐂𝐃𝐄𝐅𝐆𝐇𝐈𝐉𝐊𝐋𝐌𝐍𝐎𝐏𝐐𝐑𝐒𝐓𝐔𝐕𝐖𝐗𝐘𝐙𝐚𝐛𝐜𝐝𝐞𝐟𝐠𝐡𝐢𝐣𝐤𝐥𝐦𝐧𝐨𝐩𝐪𝐫𝐬𝐭𝐮𝐯𝐰𝐱𝐲𝐳𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗';
  const scriptChars='𝒜ℬ𝒞𝒟ℰℱ𝒢ℋℐ𝒥𝒦ℒℳ𝒩𝒪𝒫𝒬ℛ𝒮𝒯𝒰𝒱𝒲𝒳𝒴𝒵𝒶𝒷𝒸𝒹ℯ𝒻ℊ𝒽𝒾𝒿𝓀𝓁𝓂𝓃ℴ𝓅𝓆𝓇𝓈𝓉𝓊𝓋𝓌𝓍𝓎𝓏𝟎𝟏𝟐𝟑𝟒𝟓𝟔𝟕𝟖𝟗';
  const monoChars='𝙰𝙱𝙲𝙳𝙴𝙵𝙶𝙷𝙸𝙹𝙺𝙻𝙼𝙽𝙾𝙿𝚀𝚁𝚂𝚃𝚄𝚅𝚆𝚇𝚈𝚉𝚊𝚋𝚌𝚍𝚎𝚏𝚐𝚑𝚒𝚓𝚔𝚕𝚖𝚗𝚘𝚙𝚚𝚛𝚜𝚝𝚞𝚟𝚠𝚡𝚢𝚣𝟶𝟷𝟸𝟹𝟺𝟻𝟼𝟽𝟾𝟿';
  const bubbleChars='ⒶⒷⒸⒹⒺⒻⒼⒽⒾⒿⓀⓁⓂⓃⓄⓅⓆⓇⓈⓉⓊⓋⓌⓍⓎⓏⓐⓑⓒⓓⓔⓕⓖⓗⓘⓙⓚⓛⓜⓝⓞⓟⓠⓡⓢⓣⓤⓥⓦⓧⓨⓩ⓪①②③④⑤⑥⑦⑧⑨';
  const convert=(t,chars)=>[...t].map(ch=>{const i=A.indexOf(ch); return i>=0?chars[i]:ch;}).join('');
  return [
    '𝟏. 𝐁𝐎𝐋𝐃: '+convert(text,boldChars),
    '𝟐. 𝒮𝒞ℛℐ𝒫𝒯: '+convert(text,scriptChars),
    '𝟑. 𝙼𝙾𝙽𝙾: '+convert(text,monoChars),
    '𝟒. ⒷⓊⒷⒷⓁⒺ: '+convert(text,bubbleChars),
    '𝟓. S T Y L E: '+[...text.toUpperCase()].join(' '),
    '𝟔. ꜰʟɪᴘ: '+[...text].reverse().join(''),
    '𝟕. ★ '+text.toUpperCase()+' ★',
    '𝟖. ╔═ '+text.toUpperCase()+' ═╗',
    '𝟗. •° '+text+' °•',
    '𝟏𝟎. 👑 '+text.toUpperCase()+' 👑'
  ].join('\n');
}

const STYLES = {
  gfx:'epic 3D gaming logo, glowing neon, dark background, cinematic, ultra detailed',
  gfx2:'luxury gold 3D logo, shiny metallic gold, black background, premium',
  gfx3:'cyberpunk neon logo, pink and blue glow, futuristic city background',
  gfx4:'fire flame logo, burning letters, orange and red, dark background',
  gfx5:'ice frozen logo, blue crystal ice, snow, glowing',
  gfx6:'purple galaxy logo, cosmic space, stars, purple nebula',
  gfx7:'matrix hacker logo, green code rain, black background',
  gfx8:'thunder lightning logo, electric storm, blue lightning bolts',
  gfx9:'leaves nature logo, green leaves, forest, fresh',
  gfx10:'devil dark logo, red horns, dark evil, flames',
  gfx11:'avenger superhero logo, blue and red, comic style, heroic',
  gfx12:'glow neon light logo, colorful glow, black background',
  metallic:'shiny silver metallic 3D text logo, chrome, reflective',
  ice:'frozen ice crystal 3D text, blue ice, snowflakes',
  snow:'snow winter 3D text, white snow, cold blue glow',
  impressive:'impressive luxury 3D text, gold and diamond, elegant',
  matrix:'matrix green code 3D text, hacker style',
  neon:'neon sign text, glowing pink and cyan neon tubes, night',
  light:'bright light glowing 3D text, white and yellow light rays',
  devil:'devil red 3D text, dark horns, fire',
  purple:'purple royal 3D text, violet glow, elegant',
  thunder:'thunder storm 3D text, lightning, electric blue',
  leaves:'green leaves 3D text, nature, jungle',
  hacker:'hacker green terminal 3D text, code matrix',
  fire:'burning fire 3D text, flames, orange',
  glow:'glowing neon 3D text, colorful glow',
  avenger:'avengers superhero 3D text, heroic, blue red'
};

let lastGfx = 0;
let hostIdx = 0;
function handle(cmd, args, ctx){
  const {reply} = ctx;
  const text = (args||'').trim();

  if(cmd === 'fancy'){
    if(!text) { reply('❌ Usage: .fancy <text>\nExample: .fancy Spenix'); return true; }
    reply('💎 *PIXEL FORGE - FANCY*\n\n'+fancyStyles(text));
    return true;
  }

  if(STYLES[cmd]){
    if(!text) { reply(`❌ Usage: .${cmd} <text>\nExample: .${cmd} Spenix`); return true; }
    const style = STYLES[cmd];
    // Use Pollinations image gen - free, no key, returns image link
    const now = Date.now();
    if(now - lastGfx < 50000){ reply(`⏳ *PIXEL FORGE - COOLDOWN*\n\nWait ${Math.ceil((50000-(now-lastGfx))/1000)} sec - Pollinations only allows 1 image per 45 sec.\nTry again in a bit.`); return true; }
    lastGfx = now;
    const hosts = ['image.pollinations.ai','pollinations.ai/image'];
    const host = hosts[hostIdx++ % hosts.length];
    const prompt = encodeURIComponent(`${style}, text "${text}", logo, centered, high quality`);
    const url = `https://${host}/prompt/${prompt}?width=1024&height=512&seed=${Math.floor(Math.random()*9999)}&nologo=true`;
    reply(`💎 *PIXEL FORGE - ${cmd.toUpperCase()}*\n\n✨ Text: ${text}\n🎨 Style: ${style}\n\n🖼️ Your Image:\n${url}\n\n_Pollinations = 1 free image per 45 sec. If you see 'Free limit reached', just wait - page auto-reloads with your image. Don't spam gfx commands._`);
    return true;
  }
  return false;
}
module.exports = { handle };
