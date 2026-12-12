// 🔊 SOUND WAVE - ALL FIXED - SPENIX GOLD
const {exec} = require('child_process');
const fs = require('fs');
const EFFECTS = {
  bass:'bass=g=12,volume=1.2', deep:'atempo=0.7,asetrate=44100*0.7,aresample=44100,volume=1.2',
  blown:'volume=3.0,acrusher=level_in=8:level_out=18:bits=8:mode=log:aa=1',
  brown:'volume=3.0,acrusher=level_in=8:level_out=18:bits=8:mode=log:aa=1',
  earrape:'volume=4.0,acrusher=level_in=8:level_out=18:bits=4:mode=log:aa=1',
  fast:'atempo=1.5', slow:'atempo=0.7',
  fat:'atempo=0.8,asetrate=44100*0.8,aresample=44100',
  squirrel:'atempo=1.2,asetrate=44100*1.4,aresample=44100',
  nightcore:'atempo=1.25,asetrate=44100*1.25,aresample=44100',
  robot:'afftfilt=real=\'hypot(re,im)*sin(0)\':imag=\'hypot(re,im)*cos(0)\':win_size=512:overlap=0.75,volume=1.2',
  '8d':'apulsator=hz=0.125', echo:'aecho=0.8:0.9:60:0.4', reverb:'aecho=0.8:0.9:1000:0.3',
  vibrato:'vibrato=f=6:d=0.5', tremolo:'tremolo=f=6:d=0.8',
  radio:'highpass=f=500,lowpass=f=3000,volume=1.5',
  alien:'asetrate=44100*1.5,aresample=44100,atempo=0.9',
  audiofx:'bass=g=8,treble=g=5,volume=1.3', reverse:'areverse', reverse2:'areverse,atempo=0.8', tomp3:'anull',
};
async function downloadQuoted(sock, mm, quoted, qType){
  const media = quoted[qType];
  // Method 1: sock.downloadContentFromMessage (old Baileys)
  try{ if(typeof sock?.downloadContentFromMessage==='function'){
    const s = await sock.downloadContentFromMessage(media, qType.replace('Message',''));
    const ch=[]; for await(const c of s) ch.push(c); if(ch.length) return Buffer.concat(ch);
  }}catch(e){ console.log('SW DL1 fail', e.message); }
  // Method 2: exported downloadContentFromMessage (new Baileys)
  try{
    const Baileys = require('@whiskeysockets/baileys');
    if(typeof Baileys.downloadContentFromMessage==='function'){
      const s = await Baileys.downloadContentFromMessage(media, qType.replace('Message',''));
      const ch=[]; for await(const c of s) ch.push(c); if(ch.length) return Buffer.concat(ch);
    }
  }catch(e){ console.log('SW DL2 fail', e.message); }
  // Method 3: downloadMediaMessage with fake message wrapper
  try{
    const Baileys = require('@whiskeysockets/baileys');
    const fn = Baileys.downloadMediaMessage || sock?.downloadMediaMessage;
    if(typeof fn==='function'){
      const fake = { key: mm?.key || {}, message: quoted };
      const buf = await fn(fake, 'buffer', {}, { logger: undefined });
      if(buf && buf.length) return buf;
    }
  }catch(e){ console.log('SW DL3 fail', e.message); }
  return null;
}
async function handle(cmd, args, ctx){
  const {reply, from, sock, mm} = ctx;
  if(cmd==='tts'){
    const text=(args||'').trim();
    if(!text){ reply('❌ Usage: .tts <text>'); return true; }
    reply(`🔊 *SOUND WAVE - TTS*\n📝 ${text}\n🔗 https://translate.google.com/translate_tts?ie=UTF-8&q=${encodeURIComponent(text)}&tl=en&client=tw-ob`);
    return true;
  }
  if(!EFFECTS[cmd]) return false;
  let quoted=null, qType=null;
  try{
    const _msg = mm?.message?.ephemeralMessage?.message || mm?.message || {};
    const ctxInfo = _msg?.extendedTextMessage?.contextInfo || _msg?.imageMessage?.contextInfo || _msg?.videoMessage?.contextInfo || _msg?.audioMessage?.contextInfo;
    if(ctxInfo?.quotedMessage){
      quoted = ctxInfo.quotedMessage;
      // unwrap ephemeral inside quoted too
      if(quoted.ephemeralMessage) quoted = quoted.ephemeralMessage.message;
      qType = Object.keys(quoted)[0];
    }
  }catch(e){}
  if(!quoted || !qType || !/audio|video|voice|document/i.test(qType)){
    reply(`🔊 *SOUND WAVE - ${cmd.toUpperCase()}*\n\n❌ No audio found!\n\n1. Reply to a voice note / audio\n2. Send: .${cmd}`);
    return true;
  }
  try{
    reply(`⏳ *SOUND WAVE - ${cmd.toUpperCase()}* - Processing...`);
    const buf = await downloadQuoted(sock, mm, quoted, qType);
    if(!buf || !buf.length){ reply('❌ Download failed - could not get audio. Try a shorter VN.'); return true; }
    const id = Date.now();
    const inp = `tmp/sw_${id}.ogg`; const outp = `tmp/sw_${id}_out.mp3`;
    fs.writeFileSync(inp, buf);
    await new Promise((res,rej)=> exec(`ffmpeg -y -i "${inp}" -af "${EFFECTS[cmd]}" "${outp}"`, (e,so,se)=> e?rej(new Error(se.slice(-300)||e.message)):res()));
    const outBuf = fs.readFileSync(outp);
    await sock.sendMessage(from, {audio: outBuf, mimetype:'audio/mpeg', fileName:`${cmd}.mp3`});
    try{fs.unlinkSync(inp); fs.unlinkSync(outp);}catch{}
    reply(`✅ *SOUND WAVE - ${cmd.toUpperCase()}* Done!`);
  }catch(e){ console.log('SOUNDWAVE PROCESS ERR', e.message); reply('❌ Failed: '+e.message.slice(0,200)); }
  return true;
}
module.exports = { handle, EFFECTS };
