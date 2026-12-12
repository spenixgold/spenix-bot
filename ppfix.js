async function run({sock,m,msg,reply,owner}){
  if(!owner) return reply('❌ Owner only');
  try{
    let _img=null;
    try{
      let _ctx = msg?.message?.extendedTextMessage?.contextInfo || m?.message?.extendedTextMessage?.contextInfo;
      let _q = _ctx?.quotedMessage;
      if(_q?.imageMessage) _img=_q.imageMessage;
    }catch(e){}
    try{
      if(!_img && m?.message?.imageMessage) _img=m.message.imageMessage;
      if(!_img && msg?.message?.imageMessage) _img=msg.message.imageMessage;
    }catch(e){}
    if(!_img) return reply('❌ No image found. Send image alone, then reply to it with .setpp');
    await reply('⏳ Setting bot PP...');
    const { downloadContentFromMessage } = require('@whiskeysockets/baileys');
    const _stream = await downloadContentFromMessage(_img, 'image');
    let _chunks=[]; for await (const _c of _stream) _chunks.push(_c);
    let _buf = Buffer.concat(_chunks);
    await sock.updateProfilePicture(sock.user.id, _buf);
    return reply('✅ BOT PP CHANGED! Check bot profile now.');
  }catch(e){ return reply('❌ Failed: '+(e.message||e)); }
}
module.exports={run};
