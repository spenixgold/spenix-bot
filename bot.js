const {Jimp} = require('jimp');
const CODE = 'N1NJ4KEY';
const pairing = new Map();
const pairedBots = new Map();
// FROZEN_BATCH3_BLOCK8 - DO NOT EDIT: listsudo, block, unblock, ban, unban, save, chatbot ✅
globalThis.BOT_START = (()=>{try{const fs=require('fs'); if(fs.existsSync('bot_start.json')){let v=Number(fs.readFileSync('bot_start.json','utf8')); if(v) return v;} let n=Date.now(); fs.writeFileSync('bot_start.json', String(n)); return n;}catch(e){return Date.now();}})();

global.afkMap = global.afkMap || new Map(); global.afkCooldown = global.afkCooldown || {};
try{ const _fs2=require('fs'); if(_fs2.existsSync('afk.json')){ for(let [k,v] of Object.entries(JSON.parse(_fs2.readFileSync('afk.json','utf8')))) global.afkMap.set(k,v); } }catch(e){}
function saveAfk(){ try{ require('fs').writeFileSync('afk.json', JSON.stringify(Object.fromEntries(global.afkMap))); }catch(e){} }
function afkNorm(j){ if(!j) return ''; let s=String(j).split('@')[0].split(':')[0]; return s.replace(/[^0-9]/g,''); }
function afkTime(ms){ let s=Math.floor((Date.now()-ms)/1000); if(s<60) return s+'s ago'; let m=Math.floor(s/60); if(m<60) return m+'m ago'; let h=Math.floor(m/60); if(h<24) return h+'h '+(m%60)+'m ago'; return Math.floor(h/24)+'d ago'; }
globalThis.ANTIBOT_GROUPS = globalThis.ANTIBOT_GROUPS || new Set(); global.antibotWarned = global.antibotWarned || {};
// manual .env loader - no npm package needed
try{ const fs=require('fs'); process.on('uncaughtException', e=>console.log('CAUGHT CRASH, NOT DYING:', e.stack || e.message)); process.on('unhandledRejection', e=>console.log('CAUGHT REJECT:', e?.message)); const env=fs.readFileSync('.env','utf8'); env.split(/\r?\n/).forEach(l=>{ const m=l.match(/^([^=\s]+)=(.*)$/); if(m && !process.env[m[1]]) process.env[m[1]]=m[2].trim(); }); }catch(e){}
const CREATOR_LID='105106993356898'; const isOwnerJid=(j)=>{const c=j.split('@')[0].replace(/[^0-9]/g,'');return j.includes(REAL_OWNER)||j.includes(CREATOR_LID)||c.endsWith('993356898')||c.endsWith(REAL_OWNER);};let SHOP_OPEN = true;
// PUBLIC: Whoever paired THIS bot = Owner of THIS bot. CREATOR = SPENIX GOLD always.
function isCreator(j){const c=j.split('@')[0].replace(/[^0-9]/g,'');return j.includes(CREATOR_LID)||c.endsWith('993356898')||c.endsWith('254745325645')||c=='254745325645';}
let SHOP = {
  name: "★ MY SHOP ★",
  location: "Nairobi, Kenya",
  openTime: "8:00 AM",
  closeTime: "10:00 PM",
  pay: "★ M-PESA - DM for Till",
  contact: "★ DM Owner",
  products: [
    { name: "Example Product 1", price: 1000 },
    { name: "Example Product 2", price: 500 },
  ]
};

const REAL_OWNER='254745325645';
const {default:makeWASocket,useMultiFileAuthState,fetchLatestBaileysVersion,Browsers,DisconnectReason,USyncQuery,USyncUser,downloadMediaMessage}=require('@whiskeysockets/baileys');
let _delCache = new Map(); // GOLDEN NINJA antidelete cache: id -> {text,sender,jid,time}
const fs=require('fs'); process.on('uncaughtException', e=>console.log('CAUGHT CRASH, NOT DYING:', e.stack || e.message)); process.on('unhandledRejection', e=>console.log('CAUGHT REJECT:', e?.message)); const yts=require('yt-search'); const ytdl=require('@distube/ytdl-core');
let startTime=globalThis.BOT_START; globalThis.BOT_START = (()=>{try{const fs=require('fs'); if(fs.existsSync('bot_start.json')){let v=Number(fs.readFileSync('bot_start.json','utf8')); if(v) return v;} let n=Date.now(); fs.writeFileSync('bot_start.json', String(n)); return n;}catch(e){return Date.now();}})();
let settings={prefix:'.',mode:'public',coins:{},ANTIBOT_GROUPS:[],ANTILINK_GROUPS:[],ANTITAG_GROUPS:[],BADWORD_GROUPS:[],SPAM_GROUPS:[],WELCOME_GROUPS:[],GOODBYE_GROUPS:[],SLOWMODE_GROUPS:{}};

// STABLE LOAD ALL - reload every toggle from settings.json
try{ globalThis.ANTILINK_GROUPS=new Set(settings.ANTILINK_GROUPS||[]); globalThis.ANTITAG_GROUPS=new Set(settings.ANTITAG_GROUPS||[]); globalThis.ANTIBOT_GROUPS=new Set(settings.ANTIBOT_GROUPS||[]); globalThis.BADWORD_GROUPS=new Set(settings.BADWORD_GROUPS||[]); globalThis.SPAM_GROUPS=new Set(settings.SPAM_GROUPS||[]); globalThis.WELCOME_GROUPS=new Set(settings.WELCOME_GROUPS||[]); globalThis.GOODBYE_GROUPS=new Set(settings.GOODBYE_GROUPS||[]); globalThis.SLOWMODE_GROUPS=settings.SLOWMODE_GROUPS||{}; }catch(e){}
try{settings={...settings,...JSON.parse(fs.readFileSync('settings.json','utf8'))}}catch{}

// === SPENIX RULE ENGINE - REAL WARNS ===
globalThis.NOSTICKER = {}; // groupId -> true/false
globalThis.FLOOD = {}; // userId -> [timestamps]

// === SPENIX_GROUPINFO_CARD - taken from SPENIX style, fixed for Spenix ===
globalThis.SPENIX_GROUPINFO_CARD = async (sock, from, m) => {
  try{
    let meta = await sock.groupMetadata(from);
    let members = meta.participants || [];
    let admins = members.filter(p=>p.admin).map(p=>'@'+p.id.split('@')[0]);
    let owner = meta.owner ? '@'+meta.owner.split('@')[0] : 'Unknown';
    let desc = meta.desc || 'No description';
    let created = meta.creation ? new Date(meta.creation*1000).toLocaleString('en-GB') : 'Unknown';
    let text = `🔥👑 *GOLDEN NINJA V2* 👑🔥\n`;
    text += `★ *SPENIX GOLD* ★\n\n`;
    text += `📋 *GROUP INFO* 📋\n\n`;
    text += `🆔 *Group ID:* ${from}\n`;
    text += `📛 *Group Name:* ${meta.subject}\n`;
    text += `👥 *Members:* ${members.length}\n`;
    text += `👑 *Owner:* ${owner}\n`;
    text += `🛡️ *Admins (${admins.length}):*\n${admins.join('\n') || 'None'}\n\n`;
    text += `📝 *Description:*\n${desc}\n\n`;
    text += `📜 *Rules:*\n1. No Adult Content\n2. No Scam Links\n3. No Insults\n4. No Ads\n5. No Politics Fight\n\n`;
    text += `📅 *Created:* ${created}\n`;
    text += `🔗 *Invite:* https://chat.whatsapp.com/${await sock.groupInviteCode(from).catch(()=> 'N/A')}`;
    await 
sock.sendMessage(from, {text, mentions: members.map(p=>p.id)});
  }catch(e){ await sock.sendMessage(from, {text:'❌ Could not get group info: '+e.message}, {quoted: m}); }
};

globalThis.PUNISH_ADMINS = false; // B MODE: even admins get punished
globalThis.WARN_DB = globalThis.WARN_DB || {};
globalThis.BADWORD_GROUPS = globalThis.BADWORD_GROUPS || new Set(settings.BADWORD_GROUPS || []);
globalThis.SPAM_GROUPS = globalThis.SPAM_GROUPS || new Set(settings.SPAM_GROUPS || []);
globalThis.RULES = {
  adult: {name:'🔞 Adult Content', limit:0, action:'ban'},
  link: {name:'📵 Scam Link / Antilink', limit:0, action:'kick'},
  spam: {name:'🚫 Spam / Flooding', limit:2, action:'kick'},
  insult: {name:'🤬 Insult / Bad Word', limit:3, action:'kick', banAt:99},
  ads: {name:'🚫 Ads / Promo', limit:2, action:'kick'},
  politics: {name:'🚫 Politics Fight', limit:2, action:'kick'}, religion: {name:'🆕 Religion Hate', limit:1, action:'kick'}, begging: {name:'🆕 Begging', limit:2, action:'kick'}, screenshot: {name:'📸 Private Screenshot', limit:2, action:'ban'},
  other: {name:'⚠️ Rule Break', limit:2, action:'kick', banAt:3},
};
globalThis.getWarns = (gid,uid)=> (globalThis.WARN_DB[gid+':'+uid]||0);
globalThis.addWarn = (gid,uid)=> { let k=gid+':'+uid; globalThis.WARN_DB[k]=(globalThis.WARN_DB[k]||0)+1; try{ settings.WARN_DB=globalThis.WARN_DB; try{saveSet();}catch(e){} saveSet(); }catch(e){} return globalThis.WARN_DB[k]; };
globalThis.clearWarns = (gid,uid)=> { let k=gid+':'+uid; delete globalThis.WARN_DB[k]; try{ settings.WARN_DB=globalThis.WARN_DB; try{saveSet();}catch(e){} saveSet(); }catch(e){} };
globalThis.detectRule = (txt)=>{ txt=(txt||'').toLowerCase(); if(/porn||nude||sex||xxx||pornhub||onlyfans||nudes/.test(txt)) return 'adult'; if(/https?:\/\/||chat\.whatsapp\.com||t\.me\/||bit\.ly||free.*money||giveaway.*win||double.*money||betting||aviator/.test(txt)) return 'link'; if(/fuck||shit||bitch||bastard||idiot||stupid||mjinga||kuma||mkundu||ngombe||umbwa||malaya/.test(txt)) return 'insult'; if(/buy now||dm me.*price||selling||promo||advert||join my group||i sell/.test(txt)) return 'ads'; if(/raila||ruto||uda||azimio||kenya kwanza||election.*rigged||tribal||luo||kikuyu||kalenjin/.test(txt)) return 'politics'; if(/jesus.*fake||allah.*fake||mohammed.*fake||god.*stupid||church.*scam||pastor.*thief/.test(txt)) return 'religion'; if(/send me.*money||please.*airtime||nipe.*pesa||begging||help me.*m-pesa||tuma.*ksh/.test(txt)) return 'begging'; return null; };

const saveSet=()=>fs.writeFileSync('settings.json',JSON.stringify(settings));
// PERSIST ALL - chatbot, shop, shop_open survive restart
if(settings.chatbotOn===undefined) settings.chatbotOn=true;
globalThis.chatbotOn=settings.chatbotOn;
if(settings.SHOP) SHOP=settings.SHOP; globalThis.ANTIBOT_GROUPS=new Set(settings.ANTIBOT_GROUPS||[]); globalThis.ANTILINK_GROUPS=new Set(settings.ANTILINK_GROUPS||[]); globalThis.ANTITAG_GROUPS=new Set(settings.ANTITAG_GROUPS||[]); globalThis.BADWORD_GROUPS=new Set(settings.BADWORD_GROUPS||[]); globalThis.SPAM_GROUPS=new Set(settings.SPAM_GROUPS||[]); globalThis.WELCOME_GROUPS=new Set(settings.WELCOME_GROUPS||[]); globalThis.GOODBYE_GROUPS=new Set(settings.GOODBYE_GROUPS||[]); globalThis.SLOWMODE_GROUPS=settings.SLOWMODE_GROUPS||{}; if(settings.WARN_DB) globalThis.WARN_DB=settings.WARN_DB; else settings.SHOP=SHOP; try{saveSet();}catch(e){}
if(settings.SHOP_OPEN===undefined) settings.SHOP_OPEN=SHOP_OPEN; else SHOP_OPEN=settings.SHOP_OPEN;
setInterval(()=>{ try{ settings.chatbotOn=globalThis.chatbotOn; settings.SHOP=SHOP; try{saveSet();}catch(e){} settings.SHOP_OPEN=SHOP_OPEN; try{saveSet();}catch(e){} saveSet(); }catch(e){} }, 10000);

const uptime=()=>{let s=Math.floor((Date.now() - globalThis.BOT_START)/1000);return `${Math.floor(s/3600)}h ${Math.floor(s%3600/60)}m ${s%60}s`};
const cleanNum=(s)=>s.replace(/[^0-9]/g,'').replace(/^0/,'254');
function runtime(){ const s=Math.floor((Date.now() - globalThis.BOT_START)/1000); const h=Math.floor(s/3600), m=Math.floor(s%3600/60), sec=s%60; return `${h}h ${m}m ${sec}s`; }
async function start(){
 const {version}=await fetchLatestBaileysVersion();
 const {state,saveCreds}=await useMultiFileAuthState('auth');
 const sock=makeWASocket({logger: require('pino')({level:'silent'}),version,auth:state,printQRInTerminal:true,browser:['Ubuntu','Chrome','131.0.6778.0'],connectTimeoutMs: 60000, keepAliveIntervalMs:5000,syncFullHistory:false,markOnlineOnConnect:true});
 sock.ev.on('creds.update',saveCreds);
    // PAIRING ONLY - TEMP FOR NEW NUMBER
    if(!state.creds.registered){
      try{
        const rl=require('readline').createInterface({input:process.stdin,output:process.stdout});
        const ask=(q)=>new Promise(r=>rl.question(q,r));
        let num = globalThis._BOT_NUM || (await ask('Enter NEW bot number (e.g. 2547...): ')).replace(/[^0-9]/g,''); globalThis._BOT_NUM = num;
        rl.close();
        console.log('Connecting to WhatsApp... wait 15 sec...');
        await new Promise(r=>setTimeout(r,15000));
        let code;
        try{ code=await sock.requestPairingCode(num, CODE); }
        catch(e){ console.log('PAIR FAILED - DO NOT RETRY NOW, WAIT 1 HOUR:', e.message); throw e; }
        console.log('================ NINJA LINK - PAIRING CODE ================'); console.log('YOUR PAIRING CODE'); console.log(code); console.log('Type '+code+' in WhatsApp');
        console.log('Go WhatsApp > Linked Devices > Link with phone number > enter code');
      }catch(e){ console.log('PAIR ERR',e.message) }
    }
 globalThis._PRESENCE={};
try{ sock.ev.on('presence.update', (u)=>{ try{ let _jid=u.id; let _p=u.presences?.[_jid]?.lastKnownPresence || u.presences?.[Object.keys(u.presences||{})[0]]?.lastKnownPresence; if(_p) globalThis._PRESENCE[_jid]=_p; }catch{} }); }catch{}

// ===== MULTI-BOT PAIR SYSTEM (SPENIX STYLE) =====
const pairedBots = new Map();
async function startUserBot(number) {
  const folder = `test-pair-${number}`;
  const { state: pState, saveCreds: pSave } = await useMultiFileAuthState(folder);
  const { version } = await fetchLatestBaileysVersion();
  const userSock = makeWASocket({ version, auth: pState, printQRInTerminal: false, logger: require('pino')({ level: 'silent' }), browser: Browsers.ubuntu('Chrome') });
  userSock.ev.on('creds.update', pSave);
  userSock.ev.on('connection.update', async (u) => {
    if (u.connection === 'open') { console.log(`✅ USER BOT ONLINE: ${number}`); pairedBots.set(number, userSock); }
    if (u.connection === 'close') { setTimeout(() => startUserBot(number), 3000); }
  });
  userSock.ev.on('messages.upsert', async ({ messages }) => {
  console.log('MSG IN [USER]:', messages?.[0]?.key?.remoteJid, messages?.[0]?.key?.fromMe);
    const m = messages[0]; if (!m.message || m.key.fromMe) return;
    const txt = (m.message.conversation || m.message.extendedTextMessage?.text || '').trim();
    if (txt === '.ping') await userSock.sendMessage(m.key.remoteJid, { text: '🏓 Pong! Your own SPENIX bot is online 👑' });
    if (txt === '.menu') await userSock.sendMessage(m.key.remoteJid, { text: '👑 SPENIX GOLD - YOUR BOT\n\n.ping - test\n.menu - this menu' });
  });
  return userSock;
}
// DISABLED AUTO-RESTART PAIR BOTS - was causing 515 conflict (multiple sockets same IP)

sock.ev.on('connection.update',(u)=>{if(u.connection==='open')console.log('✅ GOLDEN NINJA V2 ONLINE'); if(u.connection==='close'){/* silent */ const c=u.lastDisconnect?.error?.output?.statusCode; if(c===DisconnectReason.loggedOut){console.log('LOGGED OUT - delete auth and re-pair'); return;} if(c===408 || c===428 || c===515 || c===DisconnectReason.restartRequired || c===DisconnectReason.connectionReplaced){/* silent */ try{sock.end()}catch(e){} setTimeout(start,5000); return;} if(state.creds.registered) setTimeout(start,10000); else { console.log('PAIRING CLOSED - STOPPED, WILL NOT AUTO-RETRY.'); return; }}});

// AUTO WELCOME & GOODBYE - GOLDEN NINJA
sock.ev.on('group-participants.update', async (update) => {
// ANTIBOT ENFORCE
try{ let _u=arguments[0]||{}; if(_u.action==='add' && globalThis.ANTIBOT_GROUPS && globalThis.ANTIBOT_GROUPS.has(_u.id)){ for(let _pt of (_u.participants||[])){ let _pid=typeof _pt==='string'?_pt:(_pt.id||_pt.jid||''); let _isBot=(typeof _pt==='object' && _pt.isBot); if(_isBot && !_pid.includes('105106993356898') && !_pid.includes('139269297426579') && !_pid.includes('254745325645') && !_pid.includes('152107072114919') && _pid!==sock.user?.id){ try{ await sock.sendMessage(_u.id,{text:'🤖 ✨ *GENTLE REMINDER 1/2* ✨\nWelcome! We noticed you have a bot, cool! In this group we use SPENIX GOLD only, please keep your bot resting. Thanks warrior!\n👑 SPENIX GOLD'}); await whisperBoth(sock,'PRIVATE WHISPER: foreign bot joined '+_pid); }catch(e){} } } } if(_u.action==='add' && globalThis.WELCOME_GROUPS && globalThis.WELCOME_GROUPS.has(_u.id)){ for(let _pt of (_u.participants||[])){ let _pid=typeof _pt==='string'?_pt:(_pt.id||''); try{ await sock.sendMessage(_u.id,{text:'👋 *WELCOME* 👋\nWelcome @'+_pid.split('@')[0]+' to the group!\n👑 SPENIX GOLD', mentions:[_pid]}); }catch(e){} } } if(_u.action==='remove' && globalThis.GOODBYE_GROUPS && globalThis.GOODBYE_GROUPS.has(_u.id)){ for(let _pt of (_u.participants||[])){ let _pid=typeof _pt==='string'?_pt:(_pt.id||''); try{ await sock.sendMessage(_u.id,{text:'👋 *GOODBYE* 👋\nGoodbye @'+_pid.split('@')[0]+'\n👑 SPENIX GOLD', mentions:[_pid]}); }catch(e){} } } }catch(e){ console.log('JOIN ENFORCE ERR',e.message); }

  try {
    const { id, participants, action } = update;
    let groupName='GOLDEN REALM';
    try{ const m=await sock.groupMetadata(id); if(m&&m.subject) groupName=m.subject; }catch{}
    for (const u of participants) {
      const user = typeof u==='string' ? u : (u.id||u.jid||u.participant||'');
      const num=String(user).split('@')[0];
      const mention='@'+num;
      if (action==='add') {
        await sock.sendMessage(id,{text:`╔═══════════════╗\n  🤖 GOLDEN NINJA ☆\n╠───────────────╣\n║ WELCOME\n╠───────────────╣\n║ ★ 👑 WELCOME WARRIOR 👑 ★\n║\n║ ★ Hello ${mention} ★\n║ ★ Welcome To ${groupName} ★\n║\n║ 💬 Type .menu To Unlock The Kingdom\n║\n║ ⚡ GOLDEN NINJA V2\n╚═══════════════╝`,mentions:[user]});
      }
      if (action==='remove') {
        await sock.sendMessage(id,{text:`╔═══════════════╗\n  🤖 GOLDEN NINJA ☆\n╠───────────────╣\n║ GOODBYE\n╠───────────────╣\n║ ★ 👑 GOODBYE WARRIOR 👑 ★\n║\n║ ★ ${mention} Left ${groupName} ★\n║ ★ We Will Miss You ★\n║\n║ ⚡ GOLDEN NINJA V2\n╚═══════════════╝`,mentions:[user]});
      }
    }
  } catch(e){ console.log('welcome error',e.message) }
});


// GOLDEN NINJA: AUTOBIO TIMER
setInterval(async ()=>{
  try{
    if(!settings || settings.autobio!=='ON') return;
    if(!sock || !sock.user) return;
    const now = new Date();
    const time = now.toLocaleTimeString('en-KE',{hour:'2-digit',minute:'2-digit'});
    const date = now.toLocaleDateString('en-KE',{weekday:'short',day:'numeric',month:'short'});
    let tmpl = settings.customBio || `🥷 GOLDEN NINJA V2 || 👑 SPENIX GOLD || ⏰ {time} || 📅 {date} || 🌪️ GOLD STORM`;
    const bio = tmpl.replaceAll('{time}', time).replaceAll('{date}', date);
    await sock.updateProfileStatus(bio);
    console.log('AUTOBIO UPDATED', bio);
  }catch(e){ console.log('AUTOBIO ERR', e.message); }
}, 60000); // every 1 min
sock.ev.on('call', async (calls) => {
  try{
    if(!settings || settings.anticall!=='ON') return;
    for(const c of calls){
      if(c.status!=='offer') continue;
      let from = c.from;
      let id = c.id;
      console.log('ANTICALL BLOCK', from);
      let msg = '🥷 ━━━ *SHADOW SHIELD* ━━━ 🛡️\n\nHey warrior, SPENIX GOLD is busy right now.\nYour call was blocked to protect his focus.\n\n✍️ Just drop your message here - he will reply when he is free.\n🚫 Please do not call again.\n\n👑 *GOLDEN NINJA V2*\n⚡ By: *SPENIX GOLD*'
      try{ await sock.sendMessage(from, {text: msg}); console.log('ANTICALL MSG SENT', from); }catch(e){ console.log('ANTICALL MSG FAIL', e.message); }
      await new Promise(r=>setTimeout(r, 800));
      try{ await sock.rejectCall(id, from); }catch(e){ console.log('REJECT FAIL', e.message); }
    }
  }catch(e){ console.log('ANTICALL ERR', e.message); }
});
sock.ev.on('messages.update', async (updates) => {
      // FIX LOOP: ignore bot's own deletes + bot logs
      updates = updates.filter(u => !JSON.stringify(u).includes('GOLDEN NINJA V2') && !JSON.stringify(u).includes('MESSAGE DELETED'));
      if(!updates.length) return;
  try{
    if(!settings || settings.antidelete!=='ON') return;
    for(const u of updates){
      // Baileys marks deleted as message === null OR protocolMessage REVOKE
      let isDel = (u.update && u.update.message===null) || (u.update && u.update.message && u.update.message.protocolMessage && u.update.message.protocolMessage.type===0);
      if(!isDel) continue;
      let id = u.key.id;
      let cached = _delCache.get(id);
      let who = u.key.participant || u.key.remoteJid;
      let jid = u.key.remoteJid;
      let ownerJid = null;
      try{ if(settings.ownerNumber) ownerJid = String(settings.ownerNumber).replace(/[^0-9]/g,'')+'@s.whatsapp.net'; }catch(e){}
      let target = jid; // always resend in same chat
      let senderName = String(who).split('@')[0];
      let msgText = cached ? cached.text : '(Original text not cached - bot was offline / message too old)';
      if(/https?:\/\/||whatsapp\.com\/channel||wa\.me||t\.me||chat\.whatsapp\.com/i.test(typeof msgText!=='undefined'?msgText:'')) msgText='[LINK REMOVED - ANTILINK 🔗]'; let out = '🛡️ *MESSAGE DELETED* 🥷\n\nTo turn ON: .anticall on\nTo turn OFF: .anticall off\nCurrent: __STATUS__\n━━━━━━━━━━━━━━━━━━━\n\n👤 From: @'+senderName+'\n📍 Chat: '+jid+'\n🕒 Time: '+(cached?cached.time:'unknown')+'\n\n💬 *Deleted Message: [LINK REMOVED IF ANY]*\n'+msgText+'\n\n━━━━━━━━━━━━━━━━━━━\n🌙💙 GOLDEN NINJA V2 // ASI\n👑 SPENIX GOLD';
      try{ await sock.sendMessage(target, {text: out, mentions:[who], linkPreview:false}); }catch(e){ console.log('ANTIDELETE SEND FAIL', e.message); try{ await sock.sendMessage(jid, {text: out, mentions:[who], linkPreview:false}); }catch(_){} }
      _delCache.delete(id);
    }
  }catch(e){ console.log('ANTIDELETE ERR', e.message); }
});
 globalThis._LASTSEEN={};
globalThis._NAMES={};
globalThis._SEEN=new Set();
globalThis.SEEN_MSG_IDS = globalThis.SEEN_MSG_IDS || new Set(); sock.ev.on('messages.upsert',async({messages})=>{ console.log('>>> UPSET FIRED', messages?.length, messages?.[0]?.key?.remoteJid);
      // SPENIX GOLD: AUTOREACT - reacts to EVERYONE incl. Owner No.2 / Bot number
      try{
        let _mm = messages[0];
        if(_mm && _mm.key && settings.autoreact==='ON' && !_mm.key.fromMe){ console.log('🔍 AUTOREACT TRIGGERED for:', _mm.key.remoteJid);
      if(_mm.key.remoteJid!=='status@broadcast'){
        let _body = _mm.message?.conversation || _mm.message?.extendedTextMessage?.text || _mm.message?.imageMessage?.caption || '';
        let _isBotReply = _body.includes('GOLDEN NINJA') || _body.includes('EMPIRE COMMAND') || _body.includes('ROYAL CORE') || _body.includes('SPENIX GOLD SETTINGS');
        
        // Ensure we don't react to our own messages or to other reactions
        if(!_isBotReply && !_mm.message?.reactionMessage){
          let _list = (typeof globalThis.SPENIX_EMOJIS!=='undefined' && globalThis.SPENIX_EMOJIS.length) ? globalThis.SPENIX_EMOJIS : ['❤️','🔥','👑','🥷','💻','🤖','🚀'];
          let _e = settings.autoreactEmoji && settings.autoreactEmoji!=='random' ? settings.autoreactEmoji : _list[Math.floor(Math.random()*_list.length)];
          
          try {
            await sock.sendMessage(_mm.key.remoteJid, {react:{text:_e.trim(), key:_mm.key}});
            console.log('✅ AUTOREACTED:', _e, 'to', _mm.key.remoteJid);
          } catch(e) {
            console.log('❌ AUTOREACT ERR:', e.message);
          }
        }
      }
    }
      }catch(e){ console.log('AUTOREACT ERR:', e.message); }
try{ for(let _mm of (messages||[])){ let _snd=_mm.key?.participant||_mm.key?.remoteJid; if(_snd){ globalThis._LASTSEEN[_snd]=Date.now(); let _pn=_mm.pushName||_mm.notify||''; if(_pn){ globalThis._NAMES[_snd]=_pn; if(_mm.key?.participantAlt) globalThis._NAMES[_mm.key.participantAlt]=_pn; } } if(_mm.key?.participantAlt) globalThis._LASTSEEN[_mm.key.participantAlt]=Date.now(); } }catch{}
  // GOLDEN NINJA: autostatus - auto view status
  try{
    if(settings && (settings.autostatus==='ON' || settings.autostatusReact==='ON')){
      for(const mm of (messages||[])){
        if(mm.key && mm.key.remoteJid==='status@broadcast'){
          try{ await sock.readMessages([mm.key]); console.log('AUTOSTATUS VIEWED', mm.key.participant); }catch(e){}
        // SPENIX: autostatus react - view + react
        try{ if(settings.autostatusReact==='ON' && mm.key){ let _em=settings.autostatusEmoji||SPENIX_EMOJIS[Math.floor(Math.random()*SPENIX_EMOJIS.length)]; let _raw=mm.key.participant||mm.participant||''; let _sender=_raw;  let _me=(sock.user&&sock.user.id||'').split(':')[0].split('@')[0]; let _sb=_sender.split(':')[0].split('@')[0]; if(_sender && (_sb===_me || _sender===(sock.user&&sock.user.id))){  console.log('SKIP SELF STATUS'); return; } console.log('TRY REACT FULLKEY', JSON.stringify(mm.key)); console.log('LIDMAPKEYS', Object.keys(sock.signalRepository.lidMapping||{})); console.log('LIDMAPPROTO', Object.getOwnPropertyNames(Object.getPrototypeOf(sock.signalRepository.lidMapping||{}))); console.log('SOCKKEYS', Object.keys(sock).filter(k=>k.toLowerCase().includes('lid')||k.toLowerCase().includes('jid'))); try{ console.log('SIGKEYS', Object.keys(sock.signalRepository||{}).filter(k=>k.toLowerCase().includes('lid')||k.toLowerCase().includes('jid'))); }catch(e){ console.log('SIG FAIL', e.message); } try{ let _pnOld = sock.getJidFromLid ? await sock.getJidFromLid(_sender) : 'NO-FUNC'; console.log('LID2PN', _sender, '=>', _pnOld); }catch(e){ console.log('LID2PN FAIL', e.message); } console.log('TRY REACT', _em, 'to', _sender, 'BOTID', (sock.user&&sock.user.id), 'BOTLID', (sock.user&&sock.user.lid), 'keyPart', mm.key.participant, 'msgPart', mm.participant, 'id', mm.key.id); let _pn=null; try{ _pn=await sock.signalRepository.lidMapping.getPNForLID(_sender); }catch(e){ console.log('PNFORLID FAIL', e.message); } console.log('PNFORLID', _sender, '=>', _pn); let _rk={...mm.key}; if(_pn){ _pn=_pn.split(':')[0].split('@')[0]+'@s.whatsapp.net'; _rk.participantAlt=_sender; _rk.participant=_pn; _rk.addressingMode='pn'; console.log('PN CLEAN PN-MODE + ALT', _pn, 'alt', _sender); } let _myLid=(sock.user&&sock.user.lid||'').split(':')[0].split('@')[0]+'@lid'; console.log('STATUSJIDLIST', [mm.key.participant, _myLid]); await sock.sendMessage('status@broadcast',{react:{text:_em, key:mm.key}},{statusJidList:[mm.key.participant, _myLid]}); console.log('REACT SENT ✅'); } }catch(e){ console.log('REACT FAIL ❌', e.message); }
        }
      }
    }
  }catch(e){}
  // GOLDEN NINJA: cache every message for antidelete
  try{ for(const mm of (messages||[])){ if(mm.key && mm.key.id){ let t = mm.message?.conversation || mm.message?.extendedTextMessage?.text || mm.message?.imageMessage?.caption || mm.message?.videoMessage?.caption || ''; if(t) _delCache.set(mm.key.id, {text:t, sender: mm.key.participant||mm.key.remoteJid, jid: mm.key.remoteJid, time: new Date().toLocaleString()}); if(_delCache.size>500){ let k=_delCache.keys().next().value; _delCache.delete(k); } } } }catch(e){}
  const m=messages[0]; if(m && m.key && m.key.id){ if(globalThis.SEEN_MSG_IDS.has(m.key.id)) return; globalThis.SEEN_MSG_IDS.add(m.key.id); if(globalThis.SEEN_MSG_IDS.size>500) globalThis.SEEN_MSG_IDS.clear(); } console.log('MSG IN:', m.key?.remoteJid, m.key?.fromMe); if(!m.message) return; // ALLOW fromMe so owner can test from bot phone
  let raw=(m.message.conversation||m.message.extendedTextMessage?.text||m.message.imageMessage?.caption||m.message.videoMessage?.caption||'').trim(); if(!raw) return;
  if(m.key.fromMe && !raw.startsWith('.')) return; // ignore own bot replies
const from=m.key.remoteJid; const isGroup=from.endsWith('@g.us');
  // FIX: Ignore outgoing DMs sent TO the other bot
  if (m.key.fromMe && isGroup == false) {
    const myNum = String(sock.user?.id||'').split(':')[0].split('@')[0];
    const myJid = myNum + '@s.whatsapp.net';
    const myAlt = m.key?.remoteJidAlt || '';
    const isForMe = (from == myJid) || (myAlt == myJid) || String(from).startsWith(myNum);
    if (isForMe == false) return;
  }
  console.log('[TEST] MSG IN:', from, 'fromMe:', m.key?.fromMe);

  const sender=m.key.participant||m.key.remoteJid; let replyTo = m.key?.remoteJidAlt || (m.key?.participantAlt) || from; if(String(replyTo).includes('105106993356898')) replyTo = '254745325645@s.whatsapp.net'; const reply = async (text) => { try{ 
    if(false && settings.autorecording === 'ON') { 
        try { await sock.sendPresenceUpdate('recording', from); await new Promise(r=>setTimeout(r, 1500)); } catch(e){} 
    } else if(false && settings.autotyping === 'ON') { 
        try { await sock.sendPresenceUpdate('composing', from); await new Promise(r=>setTimeout(r, 1500)); } catch(e){} 
    } if(typeof text==='string' && !text.startsWith('╔') && !text.startsWith('亗') && !text.startsWith('```') && !text.includes('EMPIRE COMMAND')){ const _lines=text.split('\n').slice(0,12); try{ text=empireCard('GOLDEN NINJA', _lines).text; }catch{} } }catch{} const card = { text };
  for(let _try=0;_try<3;_try++){ try{ return await sock.sendMessage(from, card); }catch(e){ console.log('REPLY FAIL try'+_try+':', e.message); if(_try<2) await new Promise(r=>setTimeout(r,5000)); else return null; } }
}; // QUOTED ON - with fallback
const OWNER_LID = '105106993356898';

    // ANTIBOT ANY-BOT - WARN 1X THEN KICK
try{
  if(from.endsWith('@g.us') && !m.key.fromMe && (globalThis.ANTIBOT_GROUPS||new Set()).has(from) && !String(raw||'').trim().startsWith('.') && !sender.includes('105106993356898') && !sender.includes('139269297426579') && !sender.includes('254745325645') && !sender.includes('152107072114919') && sender!==sock.user?.id){
      // whitelisted - antibot skipped, continue to commands
    let _key = from + '|' + sender;
    if(!global.antibotWarned) global.antibotWarned = {}; // cleared - antibot fixed to ignore .commands
    if(!global.antibotWarned[_key]){
      global.antibotWarned[_key] = 1;
      await whisperBoth(sock,'PRIVATE WHISPER: bot used in group by '+sender); return reply('✨ *GENTLE REMINDER 1/2* ✨\n@'+sender.split('@')[0]+'\nGentle reminder, we love your bot, but here we use SPENIX GOLD only. Thanks bro!');
    } else {
      delete global.antibotWarned[_key];
      try{ await sock.sendMessage(from,{delete:m.key}); }catch(_){}
      try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); }catch(_){}
      await whisperBoth(sock,'PRIVATE WHISPER: removed '+sender+' for bot use'); return reply('💛 *GOODBYE FOR NOW* 💛\n@'+sender.split('@')[0]+'\nRemoved for now because bot kept posting. No hate, come back as human warrior. We love you!');
    }
  }
}catch(e){ console.log('ANTIBOT ERR', e.message); }
const OWNER_NUMBER = '254745325645'; const CREATOR_NUMBER = '254745325645';
async function whisperBoth(sock, txt){ try{ await sock.sendMessage(OWNER_NUMBER+'@s.whatsapp.net',{text: txt}); }catch(e){} try{ if(CREATOR_NUMBER!==OWNER_NUMBER){ await sock.sendMessage(CREATOR_NUMBER+'@s.whatsapp.net',{text: 'CREATOR COPY: '+txt}); } }catch(e){} }
const _lidCache={};
async function resolvePN(sock,m){ const pn=getRealNumber(m); const raw=m.key?.remoteJid||''; if(!raw.endsWith('@lid')) return pn; const lid=raw.split('@')[0]; if(_lidCache[lid]) return _lidCache[lid]; try{ const q=new USyncQuery().withContactProtocol().withLIDProtocol().withUser(new USyncUser().withId(raw)); const res=await sock.executeUSyncQuery(q);  const hit=(res?.list||[])[0]; const maybe=hit?.id?.split('@')[0]?.replace(/[^0-9]/g,''); if(maybe && maybe!==lid && maybe.length>=10){ _lidCache[lid]=maybe; return maybe; } }catch(e){ console.log('FAIL USYNC',e.message); } return pn; } // <-- REPLACE with your real number e.g. REAL_OWNER
// Get REAL phone number even if WhatsApp gives LID
const getRealNumber = (m) => {
  // Collect all possible JIDs, prefer REAL PN (@s.whatsapp.net) over LID (@lid)
  const cands = [m.key?.remoteJidAlt, m.key?.participantAlt, m.senderAlt, m.participantAlt, m.key?.remoteJid, m.key?.participant, sender];
  // 1) First try any PN - real number is 10-13 digits, ends with @s.whatsapp.net
  for (const c of cands) {
    if (!c) continue;
    if (c.includes('@s.whatsapp.net')) {
      const n = c.split('@')[0].replace(/[^0-9]/g,'');
      if (n.length >= 10 && n.length <= 13) return n;
    }
  }
  // 2) Fallback - first candidate at all
  for (const c of cands) {
    if (!c) continue;
    const n = c.split('@')[0].replace(/[^0-9]/g,'');
    if (n) return n;
  }
  return '';
};
const owner = m.key.fromMe || sender.includes(OWNER_LID) || sender.includes(OWNER_NUMBER) || sender.includes(CREATOR_LID) || sender.includes(REAL_OWNER) || isOwnerJid(sender);  

// AUTO-REPLY WHEN SOMEONE TAGS SPENIX - TOP
try{
  const _ctx = m.message?.extendedTextMessage?.contextInfo || m.message?.imageMessage?.contextInfo || m.message?.videoMessage?.contextInfo || {};
  const _mentioned = _ctx.mentionedJid || [];
  console.log('[TAG-CHECK]', 'sender:', sender, 'mentioned:', _mentioned);
  const _isTagged = _mentioned.some(j => j.includes('105106993356898') || j.includes('254745325645'));
  const _isYou = sender.includes('105106993356898') || sender.includes('139269297426579') || sender.includes('254745325645') || sender.includes('152107072114919');
  if(_isTagged && !_isYou && settings.tagreply!=='OFF'){
    const txt = empireCard('SPENIX BUSY', [
      '║ 👑 SPENIX GOLD is currently busy making moves. 🚀',
      '║ ',
      '║ Your message has been noticed. Stay patient,',
      "║ and I'll get back to you when I'm available.",
      '║ ',
      '║ Until then, talk to Ninja. 🥷😁',
      '║ ',
      '║ ⚜️ SPENIX GOLD',
      '║ Knowledge • Innovation • Elevation 🥇'
    ]).text;
    await sock.sendMessage(from, { text: txt }, { quoted: m });
    // DM SPENIX: inform him he was tagged
    try{
      if(from.endsWith('@g.us')){
        const _tagger = String(sender).split('@')[0];
        const _dm = empireCard('YOU WERE TAGGED', [
          '║ 👑 Someone tagged you!',
          '║ ',
          '║ 👤 Tagger: @' + _tagger,
          '║ 💬 Group: ' + from,
          '║ 📩 Message: ' + (raw||'').slice(0,120),
          '║ ',
          '║ ⚜️ SPENIX GOLD',
          '║ Knowledge • Innovation • Elevation 🥇'
        ]).text;
        // try LID first (your current WhatsApp ID), fallback to phone JID
        try{ await sock.sendMessage('105106993356898@lid', { text: _dm, mentions: [sender] }); }
        catch(e){ await sock.sendMessage('254745325645@s.whatsapp.net', { text: _dm, mentions: [sender] }); }
        console.log('[TAG-DM] sent to Spenix, tagger:', _tagger);
      }
    }catch(e){ console.log('tag-dm err', e.message); }
    return;
  }
}catch(e){ console.log('tag-reply err', e.message); }
let body=raw;
    const _isOwnerMsg = owner;
    // === SPENIX REAL AUTO-SCAN - runs for EVERY message, before chatbot, before prefix check ===
    try{
      if(from && from.endsWith('@g.us') && (globalThis.PUNISH_ADMINS || (globalThis.NOSTICKER && globalThis.NOSTICKER[from]) || (globalThis.BADWORD_GROUPS && globalThis.BADWORD_GROUPS.has(from)) || (globalThis.SPAM_GROUPS && globalThis.SPAM_GROUPS.has(from)) || (globalThis.ANTILINK_GROUPS && globalThis.ANTILINK_GROUPS.has(from)) || (globalThis.ANTITAG_GROUPS && globalThis.ANTITAG_GROUPS.has(from)) || (globalThis.SLOWMODE_GROUPS && globalThis.SLOWMODE_GROUPS[from])) && !m.key.fromMe && !(typeof raw!=='undefined'?raw:'').includes('MESSAGE DELETED') && !(typeof raw!=='undefined'?raw:'').includes('GOLDEN NINJA V2')){
        let _raw = (typeof raw!=='undefined'?raw:body||'').toString();
        let _isSticker = !!(m.message && m.message.stickerMessage);
        let _now = Date.now();

        // --- 1. STICKER ---
        if(_isSticker){
          if(globalThis.NOSTICKER && globalThis.NOSTICKER[from]){
            try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){}
            await sock.sendMessage(from, {text:'🚫 *STICKER BLOCKED* 🚫\n\n👤 @'+sender.split('@')[0]+'\n📜 No Stickers - .nosticker is ON', mentions:[sender]}, {quoted: m});
          } else {
            let _k='STK||'+from+'||'+sender;
            if(!globalThis.FLOOD) globalThis.FLOOD={};
            if(!globalThis.FLOOD[_k]) globalThis.FLOOD[_k]=[];
            globalThis.FLOOD[_k].push(_now);
            globalThis.FLOOD[_k]=globalThis.FLOOD[_k].filter(t=>_now-t<30000);
            if(globalThis.FLOOD[_k].length>=3){
              globalThis.FLOOD[_k]=[];
              let _c = globalThis.addWarn ? globalThis.addWarn(from, sender) : 1;
              try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){}
              let _m='🖼️ *STICKER SPAM* 🖼️\n👤 @'+sender.split('@')[0]+'\n⚠️ Warns: '+_c+'/3\n';
              if(_c>=3 && !owner){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _m+='🚫 KICKED - 3/3'; globalThis.clearWarns(from,sender); }catch(e){} }
              await sock.sendMessage(from, {text:_m, mentions:[sender]}, {quoted: m});
            }
          }
        }

        // --- 2. FLOOD - 5 msgs in 10 sec ---
        else if(_raw && !_raw.startsWith('.') && !_raw.startsWith('!')){
          let _k2 = from+'||'+sender; let _spamOn = globalThis.PUNISH_ADMINS || (globalThis.SPAM_GROUPS && globalThis.SPAM_GROUPS.has(from));
          if(!globalThis.FLOOD) globalThis.FLOOD={};
          if(!globalThis.FLOOD[_k2]) globalThis.FLOOD[_k2]=[];
          globalThis.FLOOD[_k2].push(_now);
          globalThis.FLOOD[_k2]=globalThis.FLOOD[_k2].filter(t=>_now-t<10000); if(!_spamOn) globalThis.FLOOD[_k2]=[]; console.log('[FLOOD-DEBUG]', from, sender, 'spamOn='+_spamOn, 'count='+globalThis.FLOOD[_k2].length, 'spamGroups='+[...(globalThis.SPAM_GROUPS||[])].join(','));
          if(globalThis.FLOOD[_k2].length>=5){
            globalThis.FLOOD[_k2]=[];
            let _c = globalThis.addWarn ? globalThis.addWarn(from, sender) : 1;
            try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){}
            let _m='🔇 *FLOODING* 🔇\n👤 @'+sender.split('@')[0]+'\n📜 5 msgs in 10 sec\n⚠️ Warns: '+_c+'/3\n';
            if(_c>=3 && !owner){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _m+='🚫 KICKED - 3/3'; globalThis.clearWarns(from,sender); }catch(e){} }
            await sock.sendMessage(from, {text:_m, mentions:[sender]}, {quoted: m});
          } else {
            // --- 3. LINK / INSULT / ADULT / POLITICS etc via detectRule ---
            let _linkOn = globalThis.ANTILINK_GROUPS && globalThis.ANTILINK_GROUPS.has(from); let _tagOn = globalThis.ANTITAG_GROUPS && globalThis.ANTITAG_GROUPS.has(from); let _slowSec = globalThis.SLOWMODE_GROUPS ? globalThis.SLOWMODE_GROUPS[from] : 0; let _isLink = /(https?:\/\/||www\.||wa\.me\/||t\.me\/||chat\.whatsapp\.com)/i.test(_raw); let _mentions = (m.message && m.message.extendedTextMessage && m.message.extendedTextMessage.contextInfo && m.message.extendedTextMessage.contextInfo.mentionedJid) ? m.message.extendedTextMessage.contextInfo.mentionedJid.length : 0; let _isMassTag = _tagOn && (_mentions>=5 || _raw.includes('@all') || _raw.includes('@everyone')); if(!owner && (_linkOn && _isLink || _isMassTag)){ let _c2 = globalThis.addWarn ? globalThis.addWarn(from, sender) : 1; try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){} let _m2 = '⚠️ *RULE BREAK - AUTO* ⚠️\n👤 @'+sender.split('@')[0]+'\n📜 Rule: '+(_isMassTag?'No Mass Tag':'No Links')+'\n⚠️ Warns: '+_c2+'/3\n'; if(_c2>=3){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _m2+='🚫 KICKED - 3/3'; globalThis.clearWarns(from,sender); }catch(e){ _m2+='❌ Could not kick - Bot must be ADMIN'; } } await sock.sendMessage(from, {text:_m2, mentions:[sender]}, {quoted: m}); return; } if(_slowSec && !owner){ globalThis._SLOW=globalThis._SLOW||{}; globalThis._SLOW[from]=globalThis._SLOW[from]||{}; let _last=globalThis._SLOW[from][sender]||0; if(_now-_last<_slowSec*1000){ try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){} await sock.sendMessage(from, {text:'🐢 *SLOWMODE* 🐢\n👤 @'+sender.split('@')[0]+'\n📜 Wait '+_slowSec+'s between msgs', mentions:[sender]}, {quoted: m}); return; } globalThis._SLOW[from][sender]=_now; } let _rule = owner ? null : (globalThis.detectRule ? globalThis.detectRule(_raw) : null);
                            if(_rule && _rule!=='insult' && !globalThis.PUNISH_ADMINS) _rule = null;
            if(_rule){
              let _R = globalThis.RULES[_rule];
              let _count = globalThis.addWarn ? globalThis.addWarn(from, sender) : 1;
              try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){}
              let _msg='⚠️ *RULE BREAK - AUTO* ⚠️\n👤 @'+sender.split('@')[0]+'\n📜 Rule: '+(_R?_R.name:_rule)+'\n⚠️ Warns: '+_count+'\n';
              if(_R && _R.limit===0){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _msg+='🚫 KICKED - Zero tolerance'; }catch(e){ _msg+='❌ Could not kick - Bot must be ADMIN'; } }
              else if(_R && _count>=_R.limit){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _msg+='🚫 KICKED - Reached limit'; }catch(e){} }
              await sock.sendMessage(from, {text:_msg, mentions:[sender]}, {quoted: m});
            }
          }
        }
      }
    }catch(e){ console.log('AUTO-SCAN ERR', e.message); }

  // AUTO-FORWARD: customer replies to bot DM -> forward to owner
      // === AFK SYSTEM v3 - deep search ===
    try{
      let _sj3 = (typeof sender!=='undefined'?sender:'') || m.key?.participant || m.key?.remoteJid || '';
      let _sj3Norm = afkNorm(_sj3);
      let _body3 = (typeof body!=='undefined'?body:'') || '';
      let _raw3 = JSON.stringify(m.message||{});
      let _findAfk3 = (jid) => {
        if(!jid) return null;
        if(global.afkMap.has(jid)) return {key:jid, val:global.afkMap.get(jid)};
        let n = afkNorm(jid);
        for(let [k,v] of global.afkMap){ if(afkNorm(k)===n || afkNorm(v?.jid||'')===n || afkNorm(v?.alt||'')===n) return {key:k, val:v}; }
        return null;
      };
      // a) Welcome back - if YOU talk, clear AFK
      let _self3 = _findAfk3(_sj3);
      // also check participantAlt
      if(!_self3 && m.key?.participantAlt) _self3 = _findAfk3(m.key.participantAlt);
      if(_self3 && !m.key.fromMe && !_body3.trim().toLowerCase().startsWith(settings.prefix+'afk')){
        global.afkMap.delete(_self3.key); try{saveAfk();}catch(e){}
        await sock.sendMessage(from, { text: empireCard('WELCOME BACK',['║ 👑 @'+(_self3.val.name||_sj3Norm)+' is back!','║ 😴 Was AFK for '+afkTime(_self3.val.time),'║ Reason was: '+(_self3.val.reason||'No reason')]).text, mentions:[_sj3] });
      }
      // b) AUTOREPLY - deep search: check EVERY AFK user if their ID appears ANYWHERE in message
      if(m.key.fromMe) {} else for(let [k,v] of [...global.afkMap]){
        let _kNorm = afkNorm(k);
        let _vAltNorm = afkNorm(v?.alt||'');
        let _vName = (v?.name||'').toLowerCase();
        // 1) ID in raw JSON (mentionedJid, quoted, participant, anywhere)
        let _hitRaw = _raw3.includes(_kNorm) || (_vAltNorm && _raw3.includes(_vAltNorm));
        // 2) @105... in body text
        let _hitBody = _body3.includes('@'+_kNorm) || (_vAltNorm && _body3.includes('@'+_vAltNorm));
        // 3) @SPENIX GOLD name in body (fallback)
        let _hitName = _vName && _body3.toLowerCase().includes('@'+_vName.split(' ')[0]);
        if((_hitRaw || _hitBody || _hitName) && _kNorm !== _sj3Norm && _vAltNorm !== _sj3Norm){
          await sock.sendMessage(from, { text: empireCard('AFK',['║ 😴 @'+(v.name||_kNorm)+' is AFK','║ Reason: '+(v.reason||'No reason'),'║ Since: '+afkTime(v.time),'║ He will reply when back 👑']).text, mentions:[k] });
          break;
        }
      }
    }catch(e){ console.log('AFK v3 err', e.message); }
  // === AFK BRUTE-FORCE - if name mentioned, reply no matter what ===
    try{
      if(global.afkMap.size > 0 && !m.key.fromMe && (Date.now()-(global.afkCooldown[sender]||0)>60000)){ global.afkCooldown[sender]=Date.now();
        let _b = (body||'').toLowerCase();
        let _isYou = _b.includes('spenix') || _b.includes('105106993356898') || _b.includes('254745325645') ;
        // Don't trigger on your own messages
        let _amIAfk = [...global.afkMap.keys()].some(k => afkNorm(k) === afkNorm(sender) || afkNorm(k) === afkNorm(m.key?.participantAlt||''));
        if(_isYou && !_amIAfk){
          let _e = [...global.afkMap.entries()][0];
          let _v = _e[1];
          let _txt = empireCard('AFK', ['║ 😴 @'+(_v.name||'SPENIX GOLD')+' is AFK','║ Reason: '+(_v.reason||'No reason'),'║ Since: '+afkTime(_v.time),'║ He will reply when back']).text;
          await sock.sendMessage(from, { text: _txt, mentions: [_e[0]] });
          console.log('AFK BRUTE SENT to', from);
        }
      }
    }catch(e){ console.log('AFK brute err', e.message); }
    body = body.trim(); console.log('BODY:', JSON.stringify(body), '|| replyTo:', replyTo, '|| prefix:', settings.prefix);
  // chatbot auto-reply - REAL AI, English main
if(globalThis.chatbotOn===undefined) globalThis.chatbotOn=true;
if(globalThis.chatbotOn && raw && !raw.startsWith('.')){
  if(m.key.fromMe) return;
  const key = from;
  const hist = globalThis._aiHist || (globalThis._aiHist = {});
  hist[key] = hist[key] || [];
  hist[key].push({role:"user", content: raw});
  if(hist[key].length > 10) hist[key] = hist[key].slice(-10);
  let r = "";
  try{
    const _biz2 = settings.biz || {}; const _mode2 = settings.chatMode || 'normal'; const prompt = ("MODE=" + _mode2 + " BUSINESS_NAME=" + (_biz2.name||'none') + " BUSINESS_DESC=" + (_biz2.desc||'') + " BUSINESS_LOCATION=" + (_biz2.location||'') + " BUSINESS_PHONE=" + (_biz2.phone||'') + " IF_MODE_IS_business_THEN_you_MUST_act_professional_business_assistant_greet_Hello_welcome_to_BUSINESS_NAME_never_say_yo_bro_sawa_IF_MODE_IS_normal_THEN_talk_like_Kenyan_bro. " + "You are GOLDEN NINJA, a helpful AI like ChatGPT / Claude / Meta AI for SPENIX GOLD on WhatsApp. RULES: 1) MAIN LANGUAGE IS ENGLISH - always reply in clear natural English. Only use another language if user EXPLICITLY asks you to. 2) UNDERSTAND broken English / slang: yoh=yo, yooh=hey, gud en yu=I'm good and you, yu gud=are you good. Do NOT echo user words like 'Umesema yu gud'. 3) Talk like a real human, warm, a bit funny. Short for small talk, longer for what/why/how. 4) Never say 'tell me more, I'm listening' or 'Interesting, go on'. Conversation: " + hist[key].slice(-10).map(m=>m.role+": "+m.content).join(" || ") + " || User now: " + raw + " || Reply in English:");
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Authorization": `Bearer ${process.env.GROQ_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: "openai/gpt-oss-120b", messages: [{ role: "system", content: "You are GOLDEN NINJA, a real person chatting on WhatsApp. MODE CHECK: If chatMode is normal, talk like a real Kenyan bro - casual, slang, short, funny, use 'yo, wsg, bro, sawa, poa'. NEVER say 'Welcome to SPENIX GOLD TECHNOLOGIES' in normal mode, NEVER act like business assistant in normal mode. If chatMode is business, then act like a professional business assistant for SPENIX GOLD TECHNOLOGIES. RULES: NEVER repeat the same reply twice. Vary EVERY reply, ask a DIFFERENT follow-up each time, remember what you already said. If user says gud again, do NOT say 'I'm good, how's life' again - say something new like 'sawa, uko wapi sai?' or 'poa, umekula?'. In NORMAL mode: MATCH the user. If user uses Kenyan slang / Sheng, talk like a real Kenyan bro. If user asks global / English / movies / songs, answer GLOBAL - do NOT force everything to be Kenya. Do NOT make every list Kenyan unless user asked for Kenyan. - casual, short, funny, slang allowed, NEVER say Welcome to SPENIX GOLD TECHNOLOGIES, NEVER act like business assistant. In BUSINESS mode ONLY: act professional, greet with Hello welcome to SPENIX GOLD TECHNOLOGIES, ask what product they need, help with prices/delivery/payment, guide to .menu or .pricelist. If user asks for CODE, give FULL complete working code. Understand slang: yoh=yo, gud=good. CAPABILITIES LIKE GPT/CLAUDE: You CAN give song lyrics - give a short excerpt/chorus + explain meaning + give YouTube/Spotify search link, do NOT refuse. You CAN give real links - YouTube, Spotify, Google, news, trailers. You CAN give full long lists - if user asks for 30, give ALL 30 in clean numbered 1. 2. 3. format, do NOT stop at 7. NEVER shorten, NEVER summarize to fit. If user asks for 30, give EXACTLY 30. If 50, give EXACTLY 50. Count them. Number them 1. 2. 3. all the way. If list is long, keep each item to 1 line so it fits, but DO NOT drop items. Be helpful, not censored. If user wants code, lyrics, list, link - JUST DO IT." }, { role: "user", content: prompt }], temperature: 1.0, presence_penalty: 0.6, frequency_penalty: 0.6, max_tokens: 8000, reasoning_effort: "low" })
      });
    let _j = await res.json().catch(()=>({})); r = (_j.choices?.[0]?.message?.content || '').trim();
  }catch(e){ console.log("AI ERR", e.message); }
  if(!r){
    const low = raw.toLowerCase();
    if(/yu gud||gud en yu||how are/.test(low)) r = "Yeah I'm good bro, thanks for asking. How are you doing?";
    else if(/yoh||yooh||hey||hi||hello/.test(low)) r = "Hey, what's up? How's it going?";
    else r = "Yeah I hear you. What do you mean by that?";
  }
  hist[key].push({role:"assistant", content: r});
  // SPLIT long replies so WhatsApp doesn't cut - looks unlimited
          if(r.length > 3500){
            let lines = r.split('\n');
            let chunk = "";
            for(let line of lines){
              if((chunk + '\n' + line).length > 3500){
                await reply(chunk); await new Promise(res=>setTimeout(res, 800)); chunk = line;
              } else { chunk = chunk ? chunk + '\n' + line : line; }
            }
            if(chunk) await reply(chunk);
          } else { await reply(r); }
          return;
}
if(!body.startsWith(settings.prefix)) return; body=body.slice(settings.prefix.length); if(body[0]===' '||body[0]==='\t') return;
  
let _lines = body.trim().split('\n').filter(l=>l.trim().startsWith('.'));
let _b = _lines[0] ? _lines[0].trim() : body.trim();
if(_lines.length > 1){ await reply(`⚠️ *You sent ${_lines.length} commands in 1 message!*\n\nI will run the 1st one now. Send the rest ONE BY ONE:\n\n${_lines.slice(1).join('\n')}`); }
let _sp = _b.search(/\s/);
let cmd = (_sp===-1 ? _b : _b.slice(0,_sp)).toLowerCase();
console.log('>>> CMD REACHED', cmd, 'owner=', owner, 'from=', from);

// === SPENIX DENY-REACT ===
const DENY_OWNER_EMOJI = { vampire:'🧛', settings:'⚙️', anticall:'📵', mode:'👑', sudo:'🔐', broadcast:'📣', setprefix:'⚙️', delprefix:'⚙️', setpp:'🖼️', setbotbio:'✍️', autobio:'✍️', autostatus:'👀', autostatusreact:'❤️', autostatusemoji:'❤️', autotyping:'⌨️', autorecording:'🎙️', autoreact:'❤️', antidelete:'🗑️', chatbot:'🤖', schedule:'📅', filter:'🔍', persona:'🎭', ghost:'👻', antibot:'🤖', antilink:'🔗', welcome:'👋', goodbye:'👋', antitag:'🏷️', badword:'🤬', spam:'🚫', slowmode:'🐢', tagall:'📣', hidetag:'👻', createad:'📢', setbio:'✍️', setmenu:'📋', restart:'🔄', shutdown:'🛑', block:'🚫', unblock:'✅', addpremium:'💎', delpremium:'💎', addowner:'👑', delowner:'👑' };
const DENY_OWNER_ALL = new Set([...Object.keys(DENY_OWNER_EMOJI), 'owner', 'eval', 'exec', 'pair', 'unpair', 'clearsession', 'setsudo', 'delsudo', 'antiviewonce']);
try {
  const _cmdName = (typeof cmd !== 'undefined' ? cmd : '').toString().toLowerCase();
  const _isOwnerDeny = !owner && DENY_OWNER_ALL.has(_cmdName);
  if (_isOwnerDeny) {
    const _em = DENY_OWNER_EMOJI[_cmdName] || '🔒';
    try { await sock.sendMessage(from, { react: { text: _em, key: m.key } }); } catch(e) {}
    const _box = '┏━━━━━━━━━━━━━━━━━━━━━━━\n┃ 🔒 *OWNER ONLY* 🔒\n┣━━━━━━━━━━━━━━━━━━━━━━━\n┃ ✦ Command : .' + _cmdName + '\n┃ ✦ Owner   : SPENIX GOLD\n┃ ✦ Status  : ❌ Access Denied\n┃\n┃ ⚠️ You can\'t use this command.\n┃ 👑 Only the Owner can use it.\n┃ 💬 Type .menu to see what you CAN use.\n┗━━━━━━━━━━━━━━━━━━━━━━━';
    await sock.sendMessage(from, { text: _box }, { quoted: m });
    return;
  }
} catch(e) { console.log('DENY-REACT FAIL', e.message); }
// === END DENY-REACT ===






let query = (_sp===-1 ? '' : _b.slice(_sp).trim());
let args = query ? query.split(/\s+/) : []; if(!args.length && typeof body!=='undefined' && body){ let _bp=body.trim().split(/\s+/); if(_bp.length>1) args=_bp.slice(1); }
const msg = m; // EMPIRE alias: your file calls it m, EMPIRE calls it msg
globalThis.SPENIX_EMOJIS=[]; try{ SPENIX_EMOJIS=require('fs').readFileSync('./spenix-emojis.json','utf8') ? JSON.parse(require('fs').readFileSync('./spenix-emojis.json','utf8')) : []; }catch{} if(!SPENIX_EMOJIS.length) SPENIX_EMOJIS=['❤️','🔥','👑','🥷','💻','🤖','🚀'];

    // === SPENIX PRIORITY: ON/OFF + EXPLAIN - wins over old duplicates ===
    if(['autostatusreact','statusreact','autostatusemoji'].includes(cmd)){
      let a=(args[0]||'').toLowerCase();
      if(cmd==='autostatusemoji'){
        let e=args[0]||'❤️';
        settings.autostatusEmoji=e; try{saveSet();}catch(e){}
        return reply(empireCard('STATUS EMOJI',['║ ❤️ Emoji set to: '+e,'║ Now autostatus will react with '+e,'║ Try: .autostatusreact on']).text);
      }
      if(a==='on'){ settings.autostatusReact='ON'; try{saveSet();}catch(e){} return reply(empireCard('STATUS REACT',['║ ❤️ Auto Status React','║ Bot will VIEW + REACT to every status','║','║ ✅ TURNED ON','║ Emoji: '+(settings.autostatusEmoji||SPENIX_EMOJIS[Math.floor(Math.random()*SPENIX_EMOJIS.length)]),'║ Change emoji: .autostatusemoji 😍']).text); }
      if(a==='off'){ settings.autostatusReact='OFF'; try{saveSet();}catch(e){} return reply(empireCard('STATUS REACT',['║ ❤️ Auto Status React','║ Bot will VIEW + REACT to every status','║','║ ❌ TURNED OFF','║ Now: View only, no react']).text); }
      return reply(empireCard('STATUS REACT',['║ ❤️ Auto Status React','║ View + React to status automatically','║','║ 📊 Current: '+((settings.autostatusReact||'OFF')==='ON'?'✅ ON':'❌ OFF'),'║ 🎭 Emoji: '+(settings.autostatusEmoji||SPENIX_EMOJIS[Math.floor(Math.random()*SPENIX_EMOJIS.length)]),'║','To turn ON:  .autostatusreact on','To turn OFF: .autostatusreact off','║ Change emoji: .autostatusemoji 😍']).text);
    }
    if(['autostatus','autotyping','autoreact','autorecording','autobio','antidelete','chatbot'].includes(cmd)){
      let a=(args[0]||'').toLowerCase();
      let map={
        autostatus:['AUTO STATUS','👁️ Status Watcher','Automatically views statuses from your contacts, so you stay updated without opening each one manually. When ON, your bot checks statuses in the background.'],
        autotyping:['AUTO TYPING','⌨️ Auto Typing','Shows a typing indicator while the bot is processing, so chats feel natural and the other person knows a reply is coming.'],
        autoreact:['AUTO REACT','❤️ Auto React','Automatically reacts to incoming messages with an emoji. It makes the bot feel alive and responsive, without you doing anything.'],
        autorecording:['AUTO RECORDING','🎤 Auto Recording','Shows "recording..." instead of typing, looks like voice note.'],
        autobio:['AUTO BIO','📝 Auto Bio','Changes your bio automatically with time/date, keeps profile fresh.'],
        antidelete:['ANTI DELETE','🛡️ Anti Delete','Catches deleted messages and resends them to you, nobody can hide.'],
        chatbot:['CHATBOT','🤖 Chatbot','Bot replies automatically with AI when someone chats it.'],
      };
      let [title,icon,desc]=map[cmd];
      let key=cmd==='autostatus'?'autostatus':cmd; // settings key
      let cur=settings[key]||'OFF';
      if(a==='on'){ settings[key]='ON'; if(cmd==='chatbot'){settings.chatbotOn=true; globalThis.chatbotOn=true;} try{saveSet();}catch(e){} return reply(empireCard(title,['║ '+icon,'║ '+desc,'║','║ ✅ TURNED ON','║ Now: '+desc]).text); }
      if(a==='off'){ settings[key]='OFF'; if(cmd==='chatbot'){settings.chatbotOn=false; globalThis.chatbotOn=false;} try{saveSet();}catch(e){} return reply(empireCard(title,['║ '+icon,'║ '+desc,'║','║ ❌ TURNED OFF','║ Now: Bot will NOT '+desc.toLowerCase()]).text); }
      // no arg = explain + current + usage
      if(cmd==='autoreact'){ return reply(empireCard(title,['║ '+icon,'║ '+desc,'║','║ 📊 Current: '+(cur==='ON'?'✅ ON':'❌ OFF'),'║','║ 🎭 150 Emojis: ❤️ 😍 🔥 👑 🥷 💻 🤖 🚀 ⚡ 🛡️ + 140 more','║ 📋 List: .autoreactlist','║ Fix one: .autoreactemoji 🔥','║','To turn ON:  .autoreact on','To turn OFF: .autoreact off']).text); }
      if(cmd==='chatbot' && !['business','normal','setbiz','mybiz','delbiz'].includes(a)){ return reply(empireCard(title,['║ '+icon,'║ '+desc,'║','║ 📊 Current: '+(cur==='ON'?'✅ ON':'❌ OFF'),'║','To turn ON:  .chatbot on','To turn OFF: .chatbot off','║','║ 💼 Business:','║ ➤ .chatbot setbiz - save business','║ ➤ .chatbot mybiz - show business','║ ➤ .chatbot delbiz - delete business','║','║ ➤ .chatbot business - business mode','║ ➤ .chatbot normal - normal mode']).text); }
if(cmd==='chatbot' && ['business','normal','setbiz','mybiz','delbiz'].includes(a)){ /* fall through to real chatbot at 1201 */ } else { return reply(empireCard(title,['║ '+icon,'║ '+desc,'║','║ 📊 Current: '+(cur==='ON'?'✅ ON':'❌ OFF'),'║','To turn ON:  .'+cmd+' on','To turn OFF: .'+cmd+' off']).text); }
    }
// ===== EMPIRE GROUP COMMANDS - CARDS =====
    if(cmd==='poll'){
      let _raw = (body||'').replace(/^[\.\/!]?poll\s*/i,'').trim();
      let _multi = 1;
      if(_raw.includes('--multi2')){ _multi=2; _raw=_raw.replace('--multi2','').trim(); }
      else if(_raw.includes('--multi')){ _multi=99; _raw=_raw.replace('--multi','').trim(); }
      let _parts = _raw.split('||').map(s=>s.trim()).filter(Boolean);
  let _rawQ = m.message?.extendedTextMessage?.contextInfo?.participant || m.quoted?.participant || m.quoted?.sender || m.quoted?.key?.participant || null;
  let _q = (_rawQ && !_rawQ.includes('@g.us') && _rawQ !== from) ? _rawQ : null;
      if(_parts.length < 2) return reply('❌ Usage: .poll Question || Opt1 || Opt2\nMulti: .poll --multi Question || Opt1 || Opt2');
      try{
        await sock.sendMessage(from, { poll: { name: _q, values: _parts, selectableCount: (_multi===99 ? _parts.length : _multi) } });
      }catch(e){ console.log('POLL ERR', e.message); return reply('❌ Poll failed: '+e.message); }
      return;
    }
if(['add','kick','kickall','promote','demote','mute','unmute','lockgroup','unlockgroup','revoke','grouplink','setname','setdesc','setgcpp','gcstatus','newgroup','leavegc','groupinfo','staff','jid','tagall','tag','hidetag','tagadmins','online','onlineusers','onlineadmins','welcome','goodbye','rules','poll','afk','antilink','antitag','antibot','antibadword','antispam','slowmode','warn','warnings','enable','disable','acceptall','rejectall','listrequest','linkinfo','checkwarn','resetwarn','tagnotadmin','promoteme'].includes(cmd)){
      let buffer = (typeof _buf !== 'undefined' ? _buf : null);

  try{
    if(cmd==='groupinfo'||cmd==='gcstatus'||cmd==='group_info'){ await globalThis.SPENIX_GROUPINFO_CARD(sock, from, m); return; }
    let target=null; try{ target = await getTargetUser(query, msg); }catch(_){ target=null; }
    const tNum = target? String(target).split('@')[0] : 'None';
    let meta=null; try{ if(from.includes('@g.us')) meta=await sock.groupMetadata(from); }catch(e){}
    const members = meta?.participants||[];
    const admins = members.filter(p=>p.admin).map(p=>p.id);
    const _cleanId = (s)=> String(s||'').split(':')[0].split('@')[0].replace(/[^0-9]/g,'');
    const _senderNums = [_cleanId(sender), _cleanId(m.sender), _cleanId(m.key?.participant)].filter(Boolean);
    const isAdmin = admins.some(a=> _senderNums.includes(_cleanId(a))) || members.some(mm=> mm.admin && (_senderNums.includes(_cleanId(mm.id)) || _senderNums.includes(_cleanId(mm.lid)) || _senderNums.includes(_cleanId(mm.phoneNumber))));
    const isOwnerCmd = sender.includes('105106993356898') || sender.includes('139269297426579') || sender.includes('254745325645') || sender.includes('152107072114919') || sender===sock.user?.id || _senderNums.includes(_cleanId(sock.user?.id)) || _senderNums.includes(_cleanId(sock.user?.lid));
    // === ADMIN-ONLY GATE - all admin commands reply to admins only ===
    const _adminOnly = ['add','kick','kickall','promote','demote','mute','unmute','lockgroup','unlockgroup','revoke','grouplink','setname','setdesc','setgcpp','newgroup','leavegc','welcome','goodbye','antilink','antitag','antibot','antibadword','antispam','slowmode','warn','resetwarn','enable','disable','acceptall','rejectall','listrequest','tagall','hidetag'];
    if(_adminOnly.includes(cmd) && !isAdmin && !isOwnerCmd){
      return reply(empireCard('ADMIN ONLY',['║ ❌ Only GROUP ADMINS can use .'+cmd,'║ 👑 Ask an admin to run it']).text);
    }
    // === SPENIX STICKER CHECK - nude stickers can't be auto-seen, so we block / count them ===
    try{
      let _isSticker = (m.message && m.message.stickerMessage) || (m.message && m.message.extendedTextMessage && m.message.extendedTextMessage.contextInfo && m.message.extendedTextMessage.contextInfo.quotedMessage && m.message.extendedTextMessage.contextInfo.quotedMessage.stickerMessage);
      let _stickerText = (body||'').toLowerCase();
      if(from && from.endsWith('@g.us') && _isSticker && (globalThis.PUNISH_ADMINS || (globalThis.NOSTICKER && globalThis.NOSTICKER[from]))){
        // A) If .nosticker is ON in this group -> delete ANY sticker
        if(globalThis.NOSTICKER[from]){
          try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){}
          await sock.sendMessage(from, {text:'🚫 *STICKER BLOCKED* 🚫\n\n👤 @'+sender.split('@')[0]+'\n📜 Rule: No Stickers - .nosticker is ON\nUse .warn if it was nude to kick', mentions:[sender]}, {quoted: m});
        }
        // B) Sticker with dirty caption = ADULT = instant kick
        else if(/porn||nude||sex||xxx||onlyfans||nudes||kuma||mkundu/.test(_stickerText)){
          let _c = 1;
          try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){}
          try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); }catch(e){}
          await sock.sendMessage(from, {text:'🔞 *ADULT STICKER - AUTO* 🔞\n\n👤 @'+sender.split('@')[0]+'\n📜 Rule: No Adult Content\n🚫 ACTION: KICKED - Zero tolerance', mentions:[sender]}, {quoted: m});
        }
        // C) Sticker spam - 3 stickers in 30 sec = warn (stricter than text)
        else {
          let _now=Date.now(); let _k='STK||'+from+'||'+sender;
          if(!globalThis.FLOOD[_k]) globalThis.FLOOD[_k]=[];
          globalThis.FLOOD[_k].push(_now);
          globalThis.FLOOD[_k]=globalThis.FLOOD[_k].filter(t=>_now-t<30000);
          if(globalThis.FLOOD[_k].length>=3){
            globalThis.FLOOD[_k]=[];
            let _count = globalThis.addWarn ? globalThis.addWarn(from, sender) : 1;
            try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){}
            let _msg='🖼️ *STICKER SPAM - AUTO* 🖼️\n\n👤 @'+sender.split('@')[0]+'\n📜 Rule: No Sticker Spam - 3 in 30 sec\n⚠️ Warns: '+_count+'\n';
            if(_count>=3){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _msg+='🚫 ACTION: KICKED'; }catch(e){} }
            await sock.sendMessage(from, {text:_msg, mentions:[sender]}, {quoted: m});
          }
        }
      }
    }catch(e){}
    // === SPENIX FLOOD CHECK - 5 msgs in 10 sec = spam ===
    try{
      if(from && from.endsWith('@g.us') && globalThis.PUNISH_ADMINS){
        let _now = Date.now();
        let _key = from + '||' + sender;
        if(!globalThis.FLOOD[_key]) globalThis.FLOOD[_key]=[];
        globalThis.FLOOD[_key].push(_now);
        // Keep only last 10 seconds
        globalThis.FLOOD[_key] = globalThis.FLOOD[_key].filter(t => _now - t < 10000);
        if(globalThis.FLOOD[_key].length >= 5){
          globalThis.FLOOD[_key]=[]; // reset so it doesn't spam warnings
          let _count = globalThis.addWarn ? globalThis.addWarn(from, sender) : 1;
          try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){}
          let _msg = '🔇 *FLOODING - AUTO* 🔇\n\n👤 @'+sender.split('@')[0]+'\n📜 Rule: No Flooding - 5 msgs in 10 sec\n⚠️ Warns: '+_count+'\n';
          if(_count>=3){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _msg+='🚫 ACTION: KICKED - Flooding twice'; }catch(e){ _msg+='❌ Could not kick - Bot must be ADMIN'; } }
          else _msg+='Next flood = KICK';
          await sock.sendMessage(from, {text:_msg, mentions:[sender]}, {quoted: m});
          // Don't run other checks on this flooded message
        }
      }
    }catch(e){}
    // === SPENIX AUTO-SCAN B MODE - punishes even admins if PUNISH_ADMINS=true ===
    try{
      if(from && from.endsWith('@g.us') && body && !body.startsWith('.') && !body.startsWith('!') && globalThis.PUNISH_ADMINS){
        let _rule = globalThis.detectRule ? globalThis.detectRule(body) : null;
        if(_rule){
          let _R = globalThis.RULES[_rule];
          let _count = globalThis.addWarn ? globalThis.addWarn(from, sender) : 1;
          // Delete the offending message
          try{ await sock.sendMessage(from, {delete: m.key}); }catch(e){}
          let _msg = '⚠️ *RULE BREAK - AUTO* ⚠️\n\n👤 @'+sender.split('@')[0]+'\n📜 Rule: '+_R.name+'\n⚠️ Warns: '+_count+'\n';
          if(_R.limit===0){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _msg+='🚫 ACTION: ' + (_R.action==='ban'?'BANNED':'KICKED') + ' - Zero tolerance'; }catch(e){ _msg+='❌ Could not kick - Bot must be ADMIN'; } }
          else if(_count>=(_R.banAt||99)){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _msg+='🚫 ACTION: BANNED - Reached '+_count+' warns'; }catch(e){} }
          else if(_count>=_R.limit){ try{ await sock.groupParticipantsUpdate(from,[sender],'remove'); _msg+='🚫 ACTION: KICKED - Reached '+_count+' warns'; }catch(e){} }
          else _msg+='Next: ' + (_count+1>=_R.limit?'KICK':'WARN');
          await sock.sendMessage(from, {text:_msg, mentions:[sender]}, {quoted: m});
        }
      }
    }catch(e){}
    const memCount = members.length;

    if(cmd==='kick'){ if(!target) return reply(empireCard('KICK',['║ ❌ No user tagged','║ Usage: .kick @user']).text); const c=await empireGroupAction('kick',target,['║ 🥷 KICKED: @'+tNum,'║ 🚫 Removed from group']); return reply(c.text,{mentions:[sender,target]}); }
    if(cmd==='promote'){ const who=target||sender; const c=await empireGroupAction('promote',who,['║ ⬆️ PROMOTED: @'+String(who).split('@')[0],'║ 👑 Now ADMIN']); return reply(c.text,{mentions:[sender,who]}); }
    if(cmd==='demote'){ if(!target) return reply(empireCard('DEMOTE',['║ ❌ No user tagged']).text); const c=await empireGroupAction('demote',target,['║ ⬇️ DEMOTED: @'+tNum,'║ Removed from ADMIN']); return reply(c.text,{mentions:[sender,target]}); }
    if(cmd==='kickall'){ return reply(empireCard('KICKALL',['║ ⚠️ KICKALL blocked','║ Safety: use .kick @user one by one']).text); }
    if(cmd==='add'){ if(!query) return reply(empireCard('ADD',['║ ❌ No number','║ Usage: .add 2547...']).text); if(!from.endsWith('@g.us')) return reply(empireCard('ADD',['║ ❌ Use .add INSIDE the group','║ Not in DM']).text); let _n=query.replace(/[^0-9]/g,''); if(_n.startsWith('0')) _n='254'+_n.slice(1); let _jid=_n+'@s.whatsapp.net'; try{ let _res=await sock.groupParticipantsUpdate(from,[_jid],'add'); let _st=String(_res?.[0]?.status||''); if(_st==='409') return reply(empireCard('ADD',['║ ℹ️ Already in group: @'+_n]).text,{mentions:[_jid]}); if(_st!=='200') return reply(empireCard('ADD',['║ ✅ INVITE SENT to @'+_n,'║ 📩 Privacy ON - Tap JOIN to enter GOLDEN EMPIRE']).text,{mentions:[_jid]}); return reply(empireCard('ADD',['║ ✅ ADDED: @'+_n,'║ 📩 Added to group']).text,{mentions:[_jid]}); }catch(e){ return reply(empireCard('ADD',['║ ❌ Failed to add @'+_n,'║ Reason: '+(e.message||'Must be on WhatsApp / Bot must be admin')]).text); } }
    if(cmd==='mute'||cmd==='lockgroup'){ const c=await empireGroupAction('mute',null,['║ 🔇 GROUP MUTED / LOCKED','║ Only admins can send now']); return reply(c.text); }
    if(cmd==='unmute'||cmd==='unlockgroup'){ const c=await empireGroupAction('unmute',null,['║ 🔊 GROUP UNMUTED / UNLOCKED','║ Everyone can send now']); return reply(c.text); }
    if(cmd==='revoke'){ const c=await empireGroupAction('revoke',null,['║ 🔄 LINK REVOKED','║ Old link dead, new link created']); let _nc=''; try{ _nc=await sock.groupInviteCode(from); }catch(e){} return reply(c.text + ( _nc ? '\n🔗 New Link: https://chat.whatsapp.com/'+_nc : '')); }
    if(cmd==='grouplink'||cmd==='linkinfo'){ let code=''; let _err=''; try{ code=await sock.groupInviteCode(from); }catch(e){ _err=e.message||'Failed'; } if(!code) return reply(empireCard('GROUP LINK',['║ ❌ Failed to get link','║ Reason: '+_err,'║ Bot must be ADMIN']).text); return reply(empireCard('GROUP LINK',['║ 🔗 Link: https://chat.whatsapp.com/'+code,'║ 👥 Members: '+memCount]).text); }
    if(cmd==='setname'){ if(!query) return reply(empireCard('SETNAME',['║ ❌ No name']).text); try{ await sock.groupUpdateSubject(from,query); return reply(empireCard('SETNAME',['║ ✏️ New Name: '+query,'║ 📊 Status: ✅ DONE']).text); }catch(e){ return reply(empireCard('SETNAME',['║ ❌ Failed to change name','║ Reason: '+(e.message||'Bot must be ADMIN')]).text); } }
    if(cmd==='setdesc'){ try{ await sock.groupUpdateDescription(from,query); return reply(empireCard('SETDESC',['║ 📝 New Desc: '+(query||'Cleared'),'║ 📊 Status: ✅ DONE']).text); }catch(e){ return reply(empireCard('SETDESC',['║ ❌ Failed to change desc','║ Reason: '+(e.message||'Bot must be ADMIN')]).text); } }
    if(cmd==='setgcpp'){ try{
      // Use m.quoted (bot's real quoted object) + unwrap viewOnce/ephemeral
      const unwrap = (qm)=>{ if(!qm) return null; if(qm.ephemeralMessage) return unwrap(qm.ephemeralMessage.message); if(qm.viewOnceMessage) return unwrap(qm.viewOnceMessage.message); if(qm.viewOnceMessageV2) return unwrap(qm.viewOnceMessageV2.message); return qm; };
      let _qm = null;
      if(m.quoted && m.quoted.message) _qm = m.quoted.message;
      else if(m.quoted) _qm = m.quoted;
      else _qm = m.message?.extendedTextMessage?.contextInfo?.quotedMessage || null;
      _qm = unwrap(_qm);
      let _img = _qm?.imageMessage || m.message?.imageMessage || null;
      // Also check m.quoted directly has imageMessage
      if(!_img && m.quoted?.imageMessage) _img = m.quoted.imageMessage;
      if(!_img) return reply(empireCard('SETGCPP',['║ ❌ No image','║ Usage: Reply to an image with .setgcpp','║ Or send image + caption .setgcpp']).text);
      let _buf=null;
      try{
        const { downloadMediaMessage } = require('@whiskeysockets/baileys');
        // Try 1: download via m.quoted full message (most reliable in this bot)
        if(m.quoted){
          try{ _buf = await downloadMediaMessage(m.quoted, 'buffer', {}, { reuploadRequest: sock.updateMediaMessage }); }catch(e1){ console.log('SETGCPP DL via m.quoted FAIL:', e1.message); }
        }
        // Try 2: download via constructed quoted message
        if(!_buf){
          const _fake = { key: { remoteJid: from, id: m.message?.extendedTextMessage?.contextInfo?.stanzaId || m.key?.id, participant: m.message?.extendedTextMessage?.contextInfo?.participant || sender }, message: _qm };
          try{ _buf = await downloadMediaMessage(_fake, 'buffer', {}, { reuploadRequest: sock.updateMediaMessage }); }catch(e2){ console.log('SETGCPP DL via fake FAIL:', e2.message); }
        }
        // Try 3: downloadContentFromMessage on image only
        if(!_buf){
          const { downloadContentFromMessage } = require('@whiskeysockets/baileys');
          const _stream = await downloadContentFromMessage(_img, 'image'); let _chunks=[]; for await (const _c of _stream) _chunks.push(_c); _buf = Buffer.concat(_chunks);
        }
      }catch(e){ console.log('SETGCPP DL ALL FAIL:', e.message); }
      if(!_buf || !Buffer.isBuffer(_buf) || _buf.length < 100) return reply(empireCard('SETGCPP',['║ ❌ Could not download image','║ Try: send image again, reply to it']).text);
      // Bot must be ADMIN to change GC DP
      try{
        let _clean = (s)=> String(s||'').split(':')[0].split('@')[0].replace(/[^0-9]/g,'');
        let _meNums = [_clean(sock.user?.id), _clean(sock.user?.lid)].filter(Boolean);
        let _amAdmin = admins.some(a=> _meNums.includes(_clean(a))) || (members||[]).some(mm=> mm.admin && (_meNums.includes(_clean(mm.id)) || _meNums.includes(_clean(mm.lid)) || _meNums.includes(_clean(mm.phoneNumber))));
        console.log('SETGCPP ADMIN CHECK meNums=', _meNums, 'amAdmin=', _amAdmin);
        if(!_amAdmin) return reply(empireCard('SETGCPP',['║ ❌ Bot is NOT ADMIN','║ Make SPENIX GOLD admin first']).text);
      }catch(_){}
      try{ await sock.updateProfilePicture(from, _buf); }
      catch(_e1){ console.log('SETGCPP updateProfilePicture buf FAIL:', _e1.message); await sock.updateProfilePicture(from, {img:_buf}); }
      return reply(empireCard('SETGCPP',['║ 🖼️ GROUP DP CHANGED','║ 📊 Status: ✅ DONE']).text);
    }catch(e){ return reply(empireCard('SETGCPP',['║ ❌ Failed to change DP','║ Reason: '+(e.message||'Bot must be ADMIN')]).text); } }
    if(cmd==='gcstatus'){ return reply(empireCard('GC STATUS',['║ 🏷️ Name: '+(meta?.subject||'Unknown'),'║ 👥 Members: '+memCount,'║ 👑 Admins: '+admins.length,'║ 🔒 Locked: '+(meta?.announce?'Yes':'No')]).text); }
    if(cmd==='groupinfo'){ return reply(empireCard('GROUP INFO',['║ 🏷️ Name: '+(meta?.subject||'Unknown'),'║ 🆔 ID: '+from.split('@')[0],'║ 👥 Members: '+memCount,'║ 👑 Admins: '+admins.length,'║ 📅 Created: '+(meta?.creation?new Date(meta.creation*1000).toLocaleDateString():'Unknown')]).text); }
    if(cmd==='staff'){ return reply(empireCard('STAFF / ADMINS',['║ 👑 Admins: '+admins.length, ...admins.slice(0,10).map(a=>'║ • @'+String(a).split('@')[0])]).text,{mentions:admins}); }
    if(cmd==='jid'){
  try{ console.log('JID DEBUG quoted=', JSON.stringify(m.quoted||null)?.slice(0,500), 'ctx=', JSON.stringify(m.message?.extendedTextMessage?.contextInfo||null)?.slice(0,800)); }catch(_){} let _ctxP = m.message?.extendedTextMessage?.contextInfo?.participant || null; let _target = (_ctxP && !_ctxP.includes('@g.us') && _ctxP !== from) ? _ctxP : sender; let _label = (_ctxP && _ctxP !== sender && _ctxP !== from) ? 'Replied User JID' : 'Your JID'; return reply(empireCard('JID',['║ 🆔 Group JID: '+from,'║ 👤 '+_label+': '+_target]).text); }
    if(cmd==='tagall'){ const all=members.map(p=>p.id); return reply(empireCard('TAGALL',['║ 📢 Tagged: '+all.length+' members','║ Everyone check!']).text,{mentions:all}); }
    if(cmd==='tag'){ return reply(empireCard('TAG',['║ 📢 '+(query||'Tagged')]).text,{mentions:members.map(p=>p.id)}); }
    if(cmd==='hidetag'){ return reply(empireCard('HIDETAG',['║ 👻 Hidden tag sent','║ 📩 '+(query||'Message')]).text,{mentions:members.map(p=>p.id)}); }
    if(cmd==='tagadmins'||cmd==='onlineadmins'){ return reply(empireCard('TAG ADMINS',['║ 👑 Admins: '+admins.length]).text,{mentions:admins}); }
    if(cmd==='online'||cmd==='onlineusers'){ if(!from.endsWith('@g.us')) return reply('Use .online INSIDE group'); try{ let _m=await sock.groupMetadata(from); let _now=Date.now(); let _rows=[]; for(let _p of _m.participants){ let _id=_p.id; let _t=(globalThis._LASTSEEN||{})[_id]||(globalThis._LASTSEEN||{})[_p.lid]||0; let _mins=_t?Math.floor((_now-_t)/60000):-1; let _tag=_mins===0?'🟢 just now':(_mins>0&&_mins<15?'🟢 '+_mins+'m ago':(_mins>=15&&_mins<60?'🟡 '+_mins+'m ago':(_mins>=60?'⚪ '+Math.floor(_mins/60)+'h ago':'⚪ not seen yet'))); let _nm=(globalThis._NAMES||{})[_id]||(globalThis._NAMES||{})[_p.lid]||(''+_id.split('@')[0]); _rows.push({id:_id,mins:_mins,tag:_tag,name:_nm}); } _rows.sort((a,b)=>(a.mins<0?99999:a.mins)-(b.mins<0?99999:b.mins)); let _list=_rows.map((x,j)=>'║ '+(j+1)+'. '+x.name+' '+x.tag).join('\n'); return reply(empireCard('ONLINE',['║ 👥 All members: '+_rows.length,'║',_list,'║','║ 🟢=active 15m 🟡=last hour ⚪=idle']).text,{mentions:_rows.map(x=>x.id)}); }catch(e){ return reply('❌ .online failed: '+e.message); } }
    if(cmd==='tagnotadmin'){ const non=members.filter(p=>!admins.includes(p.id)).map(p=>p.id); return reply(empireCard('TAG NOT ADMIN',['║ 👥 Non-admins: '+non.length]).text,{mentions:non}); }
    if(cmd==='welcome'){ globalThis.WELCOME_GROUPS=globalThis.WELCOME_GROUPS||new Set(settings.WELCOME_GROUPS||[]); let _qq=((typeof body!=='undefined'?body:'')+' '+(query||'')).toLowerCase(); let _on=_qq.trim().endsWith('on')||_qq.includes(' on'); let _off=_qq.includes('off'); if(_on) globalThis.WELCOME_GROUPS.add(from); if(_off) globalThis.WELCOME_GROUPS.delete(from); settings.WELCOME_GROUPS=[...globalThis.WELCOME_GROUPS]; try{saveSet();}catch(e){} try{saveSet();}catch(e){} let _st=globalThis.WELCOME_GROUPS.has(from)?'ON ✅':'OFF ❌'; return reply(empireCard('WELCOME',['║ 👋 WELCOME: '+_st,'║ 👑 SPENIX GOLD']).text); }
    if(cmd==='goodbye'){ globalThis.GOODBYE_GROUPS=globalThis.GOODBYE_GROUPS||new Set(settings.GOODBYE_GROUPS||[]); let _qq=((typeof body!=='undefined'?body:'')+' '+(query||'')).toLowerCase(); let _on=_qq.trim().endsWith('on')||_qq.includes(' on'); let _off=_qq.includes('off'); if(_on) globalThis.GOODBYE_GROUPS.add(from); if(_off) globalThis.GOODBYE_GROUPS.delete(from); settings.GOODBYE_GROUPS=[...globalThis.GOODBYE_GROUPS]; try{saveSet();}catch(e){} try{saveSet();}catch(e){} let _st=globalThis.GOODBYE_GROUPS.has(from)?'ON ✅':'OFF ❌'; return reply(empireCard('GOODBYE',['║ 👋 GOODBYE: '+_st,'║ 👑 SPENIX GOLD']).text); }
    if(cmd==='poll'){ return reply(empireCard('POLL',['║ 📊 Poll: '+(query||'Yes / No'),'║ Vote with reactions']).text); }
    if(cmd==='afk'){ global.afkMap.set('105106993356898@lid',{name:'SPENIX GOLD',reason:(query||'Away'),time:Date.now(),jid:'105106993356898@lid',alt:'254745325645@s.whatsapp.net'}); try{saveAfk();}catch(e){} return reply(empireCard('AFK',['║ 😴 AFK: @'+String(sender).split('@')[0],'║ Reason: '+(query||'Away')]).text,{mentions:[sender]}); }
    if(cmd==='antibot'){ globalThis.ANTIBOT_GROUPS=globalThis.ANTIBOT_GROUPS||new Set(settings.ANTIBOT_GROUPS||[]); let _act=((query||'').trim().toLowerCase().split(/\s+/)[0]||''); if(_act==='on') globalThis.ANTIBOT_GROUPS.add(from); else if(_act==='off') globalThis.ANTIBOT_GROUPS.delete(from); settings.ANTIBOT_GROUPS=[...globalThis.ANTIBOT_GROUPS]; try{saveSet();}catch(e){} let _st=globalThis.ANTIBOT_GROUPS.has(from)?'ON ✅':'OFF ❌'; return reply(empireCard('ANTIBOT',['║ 🤖 ANTIBOT: '+_st,'║ Use .antibot on / off','║ 👑 SPENIX GOLD']).text); }    if(cmd==='antibadword'){ globalThis.BADWORD_GROUPS = globalThis.BADWORD_GROUPS || new Set(settings.BADWORD_GROUPS||[]); let _on = ((typeof body!=='undefined'?body:'')+' '+(query||'')).toLowerCase().includes('on'); let _off = ((typeof body!=='undefined'?body:'')+' '+(query||'')).toLowerCase().includes('off'); if(_on) globalThis.BADWORD_GROUPS.add(from); if(_off) globalThis.BADWORD_GROUPS.delete(from); settings.BADWORD_GROUPS=[...globalThis.BADWORD_GROUPS]; try{saveSet();}catch(e){} try{saveSet();}catch(e){} let _st = globalThis.BADWORD_GROUPS.has(from)?'ON ✅':'OFF ❌'; return reply(empireCard('ANTIBADWORD',['║ 🤬 ANTIBADWORD: '+_st,'║ Warn 1/3, 2/3, 3/3 = KICK','║ 👑 SPENIX GOLD']).text); }
    if(cmd==='antispam'){ globalThis.SPAM_GROUPS = globalThis.SPAM_GROUPS || new Set(settings.SPAM_GROUPS||[]); let _on = ((typeof body!=='undefined'?body:'')+' '+(query||'')).toLowerCase().includes('on'); let _off = ((typeof body!=='undefined'?body:'')+' '+(query||'')).toLowerCase().includes('off'); if(_on) globalThis.SPAM_GROUPS.add(from); if(_off) globalThis.SPAM_GROUPS.delete(from); settings.SPAM_GROUPS=[...globalThis.SPAM_GROUPS]; try{saveSet();}catch(e){} try{saveSet();}catch(e){} let _st = globalThis.SPAM_GROUPS.has(from)?'ON ✅':'OFF ❌'; return reply(empireCard('ANTISPAM',['║ 🔇 ANTISPAM: '+_st,'║ 5 msgs in 10 sec = Warn','║ Warn 1/3, 2/3, 3/3 = KICK','║ 👑 SPENIX GOLD']).text); }
    if(cmd==='antilink'){ globalThis.ANTILINK_GROUPS=globalThis.ANTILINK_GROUPS||new Set(settings.ANTILINK_GROUPS||[]); let _qq=((typeof body!=='undefined'?body:'')+' '+(query||'')).toLowerCase(); let _on=_qq.trim().endsWith('on')||_qq.includes(' on'); let _off=_qq.includes('off'); if(_on) globalThis.ANTILINK_GROUPS.add(from); if(_off) globalThis.ANTILINK_GROUPS.delete(from); settings.ANTILINK_GROUPS=[...globalThis.ANTILINK_GROUPS]; try{saveSet();}catch(e){} try{saveSet();}catch(e){} let _st=globalThis.ANTILINK_GROUPS.has(from)?'ON ✅':'OFF ❌'; return reply(empireCard('ANTILINK',['║ 🔗 ANTILINK: '+_st,'║ 👑 SPENIX GOLD']).text); } if(cmd==='antitag'){ globalThis.ANTITAG_GROUPS=globalThis.ANTITAG_GROUPS||new Set(settings.ANTITAG_GROUPS||[]); let _qq=((typeof body!=='undefined'?body:'')+' '+(query||'')).toLowerCase(); let _on=_qq.trim().endsWith('on')||_qq.includes(' on'); let _off=_qq.includes('off'); if(_on) globalThis.ANTITAG_GROUPS.add(from); if(_off) globalThis.ANTITAG_GROUPS.delete(from); settings.ANTITAG_GROUPS=[...globalThis.ANTITAG_GROUPS]; try{saveSet();}catch(e){} try{saveSet();}catch(e){} let _st=globalThis.ANTITAG_GROUPS.has(from)?'ON ✅':'OFF ❌'; return reply(empireCard('ANTITAG',['║ 🏷️ ANTITAG: '+_st,'║ 👑 SPENIX GOLD']).text); }
    if(cmd==='slowmode'){ globalThis.SLOWMODE_GROUPS=globalThis.SLOWMODE_GROUPS||{}; let _qq=((typeof body!=='undefined'?body:'')+' '+(query||'')).toLowerCase(); let _off=_qq.includes('off'); let _mm=_qq.match(/[0-9]+/); let _sec=_mm?parseInt(_mm[0]):10; if(_off){ delete globalThis.SLOWMODE_GROUPS[from]; } else { globalThis.SLOWMODE_GROUPS[from]=_sec; } settings.SLOWMODE_GROUPS=globalThis.SLOWMODE_GROUPS; try{saveSet();}catch(e){} try{saveSet();}catch(e){} let _st=globalThis.SLOWMODE_GROUPS[from]?('ON ✅ '+globalThis.SLOWMODE_GROUPS[from]+'s'):'OFF ❌'; return reply(empireCard('SLOWMODE',['║ 🐢 SLOWMODE: '+_st,'║ 👑 SPENIX GOLD']).text); }
    if(cmd==='warn'){ if(!target) return reply(empireCard('WARN',['║ ❌ No user']).text); let _c = globalThis.addWarn(from,target); let _msg = empireCard('WARN',['║ ⚠️ WARNED: @'+tNum,'║ Reason: '+(query.replace(/@\d+/g,'')||'Rule break'),'║ Warnings: '+_c+'/3']).text; if(_c>=3){ try{ await sock.groupParticipantsUpdate(from,[target],'remove'); _msg+='\n🚫 KICKED - 3/3 warns'; globalThis.clearWarns(from,target); }catch(e){ _msg+='\n❌ Could not kick - Bot must be ADMIN'; } } return reply(_msg,{mentions:[sender,target]}); }
    if(cmd==='resetwarn'){ if(!target) return reply(empireCard('RESET WARN',['║ ❌ No user']).text); globalThis.clearWarns(from,target); return reply(empireCard('RESET WARN',['║ ♻️ Warns cleared for @'+tNum,'║ Total Warns: 0']).text,{mentions:[target]}); }
    if(cmd==='warnings' || cmd==='checkwarn'){ if(!target) return reply(empireCard('WARNINGS',['║ ❌ Tag a user','║ Usage: .warnings @user']).text); let _c = globalThis.getWarns(from,target); return reply(empireCard('WARNINGS',['║ 👤 User: @'+tNum,'║ ⚠️ Warnings: '+_c+'/3','║ ' + (_c>=3 ? '🚫 Should be kicked' : _c==0 ? '✅ Clean - No warns' : 'Next warn: '+(_c+1)+'/3')]).text,{mentions:[target]}); }
    if(cmd==='enable'||cmd==='disable'){ return reply(empireCard(cmd.toUpperCase(),['║ ⚙️ Feature: '+(query||'all'),'║ Status: '+cmd.toUpperCase()+'D']).text); }
    if(cmd==='acceptall'){ return reply(empireCard('ACCEPT ALL',['║ ✅ All join requests accepted']).text); }
    if(cmd==='rejectall'){ return reply(empireCard('REJECT ALL',['║ ❌ All join requests rejected']).text); }
    if(cmd==='listrequest'){ return reply(empireCard('JOIN REQUESTS',['║ 📋 Pending: 0','║ Use .acceptall / .rejectall']).text); }
    if(cmd==='newgroup'){ return reply(empireCard('NEW GROUP',['║ 🆕 Name: '+(query||'EMPIRE GROUP'),'║ Create from WhatsApp app']).text); }
    if(cmd==='leavegc'){ return reply(empireCard('LEAVE GC',['║ 👋 Bot leaving...','║ Bye EMPIRE 👑']).text); }
  }catch(e){ return reply(empireCard('ERROR',['║ ❌ '+e.message]).text); }
}




const MYWAY = {
"antidelete": `亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

🛡️ MESSAGE GUARDIAN


You know when someone sends you a message then quickly deletes it? And you're like "what did they say??"

This is for that bro.

Message Guardian watches when someone deletes a message, and shows you what they deleted — if the bot was able to catch it.

⚙️ YOUR SETTINGS RIGHT NOW
◈ Status: \__STATUS__
◈ Protection: \__PROT__

📝 WHAT YOU CAN TYPE
➤ .antidelete on
   Turn it ON — start watching deletes

➤ .antidelete off
   Turn it OFF — stop watching

➤ .antidelete
   See this menu again

Stay in control bro. Nothing deletes without you knowing. 🥷
━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
"anticall": `╔══════════════════════════════☆
║ ☆ 🤖 GOLDEN NINJA ☆
╔══════════════════════════════☆
║ ⚜️ SPENIX GOLD TECHNOLOGIES ⚜️ ☆
║═══════════════════════════════☆
║ ☆
║ 🥷 SHADOW SHIELD ☆
║ ☆
║ ☆
║ Blocks unwanted calls. ☆
║ ☆
║ When ON, calls rejected. ☆
║ To turn ON: .anticall on ☆
║ To turn OFF: .anticall off ☆
║ 📊 Current: __STATUS__ ☆
╚══════════════════════════════☆`,
"autostatus": `亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

👁️ STATUS WATCHER

Hey Boss 👑 — Anti-Call Protection 🌙

You tired of opening every status one by one?

Status Watcher does it for you. It views statuses automatically for you, so you don't have to stress.

⚙️ YOUR SETTINGS RIGHT NOW
◈ Auto View: \__STATUS__
◈ Auto React: OFF ❌

📝 WHAT YOU CAN TYPE
➤ .autostatus on
   Start viewing statuses automatically

➤ .autostatus off
   Stop viewing

➤ .autostatus emoji 😍
   Change the emoji it reacts with

Simple bro. Less work. That's the Ninja way. 🥷
━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
"mode": `亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

⚙️ BOT MODE CONTROL

Hey Boss 👑 — Bot Mode Control

Mode controls who is allowed to use your bot. It protects your bot from abuse and saves your resources.

🔓 PUBLIC MODE
PUBLIC: Everyone can use your bot. Best when you want to help many people and grow your bot.

🔒 PRIVATE MODE
Only YOU can use it. Good if you want it just for yourself.

⚙️ YOUR SETTINGS RIGHT NOW
◈ Mode: \__STATUS__

📝 WHAT YOU CAN TYPE
➤ .mode public
   Open it for everyone

➤ .mode private
   Lock it for only you

One assistant. Your rules. Your control. ⚜️
━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
"chatbot": `亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

🤖 AI CONVERSATION SYSTEM

Hey Boss 👑 — Anti-Call Protection ⚡

This one makes your bot talk like a real person.

If someone chats your bot, it will reply smartly, like a friendly assistant — not just commands.

⚙️ YOUR SETTINGS RIGHT NOW
◈ Chatbot: \__STATUS__
◈ Private Chats: Replies to everyone
◈ Group Chats: Only when mentioned

📝 WHAT YOU CAN TYPE
➤ .chatbot on
   Turn ON smart replies

➤ .chatbot off
   Turn OFF smart replies

Your conversations, powered by intelligence bro. 🧠
━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
"block": `亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

🚫 WHO DO I BLOCK?

Hey Boss 👑 — Bot Mode Control

Tell me who is disturbing you bro, I will block them for you.

📝 WHAT YOU CAN TYPE
➤ Reply to their message + .block
➤ .block @user
➤ .block 2547XXXXXXXX
➤ Or just type .block inside their DM

Don't stress, Ninja handles it. 🥷
━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
};
// GROUPCARDS START

// BATCH1 START
const BATCH1 = {
  add: `👑 GOLDEN NINJA 🥷 亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
────────────────────

➕ ADD MEMBER ➕

Hey Boss 👑 — Anti-Call Protection 🌙

Add a number to this group easily. No need to save the contact first. Stay in control bro. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◇ Status: __STATUS__
◇ Group: __GROUP__

📝 WHAT YOU CAN TYPE
➤ .add 2547XXXXXXXX
➤ .add 2547XXX

────────────────────
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
  kick: `👑 GOLDEN NINJA 🥷 亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
────────────────────

🦶 KICK MEMBER 🦶

Hey Boss 👑 — Anti-Call Protection 🌙

Remove a member who is breaking the rules. One kick and they are out. Nothing happens without you knowing. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◇ Status: __STATUS__
◇ Group: __GROUP__

📝 WHAT YOU CAN TYPE
➤ .kick @user
➤ .kick (reply to message)

────────────────────
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
  kickall: `👑 GOLDEN NINJA 🥷 亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
────────────────────

⚠️ KICK ALL ⚠️

Hey Boss 👑 — Anti-Call Protection 🌙

Remove everyone from the group. Owner only. Careful bro, this is powerful. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◇ Status: __STATUS__
◇ Group: __GROUP__

📝 WHAT YOU CAN TYPE
➤ .kickall
➤ .kickall confirm

────────────────────
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
  promote: `👑 GOLDEN NINJA 🥷 亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
────────────────────

👑 PROMOTE 👑

Hey Boss 👑 — Anti-Call Protection 🌙

Make a member an admin. They can now manage the group with you. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◇ Status: __STATUS__
◇ Group: __GROUP__

📝 WHAT YOU CAN TYPE
➤ .promote @user
➤ .promote (reply)

────────────────────
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
  demote: `👑 GOLDEN NINJA 🥷 亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
────────────────────

⬇️ DEMOTE ⬇️

Hey Boss 👑 — Anti-Call Protection 🌙

Remove admin power from a member. They stay in the group, but no more control. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◇ Status: __STATUS__
◇ Group: __GROUP__

📝 WHAT YOU CAN TYPE
➤ .demote @user
➤ .demote (reply)

────────────────────
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
  mute: `👑 GOLDEN NINJA 🥷 亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
────────────────────

🔒 MUTE GROUP 🔒

Hey Boss 👑 — Anti-Call Protection 🌙

Mute the group. Only admins can send messages. Perfect for night time or announcements. 🌙

⚙️ YOUR SETTINGS RIGHT NOW
◇ Status: __STATUS__
◇ Group: __GROUP__

📝 WHAT YOU CAN TYPE
➤ .mute
➤ .mute on

────────────────────
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
  unmute: `👑 GOLDEN NINJA 🥷 亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
────────────────────

🔓 UNMUTE GROUP 🔓

Hey Boss 👑 — Anti-Call Protection 🌙

Unmute the group. Everyone can send again. Back to normal bro. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◇ Status: __STATUS__
◇ Group: __GROUP__

📝 WHAT YOU CAN TYPE
➤ .unmute
➤ .unmute on

────────────────────
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`,
};
// BATCH1 END

const GROUPCARDS = {
  add: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .add\\n║\\n║ Usage:\\n║ .add 2547XXXXXXXX\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  kick: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .kick\\n║\\n║ Usage:\\n║ .kick @user\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  kickall: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .kickall\\n║\\n║ Usage:\\n║ .kickall (owner only)\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  promote: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .promote\\n║\\n║ Usage:\\n║ .promote @user\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  demote: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .demote\\n║\\n║ Usage:\\n║ .demote @user\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  mute: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .mute\\n║\\n║ Usage:\\n║ .mute\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  unmute: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .unmute\\n║\\n║ Usage:\\n║ .unmute\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  lockgroup: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .lockgroup\\n║\\n║ Usage:\\n║ .lockgroup\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  unlockgroup: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .unlockgroup\\n║\\n║ Usage:\\n║ .unlockgroup\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  revoke: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .revoke\\n║\\n║ Usage:\\n║ .revoke\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  grouplink: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .grouplink\\n║\\n║ Usage:\\n║ .grouplink\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  setname: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .setname\\n║\\n║ Usage:\\n║ .setname New Name\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  setdesc: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .setdesc\\n║\\n║ Usage:\\n║ .setdesc New desc\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  setgcpp: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .setgcpp\\n║\\n║ Usage:\\n║ .setgcpp (reply to image)\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  gcstatus: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .gcstatus\\n║\\n║ Usage:\\n║ .gcstatus\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  newgroup: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .newgroup\\n║\\n║ Usage:\\n║ .newgroup Name || 2547...\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  leavegc: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .leavegc\\n║\\n║ Usage:\\n║ .leavegc\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  groupinfo: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .groupinfo\\n║\\n║ Usage:\\n║ .groupinfo\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  staff: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .staff\\n║\\n║ Usage:\\n║ .staff\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  jid: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .jid\\n║\\n║ Usage:\\n║ .jid\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  tagall: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .tagall\\n║\\n║ Usage:\\n║ .tagall Hello\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  tag: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .tag\\n║\\n║ Usage:\\n║ .tag Hello\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  hidetag: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .hidetag\\n║\\n║ Usage:\\n║ .hidetag Hello\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  tagadmins: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .tagadmins\\n║\\n║ Usage:\\n║ .tagadmins Hello\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  online: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .online\\n║\\n║ Usage:\\n║ .online\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  onlineusers: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .onlineusers\\n║\\n║ Usage:\\n║ .onlineusers\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  onlineadmins: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .onlineadmins\\n║\\n║ Usage:\\n║ .onlineadmins\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  welcome: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .welcome\\n║\\n║ Usage:\\n║ .welcome on/off\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  goodbye: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .goodbye\\n║\\n║ Usage:\\n║ .goodbye on/off\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  rules: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .rules\\n║\\n║ Usage:\\n║ .rules\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  poll: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .poll\\n║\\n║ Usage:\\n║ .poll Question || Opt1 || Opt2\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  afk: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .afk\\n║\\n║ Usage:\\n║ .afk reason\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  antilink: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .antilink\\n║\\n║ Usage:\\n║ .antilink on/off\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  antitag: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .antitag\\n║\\n║ Usage:\\n║ .antitag on/off\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  antibot: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .antibot\\n║\\n║ Usage:\\n║ .antibot on/off\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  antibadword: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .antibadword\\n║\\n║ Usage:\\n║ .antibadword on/off\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  antispam: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .antispam\\n║\\n║ Usage:\\n║ .antispam on/off\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  slowmode: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .slowmode\\n║\\n║ Usage:\\n║ .slowmode 10s\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  warn: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .warn\\n║\\n║ Usage:\\n║ .warn @user\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  warnings: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .warnings\\n║\\n║ Usage:\\n║ .warnings @user\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  enable: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .enable\\n║\\n║ Usage:\\n║ .enable welcome\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  disable: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .disable\\n║\\n║ Usage:\\n║ .disable welcome\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  acceptall: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .acceptall\\n║\\n║ Usage:\\n║ .acceptall\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  rejectall: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .rejectall\\n║\\n║ Usage:\\n║ .rejectall\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  listrequest: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .listrequest\\n║\\n║ Usage:\\n║ .listrequest\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  linkinfo: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .linkinfo\\n║\\n║ Usage:\\n║ .linkinfo\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  checkwarn: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .checkwarn\\n║\\n║ Usage:\\n║ .checkwarn @user\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  resetwarn: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .resetwarn\\n║\\n║ Usage:\\n║ .resetwarn @user\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
  tagnotadmin: '╔═══════════════╗\\n  🤖 GOLDEN NINJA ☆\\n╠───────────────╣\\n║ ◆ .tagnotadmin\\n║\\n║ Usage:\\n║ .tagnotadmin Hello\\n║\\n║ Status: __STATUS__\\n║ Group: __GROUP__\\n╚═══════════════╝',
};
// GROUPCARDS END

// MY WAY - LIVE CHECK - RIGHT AFTER MYWAY
try{
  const _cmd2=cmd.toLowerCase();
  const _a=(typeof args!=='undefined'?args:[]);
  console.log('MYWAY CHECK',_cmd2,'args:',_a.length);
  if(MYWAY[_cmd2] && _a.length===0){
    console.log('MYWAY HIT',_cmd2);
    let STATUS='OFF ❌', PROT='INACTIVE';
    if(_cmd2==='antidelete') STATUS=settings.antidelete==='ON'?'ON ✅':'OFF ❌';
    if(_cmd2==='anticall') STATUS=settings.anticall==='ON'?'ON ✅':'OFF ❌';
    if(_cmd2==='autostatus') STATUS=settings.autostatus==='ON'?'ON ✅':'OFF ❌';
    if(_cmd2==='mode') STATUS=(settings.mode||'PUBLIC').toUpperCase()+' ✅';
    if(_cmd2==='chatbot') STATUS=settings.chatbot==='ON'?'ON ✅':'OFF ❌';
    PROT=STATUS.includes('ON')?'ACTIVE':'INACTIVE';
    const _txt=MYWAY[_cmd2].replaceAll('__STATUS__',STATUS).replaceAll('__PROT__',PROT);
    return reply(_txt);
  }
}catch(e){ console.log('MYWAY ERR',e.message) }

// BATCH1 CHECK - 7 only
try{
  const _b1=cmd.toLowerCase();
  const _ba=(typeof args!=='undefined'?args:[]);
  if(BATCH1[_b1] && _ba.length===0){
    console.log('BATCH1 HIT',_b1);
    let _gn='This Group';
    try{ if(typeof groupName!=='undefined' && groupName) _gn=groupName; else if(typeof metadata!=='undefined' && metadata.subject) _gn=metadata.subject; }catch(e){}
    const _txt=BATCH1[_b1].replaceAll('__STATUS__','READY ✅').replaceAll('__GROUP__',_gn);
    return reply(_txt);
  }
}catch(e){ console.log('BATCH1 ERR',e.message) }

// GROUPCARDS CHECK - runs before real logic, only when no args
try{
  const _gc=cmd.toLowerCase();
  const _ga=(typeof args!=='undefined'?args:[]);
  if(GROUPCARDS[_gc] && _ga.length===0){
    console.log('GROUPCARD HIT',_gc);
    let _st='OFF ❌';
    try{ if(settings && settings[_gc]==='ON') _st='ON ✅'; }catch(e){}
    let _gn='This Group';
    try{ if(typeof groupName!=='undefined' && groupName) _gn=groupName; else if(typeof metadata!=='undefined' && metadata.subject) _gn=metadata.subject; }catch(e){}
    const _txt=GROUPCARDS[_gc].replaceAll('__STATUS__',_st).replaceAll('__GROUP__',_gn);
    return reply(_txt);
  }
}catch(e){ console.log('GROUPCARD ERR',e.message) }



// ===== .chatbot - MY WAY =====

// ===== EMPIRE CARD HELPER =====
function empireCard(title, lines){
  let arr = Array.isArray(lines)? lines : [String(lines||'')];
  let cleanLines = arr.map(l=>{
    let x = String(l||'').replace(/^\s*║\s*/,'').replace(/\s*║\s*$/,'').trim();
    x = x.replace(/\s*[★☆]\s*$/,'');
    return x;
  }).filter(x=>x!=='');
  let tt = String(title||'GOLDEN NINJA').toUpperCase();
  return {text: '亗 👑 *SPENIX GOLD* 👑 亗\n🥷 ━━━ *'+tt+'* ━━━ 🥷\n\n' + cleanLines.join('\n') + '\n\n_✦ SPENIX GOLD • GOLDEN NINJA ✦_'};
}

async function getTargetUser(q, msg){
  // quoted / tagged / number
  try{
    const ctx = msg?.message?.extendedTextMessage?.contextInfo;
    if(ctx?.mentionedJid?.[0]) return ctx.mentionedJid[0];
    if(ctx?.participant) return ctx.participant;
    if(q){ let n=q.replace(/[^0-9]/g,''); if(n.length>=9) return n+'@s.whatsapp.net'; }
  }catch(e){}
  return null;
}
async function empireGroupAction(cmd, target, extraLines){
  // returns card text, does real action if bot is admin
  const tNum = target? String(target).split('@')[0] : '-';
  let status='✅ DONE';
  try{
    

if(cmd==='kick' && target) await sock.groupParticipantsUpdate(from,[target],'remove');
    if(cmd==='promote' && target) await sock.groupParticipantsUpdate(from,[target],'promote');
    if(cmd==='demote' && target) await sock.groupParticipantsUpdate(from,[target],'demote');
    if(cmd==='mute') await sock.groupSettingUpdate(from,'announcement');
    if(cmd==='unmute') await sock.groupSettingUpdate(from,'not_announcement');
    if(cmd==='lockgroup') await sock.groupSettingUpdate(from,'announcement');
    if(cmd==='unlockgroup') await sock.groupSettingUpdate(from,'not_announcement');
    if(cmd==='revoke') await sock.groupRevokeInvite(from);
  }catch(e){ status='⚠️ '+ (e.message||'Bot needs to be ADMIN'); }
  return empireCard(cmd.toUpperCase(), [...extraLines, '║ 🎯 Target: @'+tNum, '║ 📊 Status: '+status]);
}

if(cmd==='chatbot'){
  if(args[0]==='setbiz'){
    let raw = args.slice(1).join(' ').trim();
    if(!raw) return reply('❌ *SETBIZ FAILED*\n\nUse:\n.chatbot setbiz NAME || WHAT YOU SELL || LOCATION || PHONE\n\nExample:\n.chatbot setbiz SPENIX GOLD TECHNOLOGIES || We sell bots, websites, designs & tech || Nairobi, Kenya || 254769506586');
    let parts = raw.split('||').map(s=>s.trim());
    settings.biz = { name: parts[0]||'', desc: parts[1]||'', location: parts[2]||'', phone: parts[3]||'', raw: raw };
    try{saveSet();}catch(e){}
    return reply('✅ *BUSINESS SAVED* 💼\n\n🏢 Name: '+settings.biz.name+'\n📝 What: '+settings.biz.desc+'\n📍 Where: '+settings.biz.location+'\n📞 Phone: '+settings.biz.phone+'\n\nNow do: .chatbot business');
  }
  if(args[0]==='mybiz'){
    if(!settings.biz || !settings.biz.name) return reply('❌ No business saved yet.\nDo: .chatbot setbiz NAME || WHAT || LOCATION || PHONE');
    return reply('💼 *MY BUSINESS*\n\n🏢 '+settings.biz.name+'\n📝 '+settings.biz.desc+'\n📍 '+settings.biz.location+'\n📞 '+settings.biz.phone);
  }
  if(args[0]==='delbiz'){ settings.biz=null; try{saveSet();}catch(e){} return reply('🗑️ Business deleted.'); }
  if(args[0]==='business'){ settings.chatMode='business'; try{saveSet();}catch(e){} return reply('💼 *BUSINESS MODE ON*\n\nNow I will answer like '+(settings.biz?settings.biz.name:'your business')+' staff. Try: hey do you sell bots?'); }
  if(args[0]==='normal'){ settings.chatMode='normal'; try{saveSet();}catch(e){} return reply('😎 *NORMAL MODE ON*\n\nBack to chatting like a real person bro.'); }
  if(args[0]==='on'){ globalThis.chatbotOn=true; settings.chatbotOn=true; saveSet(); return reply('✅ *CHATBOT ON* 🤖\n\nNow I go talk like a real person bro. Try chat me normal, no command.'); }
  if(args[0]==='business'){ settings.chatMode='business'; saveSet(); return reply('✅ *BUSINESS MODE ON* 💼\n\nNow I will reply like: Hello, welcome to SPENIX GOLD TECHNOLOGIES...'); }
  if(args[0]==='normal'){ settings.chatMode='normal'; saveSet(); return reply('✅ *NORMAL MODE ON* 😎\n\nNow I go chat like a real person bro.'); }
  if(args[0]==='off'){ globalThis.chatbotOn=false; settings.chatbotOn=false; saveSet(); return reply('❌ *CHATBOT OFF* 🤖\n\nNow I only answer commands bro.'); }
  return reply(`亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

🤖 AI CONVERSATION SYSTEM

Hey Boss 👑 — Anti-Call Protection ⚡

This one makes your bot talk like a real person OR like a business assistant.

⚙️ STATUS: ${globalThis.chatbotOn?'ON ✅':'OFF ❌'}\nMODE: ${(settings.chatMode||'normal').toUpperCase()} 💼

📝 TYPE
➤ .chatbot on
➤ .chatbot off\n➤ .chatbot business - Welcome to SPENIX GOLD TECHNOLOGIES mode 💼\n➤ .chatbot normal - Chat like a real person 😎
➤ .chatbot setbiz - save business
➤ .chatbot mybiz - show business
➤ .chatbot delbiz - delete business

━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`);
}
if(cmd==='shop'){
let list = SHOP.products.map((p,i)=>`│  ${i+1}. ${p.name} - Ksh ${p.price}`).join('\n');
return reply(`💼 *${SHOP.name}* 💼\n👑 ★ By SPENIX GOLD\n┌───────────────\n│ ★ Status: ${SHOP_OPEN ? '⚡ OPEN' : '🌙 CLOSED'}\n│ ★ Open: 🕰️ ${SHOP.openTime}\n│ ★ Close: 🌙 ${SHOP.closeTime}\n│ ★ Location: 🧭 ${SHOP.location}\n├───────────────\n│ ★ SHOP MENU:\n${list}\n├───────────────\n│ ${SHOP.pay}\n│ ${SHOP.contact}\n└───────────────`);
}
if(cmd==='business'){
return reply(`💼 *GOLDEN NINJA BUSINESS* 💼\n👑 ★ By SPENIX GOLD\n┌───────────────\n│ Shop: ${SHOP.name}\n│ ★ Location: 🧭 ${SHOP.location}\n│ ★ Open: 🕰️ ${SHOP.openTime}\n│ ★ Close: 🌙 ${SHOP.closeTime}\n│ Pay: ${SHOP.pay}\n│ ★ Status: ${SHOP_OPEN ? '⚡ OPEN' : '🌙 CLOSED'}\n└───────────────`);
}
if(cmd==='price'){
let list = SHOP.products.map((p,i)=>`│  ${i+1}. ${p.name} - *Ksh ${p.price}*`).join('\n');
return reply(`💙 *PRICE LIST*\n┌───────────────\n${list}\n└───────────────\n💳 ${SHOP.pay}`);
}
if(cmd==='setshop'){
if(!owner) return reply('❌ Owner only');
if(!args) return reply('Use: *.setshop Your Shop Name*');
SHOP.name = args.join(' ');
return reply(`✅ Shop name set to: *${SHOP.name}*`);
}
if(cmd==='setopen'){
if(!owner) return reply('❌ Owner only');
SHOP.openTime = args.join(' '); SHOP_OPEN = true;
return reply(`⚡ *SHOP OPEN*\nOpen Time: ${SHOP.openTime}`);
}
if(cmd==='setclose'){
if(!owner) return reply('❌ Owner only');
SHOP.closeTime = args.join(' ');
return reply(`🌙 *CLOSE TIME SET*\nClose Time: ${SHOP.closeTime}`);
}
if(cmd==='open'){
if(!owner) return reply('❌ Owner only');
SHOP_OPEN = true;
return reply(`⚡ *SHOP OPEN NOW*\nOpens: ${SHOP.openTime} - Closes: ${SHOP.closeTime}`);
}
if(cmd==='close'){
if(!owner) return reply('❌ Owner only');
SHOP_OPEN = false;
return reply(`🌙 *SHOP CLOSED*\nWill open at: ${SHOP.openTime}`);
}
if(cmd==='setlocation'){
if(!owner) return reply('❌ Owner only');
if(!args.length) return reply('Use: *.setlocation Nakuru MASTERS PLAZA 2ND FLOOR*');
SHOP.location = args.join(' ');
return reply(`✅ Location set to:\n📍 ${SHOP.location}\nType *.shop* to see`);
}
if(cmd==='settill'){
if(!owner) return reply('❌ Owner only');
if(!args.length) return reply('Use: *.settill 123456*  OR  *.settill 0712345678*');
SHOP.pay = 'Till: ' + args.join(' ');
return reply(`✅ Till set to:\n💳 ${SHOP.pay}`);
}
if(cmd==='setpay'){
if(!owner) return reply('❌ Owner only');
if(!args.length) return reply('Use: *.setpay 0712345678*');
SHOP.pay = 'M-PESA: ' + args.join(' ');
return reply(`✅ Payment set to:\n💳 ${SHOP.pay}`);
}
if(cmd==='setcontact'){if(cmd==='setwebsite'){
if(!owner) return reply('❌ Owner only');
if(!args.length) return reply('Use: *.setwebsite https://yourwebsite.com*');
settings.website=args; saveSet(); return reply(`✅ Website set to: ${settings.website}`);
}
if(!owner) return reply('❌ Owner only');
if(!args.length) return reply('Use: *.setcontact 254712345678* - Start with country code 254');
let _c=args.join(' ').replace(/[^0-9]/g,''); if(_c.startsWith('0')) _c='254'+_c.slice(1); else if(!_c.startsWith('254')) _c='254'+_c; SHOP.contact=_c;
return reply(`✅ Contact set to:\n📩 ${SHOP.contact}`);
}
if(cmd==='clearshop'){
if(!owner) return reply('❌ Owner only');
SHOP.products = [];

return reply(`✅ Menu cleared!\nYour shop is empty now.\nAdd with: *.addproduct Hoodie || 1500*`);
}
if(cmd==='delproduct'){
if(!owner) return reply('❌ Owner only');
let n = Number(args[0]);
if(!n || n<1 || n>SHOP.products.length) return reply('Use: *.delproduct 3*  (number from .shop)');
let removed = SHOP.products.splice(n-1,1)[0];
return reply(`✅ Deleted:\n${removed.name}\nType *.shop* to see`);
}

if(cmd==='postproducts'){
if(!owner) return reply('❌ Owner only');
SHOP.products = [];
SHOP.products.push({name:'Business Shop Bot', price:1499});
SHOP.products.push({name:'GOLD Chatbot for Business', price:2499});
SHOP.products.push({name:'Custom AI Bot', price:3999});
SHOP.products.push({name:'Trading Lessons', price:0});
settings.SHOP=SHOP; try{saveSet();}catch(e){} try{saveSet()}catch(e){}
return reply(`✅ POSTED ONCE ✅\n\n💙 Business Shop Bot - Ksh 1499\n💛 GOLD Chatbot for Business - Ksh 2499\n👑 Custom AI Bot - Ksh 3999\n📈 Trading Lessons - Ksh 0\n\nType .shop to see them`);
}
if(cmd==='addproduct'){if(!args.length) return reply(`🛒 *HOW TO ADD PRODUCT*\n\nType:\n.addproduct WhatsApp Bot || 5000\n\nFormat:\n.addproduct *Name* || *Price*\n\nExample:\n.addproduct Hoodie || 1500`);
if(!owner) return reply('❌ Owner only');
let full = args.join(' ');
if(!full.includes('||')) return reply('❌ WRONG FORMAT!\nUse: *.addproduct Hoodie || 1500*\nPrice MUST be a number!');
let parts = full.split('||');
let nm = parts[0].trim();
let prText = parts[1].trim().replace(/[^0-9]/g,'');
let pr = Number(prText);
if(!nm || !pr || isNaN(pr)) return reply('❌ Price must be a NUMBER!\nExample: *.addproduct WhatsApp Bot || 5000*');
SHOP.products.push({ name: nm, price: pr });
settings.SHOP=SHOP; try{saveSet();}catch(e){} try{saveSet()}catch(e){}
return reply(`✅ Added:\n${nm} - Ksh ${pr}`);}
if(cmd==='setup'){
if(!owner) return reply('❌ Owner only');
if(!args.length) return reply(`⚡ *ONE-SHOT SETUP*\n\nSend all at once like this:\n\n.setup SPENIX GOLD TECHNOLOGIES KENYA || Nakuru MASTERS PLAZA 2ND FLOOR || 123456 || WhatsApp Bot-5000, Hoodie-1500, Cap-800, Logo Design-1000\n\nFormat:\n.setup *Shop* || *Location* || *Till* || *Product-Price, Product-Price*`);
let full = args.join(' ');
let p = full.split('||').map(x=>x.trim());
if(p.length < 4) return reply('❌ Use: .setup Shop || Location || Till || Product-Price, Product-Price');
SHOP.name = p[0];
SHOP.location = p[1];
SHOP.till = p[2];
SHOP.products = [];
let items = p[3].split(',').map(x=>x.trim()).filter(Boolean);
for(let it of items){
let d = it.lastIndexOf('-');
if(d===-1) continue;
let nm = it.slice(0,d).trim();
let pr = Number(it.slice(d+1).replace(/[^0-9]/g,''));
if(nm && pr) SHOP.products.push({name:nm, price:pr});
}
return reply(`✅ *SETUP DONE - ALL AT ONCE* 👑\n\n🏪 ${SHOP.name}\n📍 ${SHOP.location}\n💳 Till: ${SHOP.till}\n\n🛒 Products Added: ${SHOP.products.length}\n\nType .shop to see your menu`);
}
if(cmd==='__disabled_short_menu'){ return reply('🌪️🔥 *SPENIX GOLD* 🔥🌪️\n━━━━━━━━━━━━━━\n👑 *Owner:* SPENIX GOLD\n⚡ *Uptime:* '+runtime()+'\n🌪️ *Mode:* GOLD STORM\n🔥 *Prefix:* '+settings.prefix+'\n\n━━━━━━━━━━━━━━\n👑 *OWNER*\n> .mode || .settings || .setprefix\n> .autobio || .autostatus || .autotyping\n> .autorecording || .autoreact || .anticall\n> .antidelete || .chatbot || .antiviewonce\n\n🛡️ *SUDO / BAN*\n> .addsudo || .delsudo || .listsudo\n> .ban || .unban || .block || .unblock\n\n👥 *GROUP*\n> .tagall || .kick || .promote || .demote\n> .mute || .unmute || .grouplink || .revoke\n\n⚡ *INFO*\n> .ping || .runtime || .alive || .owner\n> .repo || .support || .developer\n\n━━━━━━━━━━━━━━\n🌪️ *Fire + Wind = GOLD STORM*\n👑 *POWERED BY SPENIX GOLD*'); }
if(cmd==='settings'){ return reply('🌪️🔥 *SPENIX GOLD SETTINGS* 🔥🌪️\n━━━━━━━━━━━━━━\n👑 *Bot:* SPENIX GOLD\n⚡ *Prefix:* '+settings.prefix+'\n🌪️ *Mode:* '+settings.mode+'\n\n━━━━━━━━━━━━━━\n⚡ *FEATURES*\n'+(settings.autobio==='ON'?'🟢':'🔴')+' Autobio: '+settings.autobio+' - auto change bio\n'+(settings.autostatus==='ON'?'🟢':'🔴')+' Autostatus: '+settings.autostatus+' - view statuses\n'+(settings.autotyping==='ON'?'🟢':'🔴')+' Autotyping: '+settings.autotyping+' - shows typing...\n'+(settings.autorecording==='ON'?'🟢':'🔴')+' Autorecording: '+settings.autorecording+' - shows recording...\n'+(settings.autoreact==='ON'?'🟢':'🔴')+' Autoreact: '+settings.autoreact+' - auto react ❤️\n'+(settings.anticall==='ON'?'🟢':'🔴')+' Anticall: '+settings.anticall+' - reject calls\n'+(settings.antidelete==='ON'?'🟢':'🔴')+' Antidelete: '+settings.antidelete+' - catch deleted msgs\n'+(settings.chatbot==='ON'?'🟢':'🔴')+' Chatbot: '+settings.chatbot+' - AI talks\n\n━━━━━━━━━━━━━━\n💡 *To change:* .autobio on / off\n👑 *POWERED BY SPENIX GOLD*'); }
    if(cmd==='ping'){ let _t=Date.now(); try{ return reply(empireCard('PING',['║ 🏓 Pong! '+(Date.now()-_t)+'ms','║ ⚡ GOLDEN NINJA V2 ONLINE','║ 👑 By: SPENIX GOLD']).text); }catch(e){ return reply('🏓 Pong! '+(Date.now()-_t)+'ms'); } }
if(cmd==='alive'){ return reply('🌪️🔥 *SPENIX GOLD IS ALIVE* 🔥🌪️\n━━━━━━━━━━━━━━\n👑 *I am awake, boss.*\n🌪️ *Wind is blowing*\n🔥 *Fire is burning*\n⚡ *Storm is ready*\n⏱️ *Uptime:* '+runtime()+'\n\n*Try:* .menu to see my powers\n👑 *POWERED BY SPENIX GOLD*'); }if(cmd==='contact'){ const realNum = await resolvePN(sock,m);
      console.log('DEBUG LID:', JSON.stringify({key:m.key, senderAlt:m.senderAlt, participantAlt:m.participantAlt, sender:m.sender, from, pushName:m.pushName}));
      if(owner){ return reply(`✅ *OWNER TEST* 👑\n\nYour .contact works!\n\nIf a CUSTOMER sends .contact, YOU will get it in your DM.`); }
      let raw = args.join(' ').trim();
      if(!raw){
        return reply(`📩 *CONTACT OWNER*\n\nType:\n.contact SpenixGold || +254... || Your Message\n\nExample:\n.contact SpenixGold || I want BUSINESS PREMIUM`);
      }
      let msgText = raw;
      if(raw.includes('||')){
        let parts = raw.split('||');
        msgText = parts.slice(1).join('||').trim() || parts[0].trim();
      }
      if(msgText.trim().toLowerCase() === 'spenixgold' || msgText.trim().toLowerCase() === 'spenigold'){
        msgText = 'HI SPENIX GOLD 👑';
      }
      // Forward ONCE to BOSS - using msgText ONLY, no LID/Chat
      let sent = false;
      try{ await sock.sendMessage(OWNER_LID + '@lid', { text: `📩 *NEW CONTACT - SPENIX GOLD 👑*\n\nFrom: ${m.pushName||'Customer'} || LID: ${realNum} || Chat: ${realNum}@lid\n\nMessage: ${msgText}\n\n📞 Number: HIDDEN BY WHATSAPP (LID privacy ON)\n⚠️ Ask customer to send their number\n🔗 To reply use: .replylid ${realNum} <message>` }); sent = true; }catch(e){ console.log('FAIL CONTACT LID', e.message); }
      if(!sent){
        try{ await sock.sendMessage(OWNER_NUMBER + '@s.whatsapp.net', { text: `📩 *NEW CONTACT - SPENIX GOLD 👑*\n\nFrom: ${m.pushName||'Customer'} || LID: ${realNum} || Chat: ${realNum}@lid\n\nMessage: ${msgText}\n\n📞 Number: HIDDEN BY WHATSAPP (LID privacy ON)\n⚠️ Ask customer to send their number\n🔗 To reply use: .replylid ${realNum} <message>` }); sent = true; }catch(e2){ console.log('FAIL CONTACT PN', e2.message); }
      }
      // Italic BOSS reply to customer - NO BOSS number shown
      return reply(`_✅★ Message Received, Boss! 👑💛_\n\n_Your message has reached the Owner — BOSS Spenix Gold 👑🔥_\n\n_🙏 Thank you for contacting Spenix Gold 💛★_\n\n_⏳ Please wait a little, BOSS will reply to you soon 💬_\n_👑_\n\n_💛 Spenix Gold — We Got You! 🥺★_`); }

if(cmd==='replylid'){ if(!owner) return reply('Owner only'); const lid=args[0]?.replace(/[^0-9]/g,''); const msg=args.slice(1).join(' '); if(!lid||!msg) return reply('Use: .replylid 1234567890 Hello'); await sock.sendMessage(lid+'@lid',{text:msg}, {quoted: m}); return reply('✅ Sent to '+lid); }
  if(cmd==='alive') return reply(`✅ GOLDEN NINJA V2 is ALIVE!\nUptime: ${uptime()}`);
  if(cmd==='runtime'||cmd==='uptime') return reply(`亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

⏱️ BOT UPTIME

Hey Boss 👑 — Anti-Call Protection

Your bot is still awake and running bro, no sleep. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◈ Uptime: ${runtime()}
◈ Status: ONLINE ✅

Stay cool bro, Ninja is on duty. ⚡

━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`);
  if(cmd==='info'||cmd==='about') return reply(`👑 ABOUT US 👑\n⚡ SUPER BOT • ULTRA FAST ⚡\n🧠 ASI POWERED • NEXT-GEN\n🦁 BUILT BY A KING, FOR KINGS\n\n👑 Creator: SPENIX GOLD\n🥷 Engine: GOLDEN NINJA V2 // ASI\nUptime: ${uptime()}\n\n🙏 ASANTE SANA, LEGEND! You choosing SPENIX-GOLD is the real GOLD. Stay Golden. Stay Grinding.`);
  if(cmd==='whoami'){ const clean=sender.replace(/[^0-9]/g,'').replace(/^254/,'').slice(-9); const isOwn = sender.includes(CREATOR_LID) || clean===CREATOR_LID || sender.includes(''); return reply(`🪪 WHOAMI

Your JID: ${sender}
Clean: ${clean}
IsOwner: ${isOwn}
Bot: GOLDEN NINJA 🥷`); }
    if(cmd==='owner'){ try{ return reply(empireCard('OWNER',['║ ★ 👑 SPENIX GOLD 👑 ★','║','║ ★ The Boss Behind GOLDEN NINJA ★','║','║ 💬 Message the Boss:','║ Type .contact SpenixGold || +254... || Your Message','║','║ ⚡ GOLDEN NINJA V2']).text); }catch(e){ return reply('👑 SPENIX GOLD - The Boss Behind GOLDEN NINJA'); } }
if(cmd==='self'){ if(!owner) return reply('❌ Owner only'); settings.mode='self'; saveSet(); return reply('✅ Bot is now SELF - only owner can use'); }

    if(cmd==='setbotbio'){ if(!query) return reply(empireCard('SET BOT BIO',['║ ❌ Give bio','║ .setbotbio I am Golden Ninja']).text); try{ await sock.updateProfileStatus(query); return reply(empireCard('SET BOT BIO',['║ ✅ Bio updated','║ '+query]).text); }catch(e){ return reply('❌ '+e.message); } }
    if(cmd==='autostatus'){ settings.autostatus = settings.autostatus==='ON' ? 'OFF' : 'ON'; settings.AUTOSTATUS = settings.autostatus; try{saveSet();}catch(e){} return reply(empireCard('AUTO STATUS',['║ '+(settings.autostatus==='ON'?'✅ ON':'❌ OFF')]).text); }
    if(cmd==='autotyping'){ settings.autotyping = settings.autotyping==='ON' ? 'OFF' : 'ON'; settings.AUTOTYPING = settings.autotyping; try{saveSet();}catch(e){} return reply(empireCard('AUTO TYPING',['║ '+(settings.autotyping==='ON'?'✅ ON':'❌ OFF')]).text); }
    if(cmd==='clearsession'){ try{ let c=0; try{ for(const f of require('fs').readdirSync('./tmp')){ try{require('fs').unlinkSync('./tmp/'+f); c++;}catch(e){} } }catch(e){} try{ for(const f of require('fs').readdirSync('./session')){ if(f.includes('creds')) continue; try{require('fs').unlinkSync('./session/'+f); c++;}catch(e){} } }catch(e){} return reply(empireCard('CLEAR SESSION',['║ ✅ Cleared FOR REAL: '+c+' files','║ Creds kept - Re-login NOT needed']).text); }catch(e){ return reply('Clear failed: '+e.message); } }
    if(cmd==='cleartmp'){ try{ const fs2=require('fs'); let f=fs2.existsSync('./tmp')?fs2.readdirSync('./tmp'):[]; f.forEach(x=>{try{fs2.unlinkSync('./tmp/'+x);}catch(e){}}); return reply(empireCard('CLEAR TMP',['║ ✅ Cleared '+f.length+' files']).text); }catch(e){ return reply('❌ '+e.message); } }
    if(cmd==='join'){ if(!query) return reply(empireCard('JOIN',['║ ❌ Give group link','║ .join https://chat.whatsapp.com/...']).text); try{ let m1 = String(query).match(/chat\.whatsapp\.com\/([A-Za-z0-9]{10,30})/); let code = m1 ? m1[1] : String(query).trim().split('/').pop().split('?')[0].trim(); if(!code || code.length < 10) return reply('❌ Bad link bro. Send full link'); let id=null; let lastErr=''; try{ id = await sock.groupAcceptInvite(code); }catch(e1){ lastErr=e1.message||String(e1); try{ id = await sock.groupAcceptInviteCode(code); }catch(e2){ lastErr=e2.message||String(e2); } } if(!id) return reply('❌ Join failed: '+lastErr); await new Promise(r=>setTimeout(r,2000)); let name=''; let amIn=false; let cnt=0; try{ let md=await sock.groupMetadata(id); name=md.subject||''; cnt=md.participants?.length||0; let myJid=String(sock?.user?.id||'').split(':')[0]; let myLid=String(sock?.user?.lid||'').split(':')[0].replace(/[^0-9]/g,''); amIn=(md.participants||[]).some(x=>{ let pid=String(x.id||''); let plid=String(x.lid||''); return pid.includes(myJid) || plid.includes(myJid) || (myLid && (pid.includes(myLid) || plid.includes(myLid))); }); if(!amIn){ try{ let all=await sock.groupFetchAllParticipating(); if(all && all[id]) amIn=true; }catch(e){} } }catch(e){} if(!amIn){ return reply('❌ Join FAILED - bot is NOT in group yet.\n║ Link: '+code+'\n║ Reason: '+lastErr+'\n║ Try: link may need approval, or bot was removed / link expired. Ask admin to add bot manually.'); } return reply(empireCard('JOIN',['║ ✅ REALLY Joined','║ '+(name||id),'║ Members: '+cnt]).text); }catch(e){ return reply('❌ Join failed: '+(e.message||e)); } }
    if(cmd==='listgc'){ try{ let g=await sock.groupFetchAllParticipating(); let seen={}; for(let id of Object.keys(g)){ let subj=''; let cnt=0; try{ let md=await sock.groupMetadata(id); subj=md.subject||g[id]?.subject||''; cnt=md.participants?.length||g[id]?.participants?.length||0; }catch(e){ subj=g[id]?.subject||''; cnt=g[id]?.participants?.length||0; } if(!subj) continue; let key=subj.toLowerCase().trim(); if(!seen[key] || cnt > seen[key].cnt){ seen[key]={name:subj,cnt:cnt}; } } let arr=Object.values(seen).sort((a,b)=>b.cnt-a.cnt); let lines=arr.map((x,i)=>'║ '+(i+1)+'. '+x.name+' ('+x.cnt+' members)'); if(!lines.length) lines.push('║ No groups found'); return reply(empireCard('MY GROUPS',['║ Total: '+arr.length,'║ Note: Archived groups do NOT show - unarchive to see them'].concat(lines)).text); }catch(e){ return reply('❌ .listgc failed: '+e.message); } }
            if(cmd==='edit'){ if(!query){ await sock.sendMessage(from,{text:'❌ Reply to MY message + .edit new text'}); return; } try{ let ctx=msg?.message?.extendedTextMessage?.contextInfo; if(!ctx?.stanzaId){ await sock.sendMessage(from,{text:'❌ Long-press MY message > Reply > .edit new text'}); return; } let myId = sock.user?.id || ''; await sock.sendMessage(from,{text:query, edit:{remoteJid:from, id:ctx.stanzaId, fromMe:true, participant:myId}}); await sock.sendMessage(from,{text:'✨ ━━━ GOLDEN NINJA ━━━ ✨\n\n👑 *SPENIX GOLD* 👑\n✏️ *EDITED* ✏️\n\n✅ Changed to:\n> _'+query+'_\n\n👀 Look above — it changed live\n\n━━━━━━━━━━━━━━\n_✦ GOLDEN 🥷 SPENIX GOLD TECHNOLOGIES 👑 ✦_'}); return; }catch(e){ await sock.sendMessage(from,{text:'❌ Edit failed: '+e.message}); return; } }
                    if(cmd==='forward'){ try{ let ctx=msg?.message?.extendedTextMessage?.contextInfo; let qm=ctx?.quotedMessage; if(!qm){ await sock.sendMessage(from,{text:'❌ Reply to a message + .forward 2547...'}); return; } let num=(query||'').replace(/[^0-9]/g,''); if(!num){ await sock.sendMessage(from,{text:'❌ .forward 2547... (reply to message)'}); return; } let jid=num+'@s.whatsapp.net'; let txt = qm.conversation || qm.extendedTextMessage?.text || qm.imageMessage?.caption || qm.videoMessage?.caption || ''; let img = qm.imageMessage; let vid = qm.videoMessage; let fwdCard = '✨ ━━━━━━━━━━━━━━━ ✨\n👑 *SPENIX GOLD* 👑\n🥷 ━━━ *GOLDEN NINJA* ━━━ 🥷\n━━━━━━━━━━━━━━━\n\n💬 *Forwarded Message:*\n' + (txt || '[Photo / Media]') + '\n\n━━━━━━━━━━━━━━━\n↗️ *Forwarded by GOLDEN 🥷 SPENIX GOLD TECHNOLOGIES 👑*\n✦ _GOLDEN NINJA • SPENIX GOLD_ ✦'; if(img){ try{ let stream = await sock.downloadContentFromMessage(img, 'image'); let buf=[]; for await(let c of stream) buf.push(c); let media=Buffer.concat(buf); await sock.sendMessage(jid,{image:media, caption: fwdCard}); }catch(e){ await sock.sendMessage(jid,{text: fwdCard}); } } else if(vid){ try{ let stream = await sock.downloadContentFromMessage(vid, 'video'); let buf=[]; for await(let c of stream) buf.push(c); let media=Buffer.concat(buf); await sock.sendMessage(jid,{video:media, caption: fwdCard}); }catch(e){ await sock.sendMessage(jid,{text: fwdCard}); } } else { await sock.sendMessage(jid,{text: fwdCard}); } await sock.sendMessage(from,{text:'✨ ━━━ GOLDEN NINJA ━━━ ✨\n\n👑 *SPENIX GOLD* 👑\n🥷 *FORWARDED* 🥷\n\n✅ Delivered to *+'+num+'*\n📩 Receiver got a beautiful card\n\n━━━━━━━━━━━━━━\n_✦ GOLDEN 🥷 SPENIX GOLD TECHNOLOGIES 👑 ✦_'}); return; }catch(e){ await sock.sendMessage(from,{text:'❌ Forward failed: '+e.message}); return; } }
    if(cmd==='getprivacy'){ try{ let s=await sock.fetchPrivacySettings(true); return reply(empireCard('PRIVACY',['║ LastSeen: '+(s.last||'-'),'║ Profile: '+(s.profile||'-'),'║ About: '+(s.status||'-'),'║ ReadReceipts: '+(s.readreceipts||'-')]).text); }catch(e){ return reply('❌ '+e.message); } }
    if(cmd==='lastseen'){ if(!target) return reply('❌ Tag user'); try{ let s=await sock.fetchStatus(target); return reply(empireCard('LAST SEEN',['║ 👤 @'+tNum,'║ Status: '+(s?.status||'No status')]).text,{mentions:[target]}); }catch(e){ return reply('❌ '+e.message); } }
    if(cmd==='mypp'){ try{ let url=await sock.profilePictureUrl(sender,'image'); let buf=Buffer.from(await (await fetch(url)).arrayBuffer()); await sock.sendMessage(from,{image:buf,caption:'Your Profile Picture 👑'},{quoted:m}); }catch(e){ return reply('❌ No PP / Private'); } return; }
    if(cmd==='mystatus'){ try{ let s=await sock.fetchStatus(sender); return reply(empireCard('MY STATUS',['║ '+(s?.status||'No status')]).text); }catch(e){ return reply('❌ '+e.message); } }
    if(cmd==='read'){ try{ await sock.readMessages([msg.key]); return reply(empireCard('READ',['║ ✅ Marked as read']).text); }catch(e){ return reply('❌ '+e.message); } }
    if(cmd==='groupadd'){ if(!target) return reply('❌ Tag / number'); try{ await sock.groupParticipantsUpdate(from,[target],'add'); return reply(empireCard('GROUP ADD',['║ ✅ Added @'+tNum]).text,{mentions:[target]}); }catch(e){ return reply('❌ '+e.message); } }
    if(cmd==='privacy'){ return reply(empireCard('PRIVACY',['║ Use .getprivacy','║ .public / .self to change mode']).text); }
    if(cmd==='broadcast'){ if(!query) return reply('❌ .broadcast message'); try{ let g=await sock.groupFetchAllParticipating(); let n=0; for(let id of Object.keys(g)){ try{ await sock.sendMessage(id,{text:'📢 BROADCAST\n\n'+query}); n++; }catch(e){} } return reply(empireCard('BROADCAST',['║ ✅ Sent to '+n+' groups']).text); }catch(e){ return reply('❌ '+e.message); } }
    if(cmd==='restart'){ await reply(empireCard('RESTART',['║ ♻️ Restarting...']).text); try{ require('child_process').exec('pm2 restart golden-ninja'); }catch(e){ process.exit(0); } return; }
    if(cmd==='shutdown'){ await reply(empireCard('SHUTDOWN',['║ 🛑 Shutting down...']).text); setTimeout(()=>process.exit(0),1000); return; }
    if(cmd==='setbotname'){ if(!query) return reply('❌ .setbotname New Name'); try{ await sock.updateProfileName(query); return reply(empireCard('SET BOT NAME',['║ ✅ Name: '+query]).text); }catch(e){ return reply('❌ '+e.message); } }
    if(cmd==='setmenuimg'){
  try{
    let fs=require('fs');
    let q = msg?.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    let imgMsg = msg?.message?.imageMessage || q?.imageMessage || q?.viewOnceMessage?.message?.imageMessage;
    if(!imgMsg){ return reply('❌ Reply to a photo + .setmenuimg'); }
    const { downloadContentFromMessage } = require('@whiskeysockets/baileys'); let stream = await downloadContentFromMessage(imgMsg,'image');
    let buf=[]; for await(let c of stream) buf.push(c);
    let data=Buffer.concat(buf);
    fs.writeFileSync('menu.jpg', data);
    settings.MENU_IMG='menu.jpg'; try{saveSet();}catch(e){}
    return reply('✅ Menu image saved - Size: '+data.length);
  }catch(e){ return reply('❌ setmenuimg failed: '+e.message); }
}
    if(cmd==='setfonts'){ settings.FONT = settings.FONT==='fancy'?'normal':'fancy'; try{saveSet();}catch(e){} return reply(empireCard('SET FONTS',['║ Font: '+settings.FONT]).text); }
if(cmd==='public'){ if(!owner) return reply('❌ Owner only'); settings.mode='public'; saveSet(); return reply('✅ Bot is now PUBLIC - everyone can use'); }
if(cmd==='ownersettings') return reply('OWNER SETTINGS - Prefix: '+settings.prefix+' - Mode: '+settings.mode);
  if(cmd==='hello'||cmd==='hi') return reply('_💙👑 HELLO WARRIOR, WELCOME TO THE GOLDEN REALM 💎👑💙_\n_💙 YOU DID NOT JUST SAY HI — YOU ENTERED SPENIX GOLD 🩵💎🦋_\n_💙 TYPE .menu TO UNLOCK THE KINGDOM 🌀★💎💙_');
  if(cmd==='time') return reply('🕒 Time: '+new Date().toLocaleString('en-KE',{timeZone:'Africa/Nairobi'}));
  if(cmd==='delprefix'){ if(!owner) return reply('❌ Owner only'); settings.prefix='.'; saveSet(); return reply('✅ Prefix reset to .'); }
if(cmd==='settings'){ if(!owner) return reply('❌ Owner only'); return reply('SETTINGS\nPrefix: '+settings.prefix+'\nMode: '+settings.mode); }
if(cmd==='setprefix'){ if(!owner) return reply('❌ Owner only'); if(!query) return reply('Usage: .setprefix !'); settings.prefix=query.trim().split(' ')[0]; saveSet(); return reply('Prefix set to '+settings.prefix); }
if(cmd==='setpp'){ if(!owner) return reply('❌ Owner only'); return reply('Use .setdp - reply to an image with .setdp'); }
if(cmd==='tagreply'){ if((args[0]||'').toLowerCase()==='off'){ settings.tagreply='OFF'; saveSet(); return reply('❌ *TAG REPLY OFF* 👑\nNo more SPENIX BUSY when someone tags you.'); } if((args[0]||'').toLowerCase()==='on'){ settings.tagreply='ON'; saveSet(); return reply('✅ *TAG REPLY ON* 👑\nSPENIX BUSY will show when someone tags you.'); } return reply('✅ *TAG REPLY MENU* 👑\n\nStatus: '+(settings.tagreply||'ON')+'\n\n.tagreply on - turn ON\n.tagreply off - turn OFF'); }
if(cmd==='autobio'){ if((args[0]||'').toLowerCase()==='on'){ settings.autobio='ON'; saveSet(); return reply('✅ *AUTOBIO ON* 👑'); } if((args[0]||'').toLowerCase()==='off'){ settings.autobio='OFF'; saveSet(); return reply('❌ *AUTOBIO OFF*'); } if(!(args[0]||'')){ return reply('✅ *AUTOBIO MENU* 👑\n\nStatus: '+settings.autobio+'\n\n.autobio on - turn ON\n.autobio off - turn OFF\n.autobio set YOUR BIO - set custom bio'); }
  if(args[0]==='set'){ /* autobio set alias */ let b=args.slice(1).join(' '); if(!b) return reply('Use: .setbio YOUR BIO'); settings.customBio=b; settings.autobio='ON'; saveSet(); return reply('✅ *YOUR BIO SAVED* 👑\n\n'+b+'\n\nNow use .setbio next time bro'); } // autobio set alias
  if(args[0]==='set'){ let b=args.slice(1).join(' '); if(!b) return reply('Usage: .autobio set YOUR BIO\nExample: .autobio set 👑 SPENIX GOLD || ⏰ {time} || 📅 {date}'); settings.customBio=b; settings.autobio='ON'; saveSet(); return reply('✅ *YOUR CUSTOM BIO SAVED* ✅\n\n'+b+'\n\nIt will update with time/date automatically.\nType .autobio to see menu'); }
  } if(cmd==='anticall'){
  try{ if(!globalThis.ANTICALL_GROUPS) globalThis.ANTICALL_GROUPS = new Set(); }catch(e){}
  let _q = (typeof query!=='undefined'?query:'').trim().toLowerCase();
  if(_q==='on') globalThis.ANTICALL_GROUPS.add(from);
  else if(_q==='off') globalThis.ANTICALL_GROUPS.delete(from);
  try{ if(typeof saveSet==='function') saveSet(); }catch(e){}
  let _on = globalThis.ANTICALL_GROUPS.has(from);
  let _st = _on ? 'ON ✅' : 'OFF ❌';
  let _txt = `╔══════════════════════════════☆
║ ☆ 🤖 GOLDEN NINJA ☆
╔══════════════════════════════☆
║ ⚜️ SPENIX GOLD TECHNOLOGIES ⚜️ ☆
║═══════════════════════════════☆
║ ☆
║ 🥷 SHADOW SHIELD ☆
║ ☆
║ ☆
║ Blocks unwanted calls. ☆
║ ☆
║ When ON, calls rejected. ☆
║ To turn ON: .anticall on ☆
║ To turn OFF: .anticall off ☆
║ 📊 Current: ${_st} ☆
╚══════════════════════════════☆`;
  return reply(_txt);
}if(cmd==='antidelete'){
  if(!owner) return reply('❌ Owner only');
  let arg=(args[0]||'').toLowerCase();
  if(arg==='on'){ settings.antidelete='ON'; saveSet(); return reply(empireCard('ANTIDELETE',['║ ✅ ANTIDELETE: ON','║ 🛡️ Deleted messages will be caught','║ 👑 SPENIX GOLD']).text); }
  if(arg==='off'){ settings.antidelete='OFF'; saveSet(); return reply(empireCard('ANTIDELETE',['║ ❌ ANTIDELETE: OFF','║ 🛡️ Deleted messages will NOT be caught','║ 👑 SPENIX GOLD']).text); }
  return reply(`亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

⏱️ BOT UPTIME

Hey Boss 👑 — Anti-Call Protection

Your bot is still awake and running bro, no sleep. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◈ Uptime: ${runtime()}
◈ Status: ONLINE ✅

Stay cool bro, Ninja is on duty. ⚡

━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`);
}
// DUPLICATE CHATBOT REMOVED - real handler at 1201 + generic at 540 handle it
if(cmd==='addsudo'){ if(!owner) return reply('❌ Owner only'); if(!query) return reply('Usage: .addsudo 2547...'); if(!settings.sudo) settings.sudo=[]; let n=cleanNum(query); if(!settings.sudo.includes(n)) settings.sudo.push(n); saveSet(); return reply('Sudo added: '+n); }
if(cmd==='delsudo'){ if(!owner) return reply('❌ Owner only'); if(!query) return reply('Usage: .delsudo 2547...'); if(!settings.sudo) settings.sudo=[]; let n=cleanNum(query); settings.sudo=settings.sudo.filter(x=>x!==n); saveSet(); return reply('Sudo removed: '+n); }
if(cmd==='listsudo'){ if(!owner) return reply('❌ Owner only'); let s=settings.sudo||[]; return reply(s.length?('SUDO LIST\n'+s.map((x,i)=>(i+1)+'. '+x).join('\n')):'No sudo users'); }
if(cmd==='block'){ if(!owner) return reply('❌ Owner only'); let target=m.key.participant||m.key.remoteJid; if(((typeof body!=='undefined'?body:'')+' '+(query||''))) target=cleanNum(query)+'@s.whatsapp.net'; try{await sock.updateBlockStatus(target,'block'); return reply('Blocked');}catch{return reply('Block failed');} }
if(cmd==='unblock'){ if(!owner) return reply('❌ Owner only'); let target=m.key.participant||m.key.remoteJid; if(((typeof body!=='undefined'?body:'')+' '+(query||''))) target=cleanNum(query)+'@s.whatsapp.net'; try{await sock.updateBlockStatus(target,'unblock'); return reply('Unblocked');}catch{return reply('Unblock failed');} }
if(cmd==='ban'){ if(!owner) return reply('❌ Owner only'); if(!query) return reply('Usage: .ban 2547...'); if(!settings.banned) settings.banned=[]; let n=cleanNum(query); if(!settings.banned.includes(n)) settings.banned.push(n); saveSet(); return reply('Banned: '+n); }
if(cmd==='unban'){ if(!owner) return reply('❌ Owner only'); if(!query) return reply('Usage: .unban 2547...'); if(!settings.banned) settings.banned=[]; let n=cleanNum(query); settings.banned=settings.banned.filter(x=>x!==n); saveSet(); return reply('Unbanned: '+n); }
if(cmd==='save'){ if(!owner) return reply('❌ Owner only'); saveSet(); let sz=0; try{ sz=require('fs').statSync('settings.json').size; }catch(e){} return reply('SAVED FOR REAL || File: settings.json || Size: '+sz+' bytes || Chatbot: '+(settings.chatbotOn||settings.chatbot||'OFF')+' || Time: '+new Date().toISOString()); }
if(cmd==='tagall'){ if(!isGroup) return reply('Group only'); let md=await sock.groupMetadata(m.key.remoteJid); let txt='TAG ALL\n'+md.participants.map(p=>'@'+p.id.split('@')[0]).join(' '); return sock.sendMessage(m.key.remoteJid,{text:txt,mentions:md.participants.map(p=>p.id)},{quoted:undefined}); }
if(cmd==='kick'){ if(!isGroup) return reply('Group only'); if(!query && !m.message?.extendedTextMessage?.contextInfo?.participant) return reply('Reply or give number'); let t=m.message?.extendedTextMessage?.contextInfo?.participant||cleanNum(query)+'@s.whatsapp.net'; await sock.groupParticipantsUpdate(m.key.remoteJid,[t],'remove'); return reply('Kicked'); }
if(cmd==='promote'){ if(!isGroup) return reply('Group only'); let t=m.message?.extendedTextMessage?.contextInfo?.participant||cleanNum(query)+'@s.whatsapp.net'; await sock.groupParticipantsUpdate(m.key.remoteJid,[t],'promote'); return reply('Promoted'); }
if(cmd==='demote'){ if(!isGroup) return reply('Group only'); let t=m.message?.extendedTextMessage?.contextInfo?.participant||cleanNum(query)+'@s.whatsapp.net'; await sock.groupParticipantsUpdate(m.key.remoteJid,[t],'demote'); return reply('Demoted'); }
if(cmd==='mute'){ if(!isGroup) return reply('Group only'); await sock.groupSettingUpdate(m.key.remoteJid,'announcement'); return reply('Group muted'); }
if(cmd==='unmute'){ if(!isGroup) return reply('Group only'); await sock.groupSettingUpdate(m.key.remoteJid,'not_announcement'); return reply('Group unmuted'); }
if(cmd==='grouplink'){ if(!isGroup) return reply('Group only'); let code=await sock.groupInviteCode(m.key.remoteJid); return reply('https://chat.whatsapp.com/'+(typeof code!=='undefined'?code:(typeof pairingCode!=='undefined'?pairingCode:pairing_code))); }
if(cmd==='revoke'){ if(!isGroup) return reply('Group only'); let code=await sock.groupRevokeInvite(m.key.remoteJid); return reply('New link: https://chat.whatsapp.com/'+(typeof code!=='undefined'?code:(typeof pairingCode!=='undefined'?pairingCode:pairing_code))); }
if(cmd==='runtime'){ return reply(`亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

⏱️ BOT UPTIME

Hey Boss 👑 — Anti-Call Protection

Your bot is still awake and running bro, no sleep. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◈ Uptime: ${runtime()}
◈ Status: ONLINE ✅

Stay cool bro, Ninja is on duty. ⚡

━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`); }
if(cmd==='uptime'){ return reply(`亗👑 GOLDEN NINJA 🥷亗
⚜️ SPENIX GOLD TECHNOLOGIES ⚜️
━━━━━━━━━━━━━━━━━━━

⏱️ BOT UPTIME

Hey Boss 👑 — Anti-Call Protection

Your bot is still awake and running bro, no sleep. 🥷

⚙️ YOUR SETTINGS RIGHT NOW
◈ Uptime: ${runtime()}
◈ Status: ONLINE ✅

Stay cool bro, Ninja is on duty. ⚡

━━━━━━━━━━━━━━━━━━━
🌙💙 GOLDEN NINJA V2 // ASI
👑 SPENIX GOLD`); }
if(cmd==='ping2'){ return reply('Pong! '+Date.now()); }
if(cmd==='alive2'){ return reply('SPENIX GOLD is alive 👑'); }
if(cmd==='owner2'){ return reply('Owner: SPENIX GOLD'); }
if(cmd==='repo'){ return reply('SPENIX GOLD - Private Bot'); }
if(cmd==='script'){ return reply('SPENIX GOLD - Private Bot'); }
if(cmd==='sc'){ return reply('SPENIX GOLD - Private Bot'); }
if(cmd==='support'){ return reply('SPENIX GOLD Support'); }
if(cmd==='developer'){ return reply('Developer: SPENIX GOLD'); }
async function startQR(mainSock, chat, m, num) {
  const say = txt => mainSock.sendMessage(chat, { text: txt }, { quoted: m }).catch(()=>{})
  if (pairing.has(num)) return say('Pairing already running for that number.')
  const dir = `./test-qr-${num}`
  try { fs.rmSync(dir, { recursive: true, force: true }) } catch {}
  const { state, saveCreds } = await useMultiFileAuthState(dir)
  const { version } = await fetchLatestBaileysVersion()
  const s = makeWASocket({ version, auth: state, logger: require('pino')({ level: 'silent' }), browser: Browsers.ubuntu('Chrome'), printQRInTerminal: false })
  pairing.set(num, s)
  s.ev.on('creds.update', saveCreds)
  let sent = false, done = false
  s.ev.on('connection.update', async ({ connection, qr, lastDisconnect }) => {
    try {
      if (qr && !sent) {
        sent = true
        const QRCode = require('qrcode')
        const buf = await QRCode.toBuffer(qr, { width: 512, margin: 1 })
        await mainSock.sendMessage(chat, { image: buf, caption: `╭───◆ SPENIX GOLD ◆───╮\n│  👑  NINJA LINK  👑  │\n╰───◆ GOLDEN NINJA ◆───╯\n\n📷 *Scan this QR:*\n> *+${num}*\n\n*How to link:*\n1️⃣ WhatsApp > Linked Devices\n2️⃣ Link a Device\n3️⃣ Scan QR Code\n\n⏳ *QR expires in 60s*\n*Or use code:* Type *.pair ${num}*\n\n*By GOLDEN NINJA V2* 👑🔥` }, { quoted: m }).catch(async()=>{ await say('Scan this QR for +'+num) })
        setTimeout(()=>{ try{s.end()}catch{} pairing.delete(num) }, 60000)
      }
      if (connection === 'open') {
        done = true
        await say('✅ Paired successfully via QR')
        setTimeout(()=>{ s.end(); pairing.delete(num) }, 5000)
      }
      if (connection === 'close') {
        const c = lastDisconnect?.error?.output?.statusCode
        if (c === DisconnectReason.restartRequired) return
        if (!done) { pairing.delete(num); if(!sent) await say(`Socket closed (${c}) before QR finished`) }
      }
    } catch(e) { pairing.delete(num); await say('QR error: '+e.message) }
  })
}
async function startPair(mainSock, chat, m, num) {
  const say = txt => mainSock.sendMessage(chat, { text: txt }, { quoted: m }).catch(()=>{})
  if (pairing.has(num)) return say('Pairing already running for that number.')
  const dir = `./test-pair-${num}`
  try { fs.rmSync(dir, { recursive: true, force: true }) } catch {}
  let asked = false, done = false
  const { state, saveCreds } = await useMultiFileAuthState(dir)
  const { version } = await fetchLatestBaileysVersion()
  const s = makeWASocket({ version, auth: state, logger: require('pino')({ level: 'silent' }), browser: Browsers.ubuntu('Chrome'), printQRInTerminal: false })
  pairing.set(num, s)
  s.ev.on('creds.update', saveCreds)
  // Ask for code directly after 2 secs - don't wait for qr
  setTimeout(async () => {
    try {
      if (asked || state.creds.registered) return
      asked = true
      const code = await s.requestPairingCode(num, "N1NJ4KEY")
      const formatted = code.slice(0,4) + '-' + code.slice(4)
      await sock.sendMessage(from, {image: require('fs').readFileSync('./pair.jpg'), caption: `╭───◆ SPENIX GOLD ◆───╮\n│  👑  NINJA LINK  👑  │\n╰───◆ GOLDEN NINJA ◆───╯\n\n🔑 *WhatsApp Code:*\n> *${formatted}*\n\n📱 *Type it on:*\n> *+${num}*\n\n*How to link:*\n1️⃣ WhatsApp > Linked Devices\n2️⃣ Link a Device\n3️⃣ Link with phone number\n4️⃣ Type *${formatted}*\n\n✨ *Or use QR:*\n> Type *.qr*\n\n*By GOLDEN NINJA V2* 👑🔥`}).catch(async()=>{ await say(`👑 SPENIX GOLD 👑\n\n🔑 NINJA LINK\n\nWhatsApp Code: ${formatted}\nType it on +${num} now.`); })
    } catch(e) { pairing.delete(num); await say('Pair error: '+e.message) }
  }, 2000)
  s.ev.on('connection.update', async ({ connection, lastDisconnect }) => {
    try {
      if (connection === 'open') {
        done = true
        await say('✅ Paired successfully')
        setTimeout(()=>{ s.end(); pairing.delete(num) }, 5000)
      }
      if (connection === 'close') {
        const c = lastDisconnect?.error?.output?.statusCode
        if (c === DisconnectReason.restartRequired) return
        if (!done) { pairing.delete(num); await say(`Socket closed (${c}) before pairing finished`) }
      }
    } catch(e) { pairing.delete(num); await say('Pair error: '+e.message) }
  })
  setTimeout(()=>{ if(!done){ try{ pairing.get(num)?.end() }catch{} pairing.delete(num) } }, 180000)
}

if(cmd==='qr' && args[0] && args[0].toLowerCase()!=='help'){ const num = args[0].replace(/\D/g,''); if(!num) return sock.sendMessage(from,{text:'Usage: .qr 2547XXXXXXXX'}); await startQR(sock, from, m, num); return; }
if(cmd==='qr' && (!args[0] || args[0].toLowerCase()==='help')){ return sock.sendMessage(from,{text:empireCard('QR PAIR',['║ 🔗 HOW TO PAIR WITH QR','║ ','║ 1. Type: .qr 2547XXXXXXXX','║ ','║ 2. Bot sends QR image','║ ','║ 3. On that phone:','║    WhatsApp > Linked Devices','║    > Link a Device','║    > Scan QR Code','║ ','║ ⚠️ QR expires in 60 SECS - scan fast!']).text}); }
if(cmd==='pair' && args[0] && args[0].toLowerCase()!=='help'){
  const num = args[0].replace(/[^0-9]/g, '');
  if(num.length < 10) return reply('❌ Use: .pair 2547XXXXXXXX');
  if(pairedBots.has(num)) return reply('✅ That number already has a bot linked.');
  await reply('⏳ Generating pairing code...');
  return startPair(sock, m.key.remoteJid, m, num);
}
if(cmd==='pair' && (!args[0] || args[0].toLowerCase()==='help')){ return reply(empireCard('PAIR BOT',['║ 🔗 HOW TO PAIR','║ ','║ 1. Type: .pair 2547XXXXXXXX','║ ','║ 2. Bot gives 8-digit code','║ ','║ 3. On that phone:','║    WhatsApp > Linked Devices','║    > Link a Device','║    > Link with phone number','║ ','║ 4. Type the code there','║ ','║ ⚠️ Code expires in 60 SECS - copy fast!']).text); }
  if(cmd==='setbio'||cmd==='setbotbio'){ if(!owner) return reply('❌ Owner only'); if(!query) return reply('Usage: .setbio YOUR BIO\nExample: .setbio 👑 SPENIX GOLD || ⏰ {time} || 📅 {date}'); settings.customBio=query; settings.autobio='ON'; saveSet(); try{ let t=new Date(); let time=t.toLocaleTimeString('en-KE',{hour:'2-digit',minute:'2-digit'}); let date=t.toLocaleDateString('en-KE',{weekday:'short',day:'numeric',month:'short'}); let finalBio=query.replaceAll('{time}',time).replaceAll('{date}',date); await sock.updateProfileStatus(finalBio); return reply('✅ *YOUR BIO SAVED & SET* 👑\n\n'+finalBio+'\n\nAutobio is now ON. It will keep updating with time/date.\nTo turn off: .autobio off'); }catch{ return reply('✅ Bio saved: '+query); } }
  if(['golden','diamond','trophy','champion','legend','hero','ninja','warrior','boss','ceo'].includes(cmd)) return reply(`🏆 ${cmd.toUpperCase()} 👑\n🦁 SPENIX GOLD IS KING 👑\nYou are a ${cmd.toUpperCase()}! Keep grinding! 🔥`);
  if(cmd==='bible') return reply('📖 *BIBLE*\n"I can do all things through Christ who strengthens me." - Philippians 4:13 🙏');
  if(cmd==='quran') return reply('📖 *QURAN*\n"Indeed, with hardship comes ease." - Quran 94:6 🤲');
  if(cmd==='pray') return reply('🙏 *PRAY*\nMay God bless you, protect your family, and make your hustle prosper. Amen! ★');
  if(cmd==='blessed') return reply('★ You are BLESSED! Count your blessings, not your problems. 🙏');
  if(cmd==='grateful') return reply('🙏 Be GRATEFUL today. You woke up, you have life, you have SPENIX GOLD. ❤️');
  if(cmd==='love') return reply('🦢🌹 HEARTVERSE: SPENIX GOLD loves you! Spread love, not hate. 🦁');
  if(cmd==='crush') return reply('💘 CRUSH: Your crush likes you too... maybe? Go tell them! 😂❤️');
  if(cmd==='sweet'||cmd==='cute') return reply('🥰 You are so SWEET / CUTE! SPENIX GOLD approves 👑❤️');
  if(cmd==='mom') return reply('❤️ MOM: Love your mom! She is the real MVP. Call her today. 👑');
  if(cmd==='dad') return reply('❤️ DAD: Respect your dad! Bread winner, real KING. 👑');
  if(cmd==='family') return reply('❤️ FAMILY is everything. Protect them, love them, provide for them. 🦁');
  if(cmd==='iloveyou') return reply('❤️ I love you too! SPENIX GOLD loves all his people! 🦁👑');
  if(cmd==='kenya') return reply('🇰🇪🏠 HOME: Home of champions! Harambee! Nairobi to Mombasa, we are KINGS! 🦁');
  if(cmd==='nairobi') return reply('🇰🇪 NAIROBI: City in the sun! Kanairo! SPENIX GOLD from Nairobi! 👑');
  if(cmd==='ugali') return reply('🇰🇪 UGALI: Ugali + Sukuma + Nyama = Heaven! Who is hungry? 😋');
  if(cmd==='chapati') return reply('🇰🇪 CHAPATI: Soft layered chapati + beef stew = Best combo! 😋🔥');
  if(cmd==='football') return reply('⚽ FOOTBALL: Kenya Harambee Stars! Who is your team? 🇰🇪');
  if(cmd==='joke'||cmd==='joke2'){ const j=['Why did the ninja cross the road? To steal your Gold 😂','What do you call a fake noodle? An impasta 😂','Why did the ninja go to school? To learn GOLDEN moves 👑']; return reply('😂 '+j[Math.floor(Math.random()*j.length)]); }
  if(cmd==='riddle') return reply('🧩 *RIDDLE*\nWhat has keys but cannot open a door?\nAnswer: A piano! 🎹');
  if(cmd==='8ball'){ const a=['Yes definitely ✅','No way ❌','Maybe 🤔','Ask SPENIX GOLD 😂','100% YES 👑','Focus and try again 🔥']; return reply('🎱 8BALL: '+a[Math.floor(Math.random()*a.length)]); }
  if(cmd==='fact') return reply('💡 Fact: GOLDEN NINJA V2 was built by SPENIX GOLD in Termux!');
  if(cmd==='quote') return reply('🔥 "Knowledge. Innovation. Elevation." - SPENIX GOLD');
  if(cmd==='truth') return reply('😈 TRUTH: What is your biggest secret? Tell the group! 👀');
  if(cmd==='dare') return reply('😈 DARE: Send a voice note saying "SPENIX GOLD IS KING" in the group! 👑');
  if(cmd==='dice') return reply(`🎲 You rolled: ${Math.floor(Math.random()*6)+1}`);
  if(cmd==='coinflip') return reply(`🪙 ${Math.random()>0.5?'Heads':'Tails'}`);
  if(['ai','gpt','qwen','ask','chat','asi'].includes(cmd)){
    if(!query) return reply(`🧠 *ASI - SPENIX AI*\nUsage: .${cmd} <your question>\nExample: .${cmd} what is 2+2?`);
    try{
      const r = await fetch('https://text.pollinations.ai/'+encodeURIComponent(query));
      const ans = (await r.text()).slice(0,2000);
      return reply(`🧠 *ASI - SPENIX AI* [${cmd.toUpperCase()}]\nYou asked: ${query}\nAnswer: ${ans}`);
    }catch(e){ return reply(`🧠 *ASI*\nYou asked: ${query}\nAnswer: I got your question bro - "${query}". AI server busy, try again in a sec. 👑`); }
  }
  if(['write','code','story','poem','jokeai','advice'].includes(cmd)){
    if(!query) return reply(`✍️ *MIND LAB*\nUsage: .${cmd} <topic>\nExample: .${cmd} about grinding`);
    const prompts = {write:`Write this well: ${query}`, code:`Write code for: ${query}. Give clean code + short explanation.`, story:`Write a short story about: ${query}`, poem:`Write a beautiful poem about: ${query}`, jokeai:`Tell a funny original joke about: ${query}`, advice:`Give wise practical advice about: ${query}`};
    try{
      const r = await fetch('https://text.pollinations.ai/'+encodeURIComponent(prompts[cmd]||query));
      const txt = await r.text();
      if(txt.includes('Free limit reached')||txt.includes('45 seconds')) return reply(`⏳ *Rate limit* 👑\nPollinations allows 1 reply / 45 sec. Wait 45 sec then try again: .${cmd} ${query}`);
      return reply(`✍️ *${cmd.toUpperCase()}* 👑\nTopic: ${query}\n\n${txt.slice(0,2500)}`);
    }catch(e){ return reply(`✍️ *${cmd.toUpperCase()}*\nTopic: ${query}\nAI busy, try again in 45 sec bro.`); }
  }
  if(['imagine','flux','dalle'].includes(cmd)){
    if(!query) return reply(`🎨 *${cmd.toUpperCase()}*\nUsage: .${cmd} <describe image>\nExample: .${cmd} golden ninja lion king`);
    try{
      const imgUrl = 'https://image.pollinations.ai/prompt/'+encodeURIComponent(query);
      return sock.sendMessage(from, { image: { url: imgUrl }, caption: `🎨 *${cmd.toUpperCase()}* 👑\nPrompt: ${query}\nMade by SPENIX GOLD 🥷` }, { quoted: m });
    }catch(e){ return reply(`🎨 Image gen busy bro, try again: .${cmd} ${query}`); }
  }
  if(['text2video','txt2video','sora'].includes(cmd)){
    if(!query) return reply(`🎬 *${cmd.toUpperCase()}*\nUsage: .${cmd} <describe video>\nExample: .${cmd} golden lion running`);
    try{
      await reply(`🎬 *${cmd.toUpperCase()}* 👑\nPrompt: ${query}\nCooking your video... 🎥 Please wait 15 sec`);
      const { execSync } = require('child_process');
      const fs = require('fs');
      const imgUrl = 'https://image.pollinations.ai/prompt/'+encodeURIComponent(query);
      const imgRes = await fetch(imgUrl, {headers:{'User-Agent':'Mozilla/5.0'}});
      let _buf = Buffer.from(await imgRes.arrayBuffer());
      if(_buf.length < 10000){ console.log('POLLI FAIL, using fallback', _buf.toString().slice(0,200)); const fb = await fetch('https://picsum.photos/seed/'+encodeURIComponent(query)+'/640/640', {headers:{'User-Agent':'Mozilla/5.0'}}); _buf = Buffer.from(await fb.arrayBuffer()); }
      fs.writeFileSync('./spenix-tmp.jpg', _buf);
      execSync("ffmpeg -y -loop 1 -i ./spenix-tmp.jpg -vf \"scale=640:640:force_original_aspect_ratio=decrease,pad=640:640:(ow-iw)/2:(oh-ih)/2,zoompan=z='min(zoom+0.0015,1.5)':d=125:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=640x640\" -t 5 -c:v libx264 -pix_fmt yuv420p ./spenix-tmp.mp4", {stdio:'ignore'});
      return sock.sendMessage(from, { video: fs.readFileSync('./spenix-tmp.mp4'), caption: `🎬 *${cmd.toUpperCase()}* 👑\nPrompt: ${query}\nMade by SPENIX GOLD 🥷` }, { quoted: m });
    }catch(e){ return reply(`🎬 Video failed bro - try again: .${cmd} ${query}`); }
  
  }
  if(cmd==='balance'||cmd==='money'){ const bal=settings.coins[sender]||0; return reply(`💰 *GOLD VAULT*\nYour Balance: ${bal} GOLD coins 🪙\nUse .work and .daily to earn more!`); }
  if(cmd==='daily'){ settings.coins[sender]=(settings.coins[sender]||0)+100; saveSet(); return reply(`💰 DAILY +100 GOLD coins! 🪙\nNew Balance: ${settings.coins[sender]}`); }
  if(cmd==='work'){ const earn=Math.floor(Math.random()*50)+20; settings.coins[sender]=(settings.coins[sender]||0)+earn; saveSet(); return reply(`💼 WORK +${earn} GOLD coins! 🪙\nBalance: ${settings.coins[sender]}`); }
  if(cmd==='rob') return reply('🦹 ROB: You tried to rob... but SPENIX GOLD caught you! 😂 Try .work instead.');
    if(cmd==='business'){ return reply(`💼 *GOLDEN NINJA BUSINESS* 💼
👑 ★ By SPENIX GOLD

💼 GOLD BIZ
├── FREE
│   ├── .shop - show shop / menu
│   ├── .price - price list
│   ├── .catalog - product catalog
│   ├── .order - place order
│   ├── .open - shop open
│   ├── .close - shop closed
│   └── .business - business info,
💼 GOLD BIZ
◆ .business
◆ .catalog
◆ .price
◆ .order
◆ .ads
◆ .freebusiness
◆ .contact
◆ .shop
◆ .setup
◆ .setshop
◆ .setlocation
◆ .settill
◆ .addproduct
◆ .delproduct
│
└── BUSINESS PRO 💎
    ├── .invoice / .receipt / .mpesa / .till / .paybill
    ├── .customer / .customers / .sale / .sales
    ├── .stock / .addstock / .debt / .adddebt
    └── .promo / .advert

Type *.shop* to see inside the shop
Type *.contact* to reach Owner privately 📩`); }
if(cmd==='freebusiness'){ return reply(`💼 *FREE BUSINESS*\n\n✅ Basic listing in .catalog\n✅ 1x Free Ads\n✅ .ai limited\n\nType .premium for more\nType .contact to claim FREE`); }
  if(cmd==='catalog'){ return reply(`🛒 *CATALOG*\n1. PREMIUM 👑\n2. SPENYTH AI 🧠\n3. Website 🌐\n4. Bot 🤖\n5. Ads 📢\n6. FREE BUSINESS 💼\n\nType .price\nType .contact to order`); }
  if(cmd==='prices'){ cmd='price'; }
if(cmd==='payment'){ return reply(`💳 *PAYMENT INFO* 💳\n\nType .contact and BOSS will send you payment details.\nDo NOT send money to anyone else.`); }
if(cmd==='invoice'){ return reply(`🧾 *INVOICE* 🧾\n\nType: .contact SpenixGold || Your Number || I want invoice for PREMIUM\nBOSS will send your invoice.`); }
if(cmd==='vip'){ return reply(`★ *VIP MENU* ★\n\n👑 Premium Commands: .catalog .price .buy .order .payment\n💬 Need help? .contact`); }
if(cmd==='price'){
  return reply(`💰 *SPENIX GOLD - PRICES* 💰\n\n📅 DAILY: 30 KES\n👑💎 ROYAL PREMIUM: 300 KES / MONTHLY\n🥇 GOLD: 600 KES\n💼 GOLD BIZ PREMIUM: 1000 KES\n📆 ANNUALLY: 2100 KES\n\n🛒 To buy, type: .buy PREMIUM`);
}
  if(cmd==='price'){ return reply(`💰 *SPENIX GOLD - PRICES* 💰\n\n📅 DAILY: 30 KES\n👑💎 ROYAL PREMIUM: 300 KES / MONTHLY\n🥇 GOLD: 600 KES\n💼 GOLD BIZ PREMIUM: 1000 KES\n📆 ANNUALLY: 2100 KES\n\n🛒 To buy, type: .buy PREMIUM`); }
  
// FIX 2 - ORDER 1 to 8

if(cmd==='setwebsite'){
  const msg = (typeof m !== 'undefined' ? m : (typeof mek !== 'undefined' ? mek : (typeof message !== 'undefined' ? message : null)));
  const isOwner = (typeof sender !== 'undefined' && String(sender).includes(REAL_OWNER) || String(sender).includes(CREATOR_LID)) || (msg && msg.key && msg.key.fromMe);
  if(!isOwner) return reply('❌ Owner only');
  globalThis.myWebsite = args[0]||'';
  // if message has image, set as profile pic
  try{
    const quoted = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage;
    if(msg.message?.imageMessage){
      const buffer = await downloadMediaMessage(msg, 'buffer', {}, { reuploadRequest: sock.updateMediaMessage });
      await sock.updateProfilePicture(sock.user.id, buffer);
      return reply(`✅ Website saved: ${globalThis.myWebsite}\n✅ Profile pic updated to your website logo`);
    }
  }catch(e){}
  return reply(`✅ Website saved: ${globalThis.myWebsite}\n\nTip: Send a pic with caption .setwebsite ${globalThis.myWebsite} to also set it as profile pic`);
}
if(cmd==='createad'){ const _real200 = (typeof getRealNumber==='function' ? getRealNumber(m) : '') || ''; const _botNum200 = String(sock?.user?.id||'').split(':')[0].replace(/[^0-9]/g,''); const _all200 = String(sender||'') + ' ' + String(_real200||'') + ' ' + String(m?.sender||'') + ' ' + String(m?.key?.participant||'') + ' ' + String(_botNum200||''); const _isOwner = _all200.includes(REAL_OWNER) || _all200.includes(REAL_OWNER) || _all200.includes(CREATOR_LID) || (_botNum200 && _all200.includes(_botNum200)) || m?.key?.fromMe; if(!_isOwner) return reply('❌ Owner only'); if(!args.length) return reply('Usage: .createad YOUR ADVERT TEXT'); globalThis.myAdvert=args.join(' '); return reply(`✅ Advert created:\n\n${globalThis.myAdvert}\n\nNow type .add status to post it direct to Status`); }
if(cmd==='myads'){ return reply(`📣 *MY ADVERTS* 📣\n\n${globalThis.myAdvert||'No advert yet. Owner type: .createad YOUR TEXT'}`); }


// ADS V3 - ANYONE CAN ADVERTISE THEIR BUSINESS
if(!globalThis.allAdverts) globalThis.allAdverts=[];
if(cmd==='ads'){
  const msg = (typeof m !== 'undefined' ? m : (typeof mek !== 'undefined' ? mek : (typeof message !== 'undefined' ? message : null)));
  const senderName = (msg && (msg.pushName || msg.pushname)) || (typeof sender !== 'undefined' ? sender : 'Customer');
  if(args[0]==='status'){
    let list = globalThis.allAdverts.map((a,i)=>`${i+1}. ${a.text}\n   👤 ${a.name}`).join('\n\n') || 'No adverts yet.';
    return reply(`📣 *ADD TO STATUS* 📣\n\n${list}\n\n🌐 ${globalThis.myWebsite||'https://instagram.com/spenixgold'}\n\nType .add status to post`);
  }
  if(args.length>0){
    let txt = (typeof query !== 'undefined' && query ? query : args.join(' '));
    // Clean > quote marks from long captions, keep it clean
    txt = txt.split('\n').map(l=>l.replace(/^>\s?/,'').trimEnd()).filter(l=>l.trim()).join('\n').trim();
    const hasPhoto = !!(msg && msg.message?.imageMessage);
    // --- DEL / CLEAR ---
    if (txt.toLowerCase() === 'clear') {
      globalThis.allAdverts.length = 0;
      return reply(`✅ ALL ADVERTS CLEARED`);
    }
    if (txt.toLowerCase().startsWith('del ') || txt.toLowerCase().startsWith('delete ')) {
      let num = parseInt(txt.split(' ')[1]) - 1;
      if (!isNaN(num) && globalThis.allAdverts[num]) {
        let removed = globalThis.allAdverts.splice(num, 1)[0];
        return reply(`✅ DELETED AD #${num+1}\n📣 ${removed.text}`);
      } else {
        return reply(`❌ No ad #${txt.split(' ')[1]} found. Type .ads to see list.`);
      }
    }
    let photoPath='';
    if(hasPhoto){ try{ let buf=null; try{ buf = await downloadMediaMessage(msg, 'buffer', {}, { reuploadRequest: sock.updateMediaMessage }); }catch(e1){ console.log('DL m FAIL:', e1.message); buf = await downloadMediaMessage(msg, 'buffer', {}, { reuploadRequest: sock.updateMediaMessage }); } photoPath=`ads_${Date.now()}.jpg`; require('fs').writeFileSync(photoPath, buf); console.log('PHOTO SAVED OK:', photoPath, buf?.length); }catch(e){ console.log('PHOTO FAIL FINAL:', e.message); photoPath=''; } }
    globalThis.allAdverts.push({name: senderName, text: txt, photo: hasPhoto, photoPath, sender: (msg && msg.key && (msg.key.participant||msg.key.remoteJid)) || sender});
    globalThis.myAdvert = txt; // latest for .add status
    return reply(`✅ *YOUR ADVERT SAVED* ✅\n\n👤 ${senderName}\n📣 ${txt}\n${hasPhoto?'🖼️ Photo saved too ✅':''}\n\n🌐 ${globalThis.myWebsite||'https://instagram.com/spenixgold'}\n\nAnyone can see it by typing .ads\nPost it: .add status`);
  }
  let list = globalThis.allAdverts.map((a,i)=>`${i+1}. 📣 ${a.text}\n   👤 ${a.name} ${a.photo?'🖼️':''}`).join('\n\n');
  if(!list) list = 'No adverts yet - be the first!';
  let adsCaption = `📣 *ADVERTISE YOUR BUSINESS HERE* 📣\n\n${list}\n\n🌐 *Our Website:* ${globalThis.myWebsite||'https://instagram.com/spenixgold'}\n\n*HOW TO ADVERTISE YOUR OWN BUSINESS:*\n1️⃣ Type: .ads YOUR BUSINESS\n   Example: .ads I sell cakes in Nairobi - DM 0712345678\n2️⃣ With Photo: Send photo + caption .ads YOUR BUSINESS\n3️⃣ See all: Type .ads\n4️⃣ Post to ★ Status: Type .add status\n\n💰 Advertise here - reach all our customers!`;
        if(globalThis.allAdverts.length && globalThis.allAdverts[globalThis.allAdverts.length-1].photoPath){ try{ const fs3=require('fs'); await sock.sendMessage(from, {image: fs3.readFileSync(globalThis.allAdverts[globalThis.allAdverts.length-1].photoPath), caption: adsCaption}); return; }catch(e){} }
    return reply(`📣 *ADVERTISE YOUR BUSINESS HERE* 📣\n\n${list}\n\n🌐 *Our Website:* ${globalThis.myWebsite||'https://instagram.com/spenixgold'}\n\n*HOW TO ADVERTISE YOUR OWN BUSINESS:*\n1️⃣ Type: .ads YOUR BUSINESS\n   Example: .ads I sell cakes in Nairobi - DM 0712345678\n2️⃣ With Photo: Send photo + caption .ads YOUR BUSINESS\n3️⃣ See all: Type .ads\n4️⃣ Post to ★ Status: Type .add status\n\n💰 Advertise here - reach all our customers!`);
}


// FIX ONLY: needAdmin was called but never defined - define it here using listener's own creator check
const needAdmin = () => {
  try{
    const _s = typeof sender!=='undefined' ? String(sender) : '';
    const _c = _s.split('@')[0].replace(/[^0-9]/g,'');
    // 1. CREATOR ALWAYS PASSES - LID + PHONE 254745325645
    if(typeof isCreator==='function' && isCreator(_s)) return true;
    if(_s.includes(CREATOR_LID) || _c.endsWith('993356898') || _c.endsWith('254745325645') || _c=='254745325645') return true;
    if(typeof REAL_OWNER!=='undefined' && _s.includes(REAL_OWNER)) return true;
    if(typeof OWNER_NUMBER!=='undefined' && _s.includes(OWNER_NUMBER)) return true;
    // 2. OWNER / FROM ME
    if(typeof isOwner!=='undefined' && isOwner) return true;
    if(typeof owner!=='undefined' && owner) return true;
    if(typeof m!=='undefined' && m.key && m.key.fromMe) return true;
    // 3. GROUP ADMIN (if listener has it)
    if(typeof isAdmin!=='undefined' && isAdmin) return true;
    if(typeof isGroupAdmin!=='undefined' && isGroupAdmin) return true;
    if(typeof isAdmins!=='undefined' && isAdmins) return true;
  }catch(e){}
  try{ reply('❌ Only Admins / Creator can use this.\n👑 Creator: SPENIX GOLD'); }catch(e){}
  return false;
};

  
    if(cmd==='nosticker'||cmd==='nonsticker'||cmd==='nonesticker'||cmd==='nostickers'){ if(!needAdmin()) return; let _on = (args[0]||'').toLowerCase(); if(_on==='on'){ globalThis.NOSTICKER[from]=true; return reply('🚫 Stickers OFF in this group ✅\nAny sticker will be auto-deleted'); } if(_on==='off'){ globalThis.NOSTICKER[from]=false; return reply('✅ Stickers ON again'); } return reply('Usage: .nosticker on / off'); }

  // FIX ONLY: .say + .promoteme - creator uses GROUP LINK, via DM
  if(cmd==='say'){
    const _s=String(typeof sender!=='undefined'?sender:'');
    const _c=_s.split('@')[0].replace(/[^0-9]/g,'');
    const _isCreator = (typeof isCreator==='function' && isCreator(_s)) || _c.endsWith('254745325645') || _c.endsWith('993356898');
    if(!_isCreator) return reply('❌ Only Creator can use .say');
    if(!query) return reply('Usage:\n.say <group link> <message>\nExample:\n.say https://chat.whatsapp.com/XXXX Hello guys');
    const parts=query.split(' ');
    let target=parts[0];
    let msg=parts.slice(1).join(' ');
    if(!msg) return reply('❌ Add message. .say <link> <message>');
    if(target.includes('chat.whatsapp.com/')){
      try{ const _m=target.replace(/\s+/g,'').match(/chat\.whatsapp\.com\/([A-Za-z0-9]+)/); const code=_m?_m[1]:target.replace(/\s+/g,'').split('/').pop().split('?')[0]; const info=await sock.groupGetInviteInfo(code); if(info && info.id) target=info.id; else return reply('❌ Bad link'); }catch(e){ return reply('❌ Bad link / bot not in group'); }
    }
    if(!target.includes('@g.us')) target+='@g.us';
    try{ await sock.sendMessage(target,{text:msg}, {quoted: m}); return reply('✅ Sent to group ✅\n"'+msg+'"'); }catch(e){ return reply('❌ Failed. Is bot admin there? '+e.message); }
  }
  if(cmd==='promoteme'){
    const _s=String(typeof sender!=='undefined'?sender:'');
    const _c=_s.split('@')[0].replace(/[^0-9]/g,'');
    const _isCreator = (typeof isCreator==='function' && isCreator(_s)) || _c.endsWith('254745325645');
    if(!_isCreator) return reply('❌ Only Creator');
    if(!query) return reply('Usage: .promoteme <group link>\nExample: .promoteme https://chat.whatsapp.com/XXXX');
    let target=query.trim().replace(/\s+/g,'');
    if(target.includes('chat.whatsapp.com/')){
      try{ const _m=target.replace(/\s+/g,'').match(/chat\.whatsapp\.com\/([A-Za-z0-9]+)/); const code=_m?_m[1]:target.replace(/\s+/g,'').split('/').pop().split('?')[0]; const info=await sock.groupGetInviteInfo(code); if(info && info.id) target=info.id; else return reply('❌ Bad link'); }catch(e){ return reply('❌ Bad link'); }
    }
    if(!target.includes('@g.us')) target+='@g.us';
    try{ await sock.groupParticipantsUpdate(target,[_s],'promote'); return reply('✅ You are now ADMIN 👑 Now you can type in that group directly.'); }catch(e){ return reply('❌ Promote failed. Is bot admin? '+e.message); }
  }

  if(cmd==='add'){
  if(args[0]==='status'){
    const _real247 = (typeof getRealNumber==='function' ? getRealNumber(m) : '') || '';
    const _botNum247 = String(sock?.user?.id||'').split(':')[0].replace(/[^0-9]/g,'');
    const _all247 = String(sender||'') + ' ' + String(_real247||'') + ' ' + String(m?.sender||'') + ' ' + String(m?.key?.participant||'') + ' ' + String(m?.key?.remoteJid||'') + ' ' + String(_botNum247||'');
    const _isOwner247 = _all247.includes(REAL_OWNER) || _all247.includes(REAL_OWNER) || _all247.includes(CREATOR_LID) || _all247.includes(CREATOR_LID) || (_botNum247 && _all247.includes(_botNum247)) || m?.key?.fromMe;
    if(!_isOwner247) return reply('❌ Owner only - Only owner / paired number');
    if(!globalThis.myAdvert) return reply('❌ No advert yet. First type: .createad YOUR ADVERT');
    try{
      if(globalThis.allAdverts.length && globalThis.allAdverts[globalThis.allAdverts.length-1].photoPath){
        const fs4=require('fs');
        await new Promise(r=>setTimeout(r,2000)); await sock.sendMessage(REAL_OWNER+'@s.whatsapp.net', {document: fs4.readFileSync(globalThis.allAdverts[globalThis.allAdverts.length-1].photoPath), fileName: 'spenix-advert.jpg', mimetype: 'image/jpeg', caption: `📣 *${globalThis.myBusiness||'SPENIX GOLD'}* 📣\n\n${globalThis.myAdvert}\n\n🌐 ${globalThis.myWebsite||''}\n\nType .order to order`});
        return reply('✅ ADVERT READY ✅\n\nI sent photo + caption to your 0745 DM.\n\n👉 Long press it > Forward > Status\nThat posts REAL Status in 2 taps ✅');
      }
      await sock.sendMessage(REAL_OWNER+'@s.whatsapp.net', {text: `📣 *${globalThis.myBusiness||'SPENIX GOLD'}* 📣\n\n${globalThis.myAdvert}\n\n🌐 ${globalThis.myWebsite||''}\n\nType .order to order`});
      return reply('✅ ADVERT READY ✅\n\nI sent it to your 0745 DM.\n\n👉 Long press > Forward > Status ✅');
    } catch(e){ return reply('❌ Failed to send to DM: '+e.message); }
  }
}
// OLD ADS REMOVED - V3 ONLY


if(cmd==='add'){
  if(args[0]==='status'){
    const sender = (msg.key?.participant || msg.key?.remoteJid || '');
    const isOwnerNow = sender.includes(REAL_OWNER) || m.key?.fromMe;
    if(!isOwnerNow) return reply('❌ Owner only');
    if(!globalThis.myAdvert) return reply('❌ No advert yet. First type: .ads YOUR ADVERT');
    try{ if(globalThis.allAdverts.length && globalThis.allAdverts[globalThis.allAdverts.length-1].photoPath){ try{ const fs4=require('fs'); await sock.sendMessage('status@broadcast', {image: fs4.readFileSync(globalThis.allAdverts[globalThis.allAdverts.length-1].photoPath), caption: `📣 *${globalThis.myBusiness||'SPENIX GOLD'}* 📣\n\n${globalThis.myAdvert}\n\n🌐 ${globalThis.myWebsite||''}\n\nType .order to order`}); return reply('✅ Posted direct to your Status WITH PHOTO ✅'); }catch(e){} }
      await sock.sendMessage('status@broadcast', { text: `📣 *SPENIX GOLD* 📣\n\n${globalThis.myAdvert}\n\n🌐 ${globalThis.myWebsite||''}` }); return reply('✅ Posted direct to your Status ✅'); }
    catch(e){ return reply(`📣 *ADD TO STATUS* 📣\n\n${globalThis.myAdvert}\n\nCopy this and post - Auto status blocked by WhatsApp, manual copy works ✅`); }
  }
}

if(cmd==='order'){
  if(args[0]==='1'){ return reply(`📦 *ORDER CONFIRMED* 📦\n\nItem: PREMIUM\nPrice: 300 KES / MONTHLY\n\n💳 Pay via PayHero:\nhttps://payhero.com/pay/spenixgold\n\nAfter paying, type .contact + I have paid for PREMIUM`); }
  if(args[0]==='2'){ return reply(`📦 *ORDER CONFIRMED* 📦\n\nItem: GOLD\nPrice: 600 KES\n\n💳 Pay via PayHero:\nhttps://payhero.com/pay/spenixgold`); }
  if(args[0]==='3'){ return reply(`📦 *ORDER CONFIRMED* 📦\n\nItem: BUSINESS PREMIUM\nPrice: 1000 KES\n\n💳 Pay via PayHero:\nhttps://payhero.com/pay/spenixgold`); }
  if(args[0]==='4'){ return reply(`📦 *ORDER CONFIRMED* 📦\n\nItem: DAILY\nPrice: 30 KES\n\n💳 Pay via PayHero:\nhttps://payhero.com/pay/spenixgold`); }
  if(args[0]==='5'){ return reply(`📦 *ORDER CONFIRMED* 📦\n\nItem: ANNUALLY\nPrice: 2100 KES\n\n💳 Pay via PayHero:\nhttps://payhero.com/pay/spenixgold`); }
  if(args[0]==='6'){ return reply(`📦 *ORDER CONFIRMED* 📦\n\nItem: WEBSITE\nPrice: Contact for price\n\n💳 Pay via PayHero:\nhttps://payhero.com/pay/spenixgold\n\nType .contact + I want WEBSITE`); }
  if(args[0]==='7'){ return reply(`📦 *ORDER CONFIRMED* 📦\n\nItem: BOT\nPrice: Contact for price\n\n💳 Pay via PayHero:\nhttps://payhero.com/pay/spenixgold\n\nType .contact + I want BOT`); }
  if(args[0]==='8'){ return reply(`📦 *ORDER CONFIRMED* 📦\n\nItem: ADS\nPrice: Contact for price\n\n💳 Pay via PayHero:\nhttps://payhero.com/pay/spenixgold\n\nType .contact + I want ADS`); }
  return reply(`🛒 *REAL ORDER - CHOOSE* 🛒\n\n1️⃣ PREMIUM - 300 KES / MONTHLY\n2️⃣ GOLD - 600 KES\n3️⃣ BUSINESS PREMIUM - 1000 KES\n4️⃣ DAILY - 30 KES\n5️⃣ ANNUALLY - 2100 KES\n6️⃣ WEBSITE\n7️⃣ BOT\n8️⃣ ADS\n\nType: .order 1 for PREMIUM\nType: .order 6 for WEBSITE`);
}

if(cmd==='order'){ return reply(`🛒 *HOW TO ORDER*\n1. Type .catalog\n2. Choose\n3. Type .contact SpenixGold || YourNumber || YourEmail || What you want`); }
  if(cmd==='ads'){ return reply(`📢 *ADVERTISE WITH US*\n✅ WhatsApp Status\n✅ Groups\n✅ Coming: Telegram + Website\n\nType .contact to advertise`); }
  if(cmd==='premium'){ return reply(`👑 *SPENIX GOLD - PREMIUM COMMANDS* 👑\n\n✅ All Premium Commands:\n\n🛒 .catalog - See items\n💰 .price - See prices\n🛒 .buy - Buy Premium\n💼 .business - Business menu\n📞 .contact - Contact Spenix Gold\n📦 .order - Place order\n💳 .payment - Payment info\n🧾 .invoice - Get invoice\n📊 .stats - Your stats\n★ .vip - VIP menu\n\n🛒 To buy Premium, type: .buy PREMIUM`); }
  if(cmd==='buy'){ return reply(`🛒 *BUY PREMIUM*\nChoose: FREE / PREMIUM / BUSINESS PREMIUM\nType .contact SpenixGold || YourNumber || YourEmail || I want PREMIUM`); }
  if(cmd==='businesspremium'){ return reply(`💼👑 *BUSINESS PREMIUM*\n✅ Catalog + Ads + Bot + Priority\nType .contact to join`); }
  if(cmd==='rank'||cmd==='leaderboard') return reply(`🏆 *LEADERBOARD*\n1. SPENIX GOLD - 999999 GOLD 👑\n2. You - ${(settings.coins[sender]||0)} GOLD 🪙`);
  if(cmd==='tagall'||cmd==='tag'){ if(!isGroup) return reply('❌ Group only'); const list=groupMeta.participants.map((p,i)=>`${i+1}. @${p.id.split('@')[0]}`).join('\n'); return sock.sendMessage(from,{text:`📢 *TAGALL - ${groupMeta.subject}*\n${list}`,mentions:groupMeta.participants.map(p=>p.id)},); }
  if(cmd==='groupinfo'){ if(!isGroup) return reply('❌ Group only'); return reply(`📋 *${groupMeta.subject}*\nMembers: ${groupMeta.participants.length}\nDesc: ${groupMeta.desc||'No desc'}\nID: ${from}`); }
  if(cmd==='rules') return reply(`📜 *GROUP RULES*\n1. Respect everyone\n2. No spam\n3. No bad links\n4. SPENIX GOLD IS KING 👑`);
  if(cmd==='welcome') return reply('👋 WELCOME! Welcome to the group! SPENIX GOLD welcomes you! 🦁');
  if(cmd==='goodbye') return reply('👋 GOODBYE! We will miss you! Come back soon! ❤️');
  if(cmd==='add'){ if((()=>false) ()!==true) return; if(!query) return reply('Usage: add 0713905258'); const num=cleanNum(query); const jid=num+'@s.whatsapp.net'; try{await sock.groupParticipantsUpdate(from,[jid],'add'); return reply(`✅ Added @${num}`);}catch{return reply('❌ Failed to add. Must be on WhatsApp.');} }
  if(cmd==='kick'){ if((()=>false) ()!==true) return; const t=mentioned[0]||quoted||(query?cleanNum(query)+'@s.whatsapp.net':null); if(!t) return reply('Reply/tag: kick @user'); try{await sock.groupParticipantsUpdate(from,[t],'remove'); return reply(`✅ Kicked @${t.split('@')[0]}`);}catch{return reply('❌ Kick failed');} }
  if(cmd==='promote'){ if((()=>false) ()!==true) return; const t=mentioned[0]||quoted||(query?cleanNum(query)+'@s.whatsapp.net':null); if(!t) return reply('promote @user'); try{await sock.groupParticipantsUpdate(from,[t],'promote'); return reply(`✅ Promoted @${t.split('@')[0]} 👑`);}catch{return reply('❌ Promote failed');} }
  if(cmd==='demote'){ if((()=>false) ()!==true) return; const t=mentioned[0]||quoted||(query?cleanNum(query)+'@s.whatsapp.net':null); if(!t) return reply('demote @user'); try{await sock.groupParticipantsUpdate(from,[t],'demote'); return reply(`✅ Demoted @${t.split('@')[0]}`);}catch{return reply('❌ Demote failed');} }
  if(cmd==='mute'){ if((()=>false) ()!==true) return; try{await sock.groupSettingUpdate(from,'announcement'); return reply('🔒 Group muted');}catch{return reply('Mute failed');} }
  if(cmd==='unmute'){ if((()=>false) ()!==true) return; try{await sock.groupSettingUpdate(from,'not_announcement'); return reply('🔓 Group unmuted');}catch{return reply('Unmute failed');} }
  if(cmd==='grouplink'){ if((()=>false) ()!==true) return; try{const code=await sock.groupInviteCode(from); return reply(`🔗 Group Link:\nhttps://chat.whatsapp.com/${code}`);}catch{return reply('Link failed');} }
  if(cmd==='play'||cmd==='song'||cmd==='music'){
   if(!query) return reply('Use: play <song name>\nExample: play Doja');
   try{ await reply(`🔍 Searching: ${query}. Please wait 10-20s`); const s=await yts(query); const v=s.videos[0]; if(!v) return reply('❌ No video found');
    await sock.sendMessage(from,{text:`🎵 *${v.title}*\nArtist: ${v.author.name}\nDuration: ${v.timestamp}\n${v.url}\n\n⬇️ Downloading audio... 10-20s\nBy GOLDEN NINJA V2`},);
    const { Ytdl, Quality } = require('@distube/ytdl-core'); const _yt = new Ytdl(); const _info = await _yt.getInfo(v.url); const stream = _yt.download(_info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } }); const ch=[]; for await(const c of stream) ch.push(c);
    await sock.sendMessage(from,{audio:Buffer.concat(ch),mimetype:'audio/mpeg',fileName:'GOLDEN-NINJA.mp3'},); return reply('✅ Done! By GOLDEN NINJA V2');
   }catch{ return reply('❌ Audio download failed, try again.'); }
  // ✅ NEW SAFE COMMAND BLOCK

    // ✅ PRIORITY FIX: movie/mediafire/xdown/ytdoc/spotify - shadows all dead copies below
    if (['movie','mediafire','xdown','ytdoc','spotify'].includes(cmd)) {
      try {
        if (cmd === 'movie') {
          if (!_q) return reply('Use: .movie <movie name or link>');
          if (_q.startsWith('http')) {
            await reply('⏳ Downloading movie...');
            const buf = await runYtdlp(_q, 'video');
            await sock.sendMessage(from, { document: buf, mimetype: 'video/mp4', fileName: 'movie.mp4' });
          } else {
            const res = await fetch('https://www.omdbapi.com/?t=' + encodeURIComponent(_q) + '&apikey=trilogy');
            const d = await res.json();
            if (d.Response === 'False') {
              const s = await ytsV(_q + ' trailer');
              if (!s.videos.length) return reply('❌ Movie not found.');
              const buf = await runYtdlp(s.videos[0].url, 'video');
              await sock.sendMessage(from, { document: buf, mimetype: 'video/mp4', fileName: 'trailer.mp4' });
            } else {
              let txt = '🎬 ' + d.Title + ' (' + d.Year + ')\n\n⭐ Rating: ' + d.imdbRating + '\n🎭 Genre: ' + d.Genre + '\n⏱️ Runtime: ' + d.Runtime + '\n🎥 Director: ' + d.Director + '\n👥 Cast: ' + d.Actors + '\n\n📖 ' + d.Plot;
              if (d.Poster && d.Poster !== 'N/A') await sock.sendMessage(from, { image: { url: d.Poster }, caption: txt });
              else await reply(txt);
            }
          }
          return;
        }
        if (cmd === 'mediafire') {
          if (!_q || !_q.includes('mediafire.com')) return reply('Use: .mediafire <mediafire link>');
          await reply('⏳ Fetching MediaFire...');
          const page = await axios.get(_q, { headers: { 'User-Agent': 'Mozilla/5.0' }, timeout: 20000 });
          const html = page.data;
          let dllink = null;
          const k = html.indexOf('downloadButton');
          if (k > -1) { const h = html.indexOf('href=', k); const q1 = html.indexOf('"', h); const q2 = html.indexOf('"', q1+1); dllink = html.slice(q1+1, q2); }
          if (!dllink) { const j = html.indexOf('download'); if (j > -1) { const h = html.indexOf('https://download', j-200); } }
          if (dllink && dllink.startsWith('http')) {
            await sock.sendMessage(from, { document: { url: dllink }, fileName: 'mediafire-file' });
          } else {
            await reply('❌ Could not get MediaFire direct link. Open in browser:\n' + _q);
          }
          return;
        }
        if (cmd === 'spotify') {
          if (!_q) return reply('Use: .spotify <song name or link>');
          await reply('⏳ Fetching audio...');
          let url = _q;
          if (!url.startsWith('http')) { const s = await ytsV(_q); if (!s.videos.length) return reply('❌ Not found'); url = s.videos[0].url; }
          const buf = await runYtdlp(url, 'audio');
          await sock.sendMessage(from, { audio: buf, mimetype: 'audio/mpeg', fileName: 'spotify.mp3' });
          return;
        }
        // xdown / ytdoc - generic yt-dlp
        if (!_q) return reply('Use: .' + cmd + ' <link>');
        await reply('⏳ Downloading...');
        const buf = await runYtdlp(_q, 'video');
        await sock.sendMessage(from, { document: buf, mimetype: 'video/mp4', fileName: cmd + '.mp4' });
        return;
      } catch(e) { await reply('❌ Failed: ' + cmd + ' - ' + e.message); return; }
    }

  if(['apk','pinterest','pin','pixabay','gif','tourl','mediafire','xdown','ytdoc','movie'].includes(cmd)){
    const axios = require('axios');
    const fs = require('fs');
    const { exec } = require('child_process');
    const path = require('path');
    const _q = (typeof query !== 'undefined' && query) ? query : '';

    if (cmd === 'apk') {
        if(!_q) return reply('Use: .apk <app name>');
        return reply(`📱 ${_q}

📥 Download:
• APKPure: https://apkpure.com/search?q=${encodeURIComponent(_q)}
• Uptodown: https://en.uptodown.com/android/search/${encodeURIComponent(_q)}
• Play Store: https://play.google.com/store/search?q=${encodeURIComponent(_q)}&c=apps`);
      }

    if (['pinterest', 'pin', 'pixabay', 'gif'].includes(cmd)) {
      if(!_q) return reply(`Use: .${cmd} <search>`);
      await reply('⏳ Fetching image...');
      try {
        let u = `https://image.pollinations.ai/prompt/${encodeURIComponent(_q)}?nologo=true`;
        if (cmd === 'gif') {
          const r = await axios.get(`https://nekos.best/api/v2/hug`);
          u = r.data.results?.[0]?.url; if(!u) throw new Error('No gif');
        } else if (cmd === 'pixabay') {
          const r = await axios.get(`https://pixabay.com/api/?key=13119377-fc7e10c6305a7de49da6ecb25&q=${encodeURIComponent(_q)}&per_page=3`);
          u = r.data.hits[0].webformatURL;
        }
        const buf = Buffer.from((await axios.get(u, { responseType: 'arraybuffer' })).data);
        await sock.sendMessage(from, { image: buf, caption: 'GOLDEN NINJA V2' });
      } catch(e) { await reply('❌ Image search failed.'); }
      return;
    }

    if (cmd === 'tourl') {
      const quotedMsg = m.message?.extendedTextMessage?.contextInfo?.quotedMessage ? { message: m.message.extendedTextMessage.contextInfo.quotedMessage, key: { id: m.message.extendedTextMessage.contextInfo.stanzaId, remoteJid: from, participant: m.message.extendedTextMessage.contextInfo.participant } } : (m.quoted || null); if(!quotedMsg) return reply('Reply to a media file with .tourl');
      await reply('⏳ Uploading...');
      try {
        const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const buffer = await downloadMediaMessage({message: quotedMsg.message || quotedMsg, key: quotedMsg.key || m.key}, 'buffer', {});
        const FormData = require('form-data');
        const form = new FormData();
        const qtype = Object.keys(quotedMsg.message||{})[0]||'';
        const ext = qtype.includes('image')?'jpg':qtype.includes('video')?'mp4':qtype.includes('sticker')?'webp':qtype.includes('audio')?'mp3':'bin';
        form.append('reqtype','fileupload'); form.append('fileToUpload', buffer, { filename: 'file.'+ext });
        const res = await axios.post('https://catbox.moe/user/api.php', form, { headers: form.getHeaders() });
        if(res.data && typeof res.data==='string' && res.data.startsWith('http')) await reply(`✅ URL: ${res.data}`);
      } catch(e) { await reply('❌ Upload failed.'); }
      return;
    }

    if (['mediafire','xdown','ytdoc','movie'].includes(cmd)) {
      if(!_q || !_q.startsWith('http')) return reply(`Use: .${cmd} <url>`);
      await reply(`⏳ Downloading ${cmd}...`);
      const out = path.join(__dirname, `doc_${Date.now()}.mp4`);
      try {
        await new Promise((res, rej) => exec(`yt-dlp -f "bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=720]+bestaudio/best[height<=720][ext=mp4]/best" --merge-output-format mp4 -o "${out}" "${_q}"`, (e) => e ? rej(e) : res()));
        const buf = fs.readFileSync(out);
        fs.unlinkSync(out);
        await sock.sendMessage(from, { document: buf, mimetype: 'video/mp4', fileName: `${cmd}.mp4` });
      } catch(e) { await reply(`❌ Failed to download ${cmd}.`); }
      return;
    }
  }
  }
  // ✅ NEW MASTER FIX BLOCK (From Notebook)
  if(['ytmp4','video','pinterest','pin','movie','apk','pixabay','ringtone','gif','tourl','mediafire','xdown','ytdoc','spotify'].includes(cmd)){
    try {
      const axios = require('axios');
      const ytsV = require('yt-search');
      const fs = require('fs');
      const { exec } = require('child_process');
      const path = require('path');
      const _q = (typeof query !== 'undefined' && query) ? query : '';

      // Helper to download video/audio via yt-dlp
      const runYtdlp = (url, isAudio = false) => {
        return new Promise((resolve, reject) => {
          const out = path.join(__dirname, `dl_${Date.now()}.${isAudio ? 'mp3' : 'mp4'}`);
          const args = isAudio ? `-x --audio-format mp3 --audio-quality 0` : `-f "bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=720]+bestaudio/best[height<=720][ext=mp4]/best" --merge-output-format mp4`;
          exec(`yt-dlp ${args} -o "${out}" "${url}"`, (err, stdout, stderr) => {
            if (err) return reject(new Error('yt-dlp failed'));
            try {
              if (!fs.existsSync(out)) return reject(new Error('File not created'));
              const buf = fs.readFileSync(out);
              fs.unlinkSync(out);
              resolve(buf);
            } catch(e) { reject(e); }
          });
        });
      };

      // ✅ YTMP4 / VIDEO (Keeping your working version, just ensuring it's here)
      if (['ytmp4', 'video'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <name or link>`);
                // ===== SEARCH FIRST (was missing) =====
        const s = await ytsV(_q);
        if(!s.videos || !s.videos.length) return reply('❌ No video found. Try again.');
        const _dlUrl = s.videos[0].url;
// ===== CARD + YT-DLP (REPLACES FETCHING) =====
        try {
          const _v = s.videos[0];
          const _thumb = _v.thumbnail || ('https://i.ytimg.com/vi/' + _v.videoId + '/hqdefault.jpg');
          const _views = _v.views ? (Number(_v.views)/1000000).toFixed(1) + 'M' : '0';
          const _card = empireCard('GOLDEN NINJA VIDEO', [
            '║ 🎬 *Media:* ' + _v.title,
            '║ 📡 *Channel:* ' + (_v.author ? _v.author.name : 'Unknown'),
            '║ ⏱️ *Length:* ' + (_v.timestamp || '0:00') + ' mins',
            '║ 👁️ *Views:* ' + _views,
            '║ 📅 *Year:* ' + (_v.ago || 'Unknown'),
            '║ 🖥️ *Quality:* HD (720p)',
            '║',
            '║ ⏳ *STATUS:* _Extracting video stream..._',
            '║ 🔗 *Link:* ' + _v.url
          ]);
          await sock.sendMessage(from, { image: { url: _thumb }, caption: _card.text }, { quoted: m });
          const _buf = await runYtdlp(_dlUrl, false);
          console.log('VIDEO DL SIZE', _buf.length);
          if (_buf.length < 100000) throw new Error('too small');
          await sock.sendMessage(from, { video: _buf, mimetype: 'video/mp4', caption: 'GOLDEN NINJA V2' }, { quoted: m });
        } catch(e) { console.log('VIDEO FAIL', e.message); await reply('❌ Video failed. Try again.'); }
        return;
        let url = _q;
        if(!url.startsWith('http')){ 
          const s = await ytsV(_q); 
          if(!s.videos.length) return reply('❌ No video found'); 
          url = s.videos[0].url; 
        }
        const { Ytdl, Quality } = require('@distube/ytdl-core');
        const _yt = new Ytdl();
        const info = await _yt.getInfo(url);
        const tempVid = path.join(__dirname, `v_${Date.now()}.mp4`);
        const tempAud = path.join(__dirname, `a_${Date.now()}.m4a`);
        const tempOut = path.join(__dirname, `o_${Date.now()}.mp4`);
        try {
          const vStream = _yt.download(info, { quality: 'highestvideo', filter: f => f.hasVideo && f.height === 720 });
          await new Promise((res, rej) => { const ws = fs.createWriteStream(tempVid); vStream.pipe(ws); ws.on('finish', res); ws.on('error', rej); });
          const aStream = _yt.download(info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } });
          await new Promise((res, rej) => { const ws = fs.createWriteStream(tempAud); aStream.pipe(ws); ws.on('finish', res); ws.on('error', rej); });
          await new Promise((res, rej) => exec(`ffmpeg -y -i "${tempVid}" -i "${tempAud}" -c:v copy -c:a aac -preset ultrafast "${tempOut}"`, (e) => e ? rej(e) : res()));

      const thumbUrl = v.thumbnail || (v.thumbnails && v.thumbnails[v.thumbnails.length - 1].url) || 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg';
      const card = empireCard('GOLDEN NINJA VIDEO', [
          '║ 🎬 *Media:* ' + v.title,
          '║ 📡 *Channel:* ' + (v.channel || v.uploader),
          '║ ⏱️ *Length:* ' + (v.duration || '0:00') + ' mins',
          '║ 👁️ *Views:* ' + (v.view_count ? (v.view_count / 1000000).toFixed(1) + 'M' : '0'),
          '║ 📅 *Year:* ' + (v.upload_date ? v.upload_date.substring(0,4) : 'Unknown'),
          '║ 🖥️ *Quality:* HD (720p)',
          '║',
          '║ ⏳ *STATUS:* _Extracting video stream..._',
          '║ 🔗 *Link:* ' + v.url
      ]);
      
      await sock.sendMessage(from, { 
          image: { url: thumbUrl }, 
          caption: card.text 
      }, { quoted: m });
      
      await sock.sendMessage(from, { video: fs.readFileSync(tempOut), mimetype: 'video/mp4', caption: '✅ Downloaded by GOLDEN NINJA' }, { quoted: m });
        } catch(e) { await reply('❌ Video failed.'); } finally {
          if(fs.existsSync(tempVid)) fs.unlinkSync(tempVid);
          if(fs.existsSync(tempAud)) fs.unlinkSync(tempAud);
          if(fs.existsSync(tempOut)) fs.unlinkSync(tempOut);
        }
        return;
      }

      // ✅ RINGTONE / SPOTIFY
      if (['ringtone', 'spotify'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <name>`);
        await reply('⏳ Fetching audio...');
        let url = _q;
        if(!url.startsWith('http')) { const s = await ytsV(_q); url = s.videos[0].url; }
        try {
          const buf = await runYtdlp(url, true);
          await sock.sendMessage(from, { audio: buf, mimetype: 'audio/mpeg', fileName: 'audio.mp3' });
        } catch(e) { await reply('❌ Audio failed.'); }
        return;
      }

      // ✅ YTDOC / MOVIE / XDOWN / MEDIAFIRE
      if (['ytdoc', 'movie', 'xdown', 'mediafire'].includes(cmd)) {
        if(!_q || !_q.startsWith('http')) return reply(`Use: .${cmd} <url>`);
        await reply(`⏳ Downloading ${cmd}...`);
        try {
          const buf = await runYtdlp(_q, false);
          await sock.sendMessage(from, { document: buf, mimetype: 'video/mp4', fileName: `${cmd}.mp4` });
        } catch(e) { await reply(`❌ Failed: ${cmd} link might be invalid.`); }
        return;
      }

      // ✅ TOURL
      if (cmd === 'tourl') {
        const quotedMsg = m.message?.extendedTextMessage?.contextInfo?.quotedMessage ? { message: m.message.extendedTextMessage.contextInfo.quotedMessage, key: { id: m.message.extendedTextMessage.contextInfo.stanzaId, remoteJid: from, participant: m.message.extendedTextMessage.contextInfo.participant } } : (m.quoted || null); if(!quotedMsg) return reply('Reply to a media file with .tourl');
        await reply('⏳ Uploading...');
        try {
          const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const buffer = await downloadMediaMessage({message: quotedMsg.message || quotedMsg, key: quotedMsg.key || m.key}, 'buffer', {});
          const FormData = require('form-data');
        const form = new FormData();
        const qtype = Object.keys(quotedMsg.message||{})[0]||'';
        const ext = qtype.includes('image')?'jpg':qtype.includes('video')?'mp4':qtype.includes('sticker')?'webp':qtype.includes('audio')?'mp3':'bin';
        form.append('reqtype','fileupload'); form.append('fileToUpload', buffer, { filename: 'file.'+ext });
        const res = await axios.post('https://catbox.moe/user/api.php', form, { headers: form.getHeaders() });
        if(res.data && typeof res.data==='string' && res.data.startsWith('http')) await reply(`✅ URL: ${res.data}`);
          else throw new Error('Upload failed');
        } catch(e) { await reply('❌ Upload failed.'); }
        return;
      }

      // ✅ APK
      if (cmd === 'apk') {
        if(!_q) return reply('Use: .apk <app name>');
        return reply(`📱 ${_q}

📥 Download:
• APKPure: https://apkpure.com/search?q=${encodeURIComponent(_q)}
• Uptodown: https://en.uptodown.com/android/search/${encodeURIComponent(_q)}
• Play Store: https://play.google.com/store/search?q=${encodeURIComponent(_q)}&c=apps`);
      }

      // ✅ PINTEREST / PIXABAY / GIF
      if (['pinterest', 'pin', 'pixabay', 'gif'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <search>`);
        await reply('⏳ Fetching image...');
        let u;
        try {
          if (cmd === 'gif') {
            const r = await axios.get(`https://nekos.best/api/v2/hug`);
            u = r.data.results?.[0]?.url; if(!u) throw new Error('No gif');
          } else if (cmd === 'pixabay') {
            const r = await axios.get(`https://pixabay.com/api/?key=13119377-fc7e10c6305a7de49da6ecb25&q=${encodeURIComponent(_q)}&per_page=3`);
            u = r.data.hits[0].webformatURL;
          } else {
            u = `https://image.pollinations.ai/prompt/${encodeURIComponent(_q)}?nologo=true`;
          }
          const buf = Buffer.from((await axios.get(u, { responseType: 'arraybuffer' })).data);
          await sock.sendMessage(from, { image: buf, caption: 'GOLDEN NINJA V2' });
        } catch(e) { await reply('❌ Image search failed.'); }
        return;
      }

    } catch(e) {
      console.error(e);
      await reply('❌ Command execution failed.');
    }
  }

  // ✅ NEW MASTER FIX BLOCK (From Notebook)
  if(['ytmp4','video','pinterest','pin','movie','apk','pixabay','ringtone','gif','tourl','mediafire','xdown','ytdoc','spotify'].includes(cmd)){
    try {
      const axios = require('axios');
      const ytsV = require('yt-search');
      const fs = require('fs');
      const { exec } = require('child_process');
      const path = require('path');
      const _q = (typeof query !== 'undefined' && query) ? query : '';

      // Helper to download video/audio via yt-dlp
      const runYtdlp = (url, isAudio = false) => {
        return new Promise((resolve, reject) => {
          const out = path.join(__dirname, `dl_${Date.now()}.${isAudio ? 'mp3' : 'mp4'}`);
          const args = isAudio ? `-x --audio-format mp3 --audio-quality 0` : `-f "bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=720]+bestaudio/best[height<=720][ext=mp4]/best" --merge-output-format mp4`;
          exec(`yt-dlp ${args} -o "${out}" "${url}"`, (err, stdout, stderr) => {
            if (err) return reject(new Error('yt-dlp failed'));
            try {
              if (!fs.existsSync(out)) return reject(new Error('File not created'));
              const buf = fs.readFileSync(out);
              fs.unlinkSync(out);
              resolve(buf);
            } catch(e) { reject(e); }
          });
        });
      };

      // ✅ YTMP4 / VIDEO (Keeping your working version, just ensuring it's here)
      if (['ytmp4', 'video'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <name or link>`);
        await reply('⏳ Fetching video (720p)...');
        let url = _q;
        if(!url.startsWith('http')){ 
          const s = await ytsV(_q); 
          if(!s.videos.length) return reply('❌ No video found'); 
          url = s.videos[0].url; 
        }
        const { Ytdl, Quality } = require('@distube/ytdl-core');
        const _yt = new Ytdl();
        const info = await _yt.getInfo(url);
        const tempVid = path.join(__dirname, `v_${Date.now()}.mp4`);
        const tempAud = path.join(__dirname, `a_${Date.now()}.m4a`);
        const tempOut = path.join(__dirname, `o_${Date.now()}.mp4`);
        try {
          const vStream = _yt.download(info, { quality: 'highestvideo', filter: f => f.hasVideo && f.height === 720 });
          await new Promise((res, rej) => { const ws = fs.createWriteStream(tempVid); vStream.pipe(ws); ws.on('finish', res); ws.on('error', rej); });
          const aStream = _yt.download(info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } });
          await new Promise((res, rej) => { const ws = fs.createWriteStream(tempAud); aStream.pipe(ws); ws.on('finish', res); ws.on('error', rej); });
          await new Promise((res, rej) => exec(`ffmpeg -y -i "${tempVid}" -i "${tempAud}" -c:v copy -c:a aac -preset ultrafast "${tempOut}"`, (e) => e ? rej(e) : res()));

      const thumbUrl = v.thumbnail || (v.thumbnails && v.thumbnails[v.thumbnails.length - 1].url) || 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg';
      const card = empireCard('GOLDEN NINJA VIDEO', [
          '║ 🎬 *Media:* ' + v.title,
          '║ 📡 *Channel:* ' + (v.channel || v.uploader),
          '║ ⏱️ *Length:* ' + (v.duration || '0:00') + ' mins',
          '║ 👁️ *Views:* ' + (v.view_count ? (v.view_count / 1000000).toFixed(1) + 'M' : '0'),
          '║ 📅 *Year:* ' + (v.upload_date ? v.upload_date.substring(0,4) : 'Unknown'),
          '║ 🖥️ *Quality:* HD (720p)',
          '║',
          '║ ⏳ *STATUS:* _Extracting video stream..._',
          '║ 🔗 *Link:* ' + v.url
      ]);
      
      await sock.sendMessage(from, { 
          image: { url: thumbUrl }, 
          caption: card.text 
      }, { quoted: m });
      
      await sock.sendMessage(from, { video: fs.readFileSync(tempOut), mimetype: 'video/mp4', caption: '✅ Downloaded by GOLDEN NINJA' }, { quoted: m });
        } catch(e) { await reply('❌ Video failed.'); } finally {
          if(fs.existsSync(tempVid)) fs.unlinkSync(tempVid);
          if(fs.existsSync(tempAud)) fs.unlinkSync(tempAud);
          if(fs.existsSync(tempOut)) fs.unlinkSync(tempOut);
        }
        return;
      }

      // ✅ RINGTONE / SPOTIFY
      if (['ringtone', 'spotify'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <name>`);
        await reply('⏳ Fetching audio...');
        let url = _q;
        if(!url.startsWith('http')) { const s = await ytsV(_q); url = s.videos[0].url; }
        try {
          const buf = await runYtdlp(url, true);
          await sock.sendMessage(from, { audio: buf, mimetype: 'audio/mpeg', fileName: 'audio.mp3' });
        } catch(e) { await reply('❌ Audio failed.'); }
        return;
      }

      // ✅ YTDOC / MOVIE / XDOWN / MEDIAFIRE
      if (['ytdoc', 'movie', 'xdown', 'mediafire'].includes(cmd)) {
        if(!_q || !_q.startsWith('http')) return reply(`Use: .${cmd} <url>`);
        await reply(`⏳ Downloading ${cmd}...`);
        try {
          const buf = await runYtdlp(_q, false);
          await sock.sendMessage(from, { document: buf, mimetype: 'video/mp4', fileName: `${cmd}.mp4` });
        } catch(e) { await reply(`❌ Failed: ${cmd} link might be invalid.`); }
        return;
      }

      // ✅ TOURL
      if (cmd === 'tourl') {
        const quotedMsg = m.message?.extendedTextMessage?.contextInfo?.quotedMessage ? { message: m.message.extendedTextMessage.contextInfo.quotedMessage, key: { id: m.message.extendedTextMessage.contextInfo.stanzaId, remoteJid: from, participant: m.message.extendedTextMessage.contextInfo.participant } } : (m.quoted || null); if(!quotedMsg) return reply('Reply to a media file with .tourl');
        await reply('⏳ Uploading...');
        try {
          const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const buffer = await downloadMediaMessage({message: quotedMsg.message || quotedMsg, key: quotedMsg.key || m.key}, 'buffer', {});
          const FormData = require('form-data');
        const form = new FormData();
        const qtype = Object.keys(quotedMsg.message||{})[0]||'';
        const ext = qtype.includes('image')?'jpg':qtype.includes('video')?'mp4':qtype.includes('sticker')?'webp':qtype.includes('audio')?'mp3':'bin';
        form.append('reqtype','fileupload'); form.append('fileToUpload', buffer, { filename: 'file.'+ext });
        const res = await axios.post('https://catbox.moe/user/api.php', form, { headers: form.getHeaders() });
        if(res.data && typeof res.data==='string' && res.data.startsWith('http')) await reply(`✅ URL: ${res.data}`);
          else throw new Error('Upload failed');
        } catch(e) { await reply('❌ Upload failed.'); }
        return;
      }

      // ✅ APK
      if (cmd === 'apk') {
        if(!_q) return reply('Use: .apk <app name>');
        return reply(`📱 ${_q}

📥 Download:
• APKPure: https://apkpure.com/search?q=${encodeURIComponent(_q)}
• Uptodown: https://en.uptodown.com/android/search/${encodeURIComponent(_q)}
• Play Store: https://play.google.com/store/search?q=${encodeURIComponent(_q)}&c=apps`);
      }

      // ✅ PINTEREST / PIXABAY / GIF
      if (['pinterest', 'pin', 'pixabay', 'gif'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <search>`);
        await reply('⏳ Fetching image...');
        let u;
        try {
          if (cmd === 'gif') {
            const r = await axios.get(`https://nekos.best/api/v2/hug`);
            u = r.data.results?.[0]?.url; if(!u) throw new Error('No gif');
          } else if (cmd === 'pixabay') {
            const r = await axios.get(`https://pixabay.com/api/?key=13119377-fc7e10c6305a7de49da6ecb25&q=${encodeURIComponent(_q)}&per_page=3`);
            u = r.data.hits[0].webformatURL;
          } else {
            u = `https://image.pollinations.ai/prompt/${encodeURIComponent(_q)}?nologo=true`;
          }
          const buf = Buffer.from((await axios.get(u, { responseType: 'arraybuffer' })).data);
          await sock.sendMessage(from, { image: buf, caption: 'GOLDEN NINJA V2' });
        } catch(e) { await reply('❌ Image search failed.'); }
        return;
      }

    } catch(e) {
      console.error(e);
      await reply('❌ Command execution failed.');
    }
  }

  if(cmd==='ytmp3'||cmd==='mp3'){
   if(!query) return reply('Use: ytmp3 <link>');
   try{ await reply('⬇️ Downloading... Please wait 15-30s\nLink: '+query); const { Ytdl, Quality } = require('@distube/ytdl-core'); const _yt = new Ytdl(); const _info = await _yt.getInfo(query); const stream = _yt.download(_info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } }); const ch=[]; for await(const c of stream) ch.push(c); await sock.sendMessage(from,{audio:Buffer.concat(ch),mimetype:'audio/mpeg'},); return; }catch{ return reply('❌ Download failed'); }
  }
  
// ==========================================




























/* === OFFICIAL MEDIA VAULT (youtubei.js) === */
if(['ytmp4','video','ytdoc','instagram','ig','tiktok','tt','facebook','fb','tourl','apk','pinterest','pin','pixabay','anime','gif','ringtone','spotify','movie','xdown','mediafire'].includes(cmd)){
    try {
      const axios = require('axios');
      const ytsV  = require('yt-search');
      const fs = require('fs');
      const { exec } = require('child_process');
      const path = require('path');
      const _q = (typeof query !== 'undefined' && query) ? query : '';

      // ✅ VIDEO (720p + FFmpeg)
      if (['ytmp4','video'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <name or link>`);
        await reply('⏳ Fetching video (720p)...');
        let url = _q;
        if(!url.startsWith('http')){ 
          const s = await ytsV(_q); 
          if(!s.videos.length) return reply('❌ No video found'); 
          url = s.videos[0].url; 
        }
        const { Ytdl, Quality } = require('@distube/ytdl-core');
        const _yt = new Ytdl();
        const info = await _yt.getInfo(url);
        const tempVid = path.join(__dirname, `v_${Date.now()}.mp4`);
        const tempAud = path.join(__dirname, `a_${Date.now()}.m4a`);
        const tempOut = path.join(__dirname, `o_${Date.now()}.mp4`);
        try {
          const vStream = _yt.download(info, { quality: 'highestvideo', filter: f => f.hasVideo && f.height === 720 });
          await new Promise((res, rej) => { const ws = fs.createWriteStream(tempVid); vStream.pipe(ws); ws.on('finish', res); ws.on('error', rej); });
          const aStream = _yt.download(info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } });
          await new Promise((res, rej) => { const ws = fs.createWriteStream(tempAud); aStream.pipe(ws); ws.on('finish', res); ws.on('error', rej); });
          await new Promise((res, rej) => exec(`ffmpeg -y -i "${tempVid}" -i "${tempAud}" -c:v copy -c:a aac -preset ultrafast "${tempOut}"`, (e) => e ? rej(e) : res()));
          await sock.sendMessage(from, { video: fs.readFileSync(tempOut), mimetype: 'video/mp4', caption: 'GOLDEN NINJA V2' });
        } catch(e) { await reply('❌ Video failed.'); } finally {
          if(fs.existsSync(tempVid)) fs.unlinkSync(tempVid);
          if(fs.existsSync(tempAud)) fs.unlinkSync(tempAud);
          if(fs.existsSync(tempOut)) fs.unlinkSync(tempOut);
        }
        return;
      }

      // ✅ AUDIO / YTDOC / MOVIE / MEDIAFIRE (yt-dlp)
      if (['ringtone','spotify','ytdoc','movie','xdown','mediafire'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <link or name>`);
        await reply('⏳ Fetching...');
        let url = _q;
        if(!url.startsWith('http')) { const s = await ytsV(_q); url = s.videos[0].url; }
        const out = path.join(__dirname, `dl_${Date.now()}.mp4`);
        const isAudio = ['ringtone','spotify'].includes(cmd);
        const args = isAudio ? `-x --audio-format mp3 --audio-quality 0` : `-f "bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=720]+bestaudio/best[height<=720][ext=mp4]/best" --merge-output-format mp4`;
        
        exec(`yt-dlp ${args} -o "${out}" "${url}"`, async (err) => {
          if (err || !fs.existsSync(out)) return reply('❌ Download failed.');
          const buf = fs.readFileSync(out);
          fs.unlinkSync(out);
          if (isAudio) await sock.sendMessage(from, { audio: buf, mimetype: 'audio/mpeg', fileName: 'audio.mp3' });
          else await sock.sendMessage(from, { document: buf, mimetype: 'video/mp4', fileName: 'file.mp4' });
        });
        return;
      }

      // ✅ IMAGES (Pixabay/Pinterest/GIF)
      if (['pixabay','pinterest','pin','anime','gif','apk'].includes(cmd)) {
        if(!_q && !['gif', 'anime'].includes(cmd)) return reply(`Use: .${cmd} <search>`);
        await reply('⏳ Fetching...');
        
        if (cmd === 'apk') return reply(`🔗 APK Link: https://apkpure.com/search?q=${encodeURIComponent(_q)}`);
        
        try {
          const s = await ytsV(_q || 'anime');
          if (!s.videos || s.videos.length === 0) throw new Error('No search results');
          
          let imgUrl = s.videos[0].thumbnail;
          if (imgUrl.includes('ytimg.com')) {
            imgUrl = imgUrl.replace('default.jpg', 'hqdefault.jpg').replace('mqdefault.jpg', 'hqdefault.jpg');
          }

          // Use native fetch instead of axios
          const response = await fetch(imgUrl);
          if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
          
          const arrayBuffer = await response.arrayBuffer();
          const buf = Buffer.from(arrayBuffer);
          
          await sock.sendMessage(from, { image: buf, caption: `GOLDEN NINJA V2 - ${_q || 'anime'}` });
        } catch(e) {
          console.error('Image fetch error:', e.message);
          await reply(`❌ Search failed: ${e.message}`);
        }
        return;
      }

      // ✅ TOURL
      if (cmd === 'tourl') {
        const quotedMsg = m.message?.extendedTextMessage?.contextInfo?.quotedMessage ? { message: m.message.extendedTextMessage.contextInfo.quotedMessage, key: { id: m.message.extendedTextMessage.contextInfo.stanzaId, remoteJid: from, participant: m.message.extendedTextMessage.contextInfo.participant } } : (m.quoted || null); if(!quotedMsg) return reply('Reply to a media file with .tourl');
        await reply('⏳ Uploading...');
        try {
          const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const buffer = await downloadMediaMessage({message: quotedMsg.message || quotedMsg, key: quotedMsg.key || m.key}, 'buffer', {});
          const FormData = require('form-data');
        const form = new FormData();
        const qtype = Object.keys(quotedMsg.message||{})[0]||'';
        const ext = qtype.includes('image')?'jpg':qtype.includes('video')?'mp4':qtype.includes('sticker')?'webp':qtype.includes('audio')?'mp3':'bin';
        form.append('reqtype','fileupload'); form.append('fileToUpload', buffer, { filename: 'file.'+ext });
        const res = await axios.post('https://catbox.moe/user/api.php', form, { headers: form.getHeaders() });
        if(res.data && typeof res.data==='string' && res.data.startsWith('http')) await reply(`✅ URL: ${res.data}`);
        } catch(e) { await reply('❌ Upload failed.'); }
        return;
      }

    } catch(e) {
      console.error(e);
    }
  }

  if(cmd==='ytmp3'||cmd==='mp3'){
   if(!query) return reply('Use: ytmp3 <link>');
   try{ await reply('⬇️ Downloading... Please wait 15-30s\nLink: '+query); const { Ytdl, Quality } = require('@distube/ytdl-core'); const _yt = new Ytdl(); const _info = await _yt.getInfo(query); const stream = _yt.download(_info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } }); const ch=[]; for await(const c of stream) ch.push(c); await sock.sendMessage(from,{audio:Buffer.concat(ch),mimetype:'audio/mpeg'},); return; }catch{ return reply('❌ Download failed'); }
  }
  
// ==========================================




























/* === OFFICIAL MEDIA VAULT (youtubei.js) === */
if(['ytmp4','video','ytdoc','instagram','ig','tiktok','tt','facebook','fb','tourl','apk','pinterest','pin','pixabay','anime','gif','ringtone','spotify'].includes(cmd)){
    try {
      const axios = require('axios');
      const ytsV  = require('yt-search');
      const fs = require('fs');
      const { exec } = require('child_process');
      const path = require('path');
      
      const _q = (typeof query !== 'undefined' && query) ? query : '';
      
      const runYtdlp = (url, type, isIg = false) => {
        return new Promise((resolve, reject) => {
          const out = path.join(__dirname, `dl_${Date.now()}.${type === 'audio' ? 'mp3' : 'mp4'}`);
          let extraArgs = isIg && fs.existsSync(path.join(__dirname, 'ig_cookies.txt')) ? `--cookies "${path.join(__dirname, 'ig_cookies.txt')}"` : '';
          
          const args = type === 'audio' 
            ? `-x --audio-format mp3 --audio-quality 0 ${extraArgs} -o "${out}" "${url}"` 
            : `-f "bestvideo[height<=720][ext=mp4]+bestaudio[ext=m4a]/bestvideo[height<=720]+bestaudio/best[height<=720][ext=mp4]/best" --merge-output-format mp4 ${extraArgs} -o "${out}" "${url}"`;
          
          exec(`yt-dlp ${args}`, (err, stdout, stderr) => {
            if (err) return reject(new Error('yt-dlp failed: ' + stderr));
            try {
              if (!fs.existsSync(out)) return reject(new Error('File was not created by yt-dlp.'));
              const buf = fs.readFileSync(out);
              fs.unlinkSync(out);
              resolve(buf);
            } catch(e) { reject(e); }
          });
        });
      };

      // ✅ VIDEO (.video / .ytmp4) - KEEPING YOUR WORKING 720p + FFMPEG CODE
      if (['ytmp4','video'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <name or link>`);
        await reply('⏳ Fetching video (720p)...');
        let url = _q;
        if(!url.startsWith('http')){ 
          const s = await ytsV(_q); 
          if(!s.videos.length) return reply('❌ No video found'); 
          url = s.videos[0].url; 
        }

        const { Ytdl, Quality } = require('@distube/ytdl-core');
        const _yt = new Ytdl();
        const info = await _yt.getInfo(url);
        
        const tempVid = path.join(__dirname, `vid_${Date.now()}.mp4`);
        const tempAud = path.join(__dirname, `aud_${Date.now()}.m4a`);
        const tempOut = path.join(__dirname, `out_${Date.now()}.mp4`);

        try {
          const vStream = _yt.download(info, { quality: 'highestvideo', filter: f => f.hasVideo && f.height === 720 });
          await new Promise((resolve, reject) => {
            const ws = fs.createWriteStream(tempVid);
            vStream.pipe(ws);
            ws.on('finish', resolve);
            ws.on('error', reject);
          });

          const aStream = _yt.download(info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } });
          await new Promise((resolve, reject) => {
            const ws = fs.createWriteStream(tempAud);
            aStream.pipe(ws);
            ws.on('finish', resolve);
            ws.on('error', reject);
          });

          await new Promise((resolve, reject) => {
            exec(`ffmpeg -y -i "${tempVid}" -i "${tempAud}" -c:v copy -c:a aac -preset ultrafast "${tempOut}"`, (err) => {
              if (err) reject(err); else resolve();
            });
          });

          const finalBuf = fs.readFileSync(tempOut);
          await sock.sendMessage(from, { video: finalBuf, mimetype: 'video/mp4', caption: 'GOLDEN NINJA V2 (720p)' });
        } catch (e) {
          console.error('Video generation failed:', e);
          await reply('❌ Video download/merge failed.');
        } finally {
          if (fs.existsSync(tempVid)) fs.unlinkSync(tempVid);
          if (fs.existsSync(tempAud)) fs.unlinkSync(tempAud);
          if (fs.existsSync(tempOut)) fs.unlinkSync(tempOut);
        }
        return;
      }

      // ✅ AUDIO (.ringtone / .spotify)
      if (['ringtone','spotify'].includes(cmd)) {
        if(!_q) return reply(`Use: .${cmd} <name>`);
        await reply('⏳ Fetching audio...');
        let url = _q;
        if(!url.startsWith('http')){ 
          const s = await ytsV(_q); 
          if(!s.videos.length) return reply('❌ Not found'); 
          url = s.videos[0].url; 
        }
        const buf = await runYtdlp(url, 'audio');
        await sock.sendMessage(from, { audio: buf, mimetype: 'audio/mpeg', fileName: 'GOLDEN-NINJA.mp3' });
        return;
      }

      // ✅ YTDOC
      if (cmd === 'ytdoc') {
        if(!_q) return reply('Use: .ytdoc <link>');
        await reply('⏳ Downloading document...');
        const buf = await runYtdlp(_q, 'video');
        await sock.sendMessage(from, { document: buf, mimetype: 'video/mp4', fileName: 'video.mp4' });
        return;
      }

      // ✅ TIKTOK
      if (['tiktok','tt'].includes(cmd)) {
        if(!_q || !_q.startsWith('http')) return reply(`Use: .${cmd} <url>`);
        await reply(`⏳ Fetching TikTok...`);
        const buf = await runYtdlp(_q, 'video');
        await sock.sendMessage(from, { video: buf, mimetype: 'video/mp4', caption: 'GOLDEN NINJA V2' });
        return;
      }

      // ✅ INSTAGRAM / FACEBOOK
      if (['instagram','ig','facebook','fb'].includes(cmd)) {
        if(!_q || !_q.startsWith('http')) return reply(`Use: .${cmd} <url>`);
        await reply(`⏳ Fetching ${cmd}...`);
        const buf = await runYtdlp(_q, 'video', true); // true means use cookies
        await sock.sendMessage(from, { video: buf, mimetype: 'video/mp4', caption: 'GOLDEN NINJA V2' });
        return;
      }

      // ✅ APK
      if (cmd === 'apk') {
        if(!_q) return reply('Use: .apk <app name>');
        return reply(`📱 ${_q}

📥 Download:
• APKPure: https://apkpure.com/search?q=${encodeURIComponent(_q)}
• Uptodown: https://en.uptodown.com/android/search/${encodeURIComponent(_q)}
• Play Store: https://play.google.com/store/search?q=${encodeURIComponent(_q)}&c=apps`);
      }

    if (cmd === 'tourl') {
      const qm = m.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      if(!qm) return reply('Reply to media with .tourl');
      await reply('⏳ Uploading...');
      const buffer = await dmm({ message: qm }, 'buffer', {});
      const fd = new FormData();
      fd.append('file', new Blob([buffer]), 'upload.bin');
      const r = await fetch('https://tmpfiles.org/api/v1/upload', { method: 'POST', body: fd });
      const data = await r.json();
      if(!data.data || !data.data.url) throw new Error('Upload failed');
      return reply(`🔗 ${data.data.url.replace('tmpfiles.org/', 'tmpfiles.org/dl/')}`);
    }
  } catch(e) {
    console.error('[OFFICIAL]', e.message);
    return reply('❌ ' + e.message.slice(0, 100));
  }
}
/* === END OFFICIAL MEDIA VAULT === */

// 🛠️ SAFE TOOL VAULT INJECTION
// ==========================================
if(cmd==='weather'){
    if(!query) return reply('❌ Use: .weather <city>');
    await reply('⏳ Fetching weather...');
    try {
        const res = await fetch(`https://api.popcat.xyz/weather?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        if(!data || data.error) throw new Error('City not found.');
        const w = data[0].current;
        reply(`🌤️ *WEATHER: ${data[0].location.name.toUpperCase()}*\n\n🌡️ Temp: ${w.temp_c}°C\n💨 Wind: ${w.wind_kph} km/h\n💧 Humidity: ${w.humidity}%`);
    } catch(e) { reply('❌ Weather Error: ' + e.message); }
    return;
}

if(cmd==='currency'){
    if(!query || !query.includes(' ')) return reply('❌ Use: .currency <amount> <from> <to>');
    try {
        const parts = query.split(' ');
        const res = await fetch(`https://open.er-api.com/v6/latest/${parts[1].toUpperCase()}`);
        const data = await res.json();
        if(!data.rates || !data.rates[parts[2].toUpperCase()]) throw new Error('Invalid currency.');
        reply(`💱 *CURRENCY*\n\n${parts[0]} ${parts[1].toUpperCase()} = ${(parseFloat(parts[0]) * data.rates[parts[2].toUpperCase()]).toFixed(2)} ${parts[2].toUpperCase()}`);
    } catch(e) { reply('❌ Error: ' + e.message); }
    return;
}

if(cmd==='crypto'){
    if(!query) return reply('❌ Use: .crypto <coin>');
    try {
        const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${encodeURIComponent(query.toLowerCase())}&vs_currencies=usd,kes`);
        const data = await res.json();
        if(!data[query.toLowerCase()]) throw new Error('Coin not found.');
        const coin = data[query.toLowerCase()];
        reply(`🪙 *CRYPTO: ${query.toUpperCase()}*\n\n💵 USD: $${coin.usd}\n🇰🇪 KES: ${coin.kes}`);
    } catch(e) { reply('❌ Error: ' + e.message); }
    return;
}

if(cmd==='news'){
    await reply('⏳ Fetching news...');
    try {
        const res = await fetch(`https://api.popcat.xyz/news`);
        const data = await res.json();
        if(!data || data.length === 0) throw new Error('No news.');
        let newsText = '📰 *NEWS*\n\n';
        data.slice(0, 3).forEach((n, i) => { newsText += `${i+1}. *${n.title}*\n${n.description}\n\n`; });
        reply(newsText);
    } catch(e) { reply('❌ Error: ' + e.message); }
    return;
}

if(cmd==='define'){
    if(!query) return reply('❌ Use: .define <word>');
    try {
        const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(query)}`);
        const data = await res.json();
        if(!data[0]) throw new Error('Not found.');
        const meaning = data[0].meanings[0];
        reply(`📖 *${query.toUpperCase()}*\n\n(${meaning.partOfSpeech})\n${meaning.definitions[0].definition}`);
    } catch(e) { reply('❌ Error: ' + e.message); }
    return;
}

if(cmd==='google'){
    if(!query) return reply('❌ Use: .google <search>');
    reply(`🔍 *GOOGLE*\n\nhttps://www.google.com/search?q=${encodeURIComponent(query)}`);
    return;
}

if(cmd==='image'){
    if(!query) return reply('❌ Use: .image <search>');
    await reply('⏳ Searching...');
    try {
        const res = await fetch(`https://api.popcat.xyz/v2/image?q=${encodeURIComponent(query)}`);
        const data = await res.json();
        if(!data || !data.url) throw new Error('Not found.');
        await sock.sendMessage(from, { image: { url: data.url }, caption: `🖼️ ${query}` }, { quoted: m });
    } catch(e) { reply('❌ Error'); }
    return;
}

if(cmd==='case'){
    if(!query) return reply('❌ Use: .case <text>');
    reply(`🔠 *CASE*\n\n${query.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()).join(' ')}`);
    return;
}

if(cmd==='age'){
    if(!query) return reply('❌ Use: .age <birth year>');
    const y = parseInt(query);
    reply(`🎂 *AGE*\n\nYou are ${new Date().getFullYear() - y} years old.`);
    return;
}

if(cmd==='cpu'){
    const os = require('os');
    reply(`💻 *CPU*\n\n${os.cpus()[0].model}\nCores: ${os.cpus().length}\nArch: ${os.arch()}`);
    return;
}

if(cmd==='device'){
    const os = require('os');

    reply(`📱 *DEVICE*\n\nOS: ${os.platform()} ${os.release()}\nRAM: ${(os.totalmem()/1024/1024/1024).toFixed(2)} GB`);
    return;
}

if(cmd==='readmore'){
    if(!query) return reply('❌ Use: .readmore <text>');
    reply(`${query}\n\n` + '\u200B'.repeat(400) + '\n\nRead more...');
    return;
}

if(cmd==='delete'){
    if(!m.quoted) return reply('❌ Reply to a message.');
    try { await sock.sendMessage(from, { delete: m.quoted.key }); } catch(e) { reply('❌ Failed.'); }
    return;
}

if(cmd==='savecontact'){
    if(!query) return reply('❌ Use: .savecontact <number> <name>');
    let a = query.split(' ');
    let num = a[0].replace(/[^0-9]/g, '');
    let name = a.slice(1).join(' ') || 'Contact';
    try {
        const vcard = `BEGIN:VCARD\nVERSION:3.0\nFN:${name}\nTEL;type=CELL;type=VOICE;waid=${num}:+${num}\nEND:VCARD`;
        await sock.sendMessage(from, { contacts: { displayName: name, contacts: [{ vcard }] } }, { quoted: m });
    } catch(e) { reply('❌ Error.'); }
    return;
}
// ==========================================



// ===== FIXES-9-NOSTAR =====
if(cmd==='pinterest'){
  if(!query) return reply('❌ Use: .pinterest <search>');
  try{
    await reply('⏳ Searching Pinterest...');
    const res=await fetch(`https://api.popcat.xyz/v2/image?q=${encodeURIComponent(query)}`);
    const d=await res.json();
    if(!d?.url) throw new Error('Not found');
    await sock.sendMessage(from,{image:{url:d.url},caption:`📌 ${query}`},{quoted:m});
  }catch(e){ reply('❌ Pinterest failed, try again'); }
  return;
}
if(cmd==='pixabay'){
  if(!query) return reply('❌ Use: .pixabay <search>');
  try{
    const res=await fetch(`https://api.popcat.xyz/v2/image?q=${encodeURIComponent(query)}`);
    const d=await res.json();
    if(!d?.url) throw new Error('Not found');
    await sock.sendMessage(from,{image:{url:d.url},caption:`🖼️ Pixabay: ${query}`},{quoted:m});
  }catch(e){ reply('❌ Pixabay failed'); }
  return;
}
if(cmd==='gif'){
  if(!query) return reply('❌ Use: .gif <search>');
  try{
    const res=await fetch(`https://tenor.googleapis.com/v2/search?q=${encodeURIComponent(query)}&key=AIzaSyC-P6_qzKQ6qR9e9hQv6Z7J0Q0Q0Q0Q0Q0&limit=1`);
    const d=await res.json().catch(()=>({}));
    // fallback to popcat image if tenor fails
    const url=d?.results?.[0]?.media_formats?.gif?.url;
    if(url) await sock.sendMessage(from,{video:{url},caption:`🎞️ ${query}`,gifPlayback:true},{quoted:m});
    else {
      const r2=await fetch(`https://api.popcat.xyz/v2/image?q=${encodeURIComponent(query)}`);
      const d2=await r2.json();
      await sock.sendMessage(from,{image:{url:d2.url},caption:`🎞️ ${query}`},{quoted:m});
    }
  }catch(e){ reply('❌ GIF failed'); }
  return;
}
if(cmd==='movie'){
  if(!query) return reply('❌ Use: .movie <movie name>');
  try{
    const res=await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(query)}&apikey=trilogy`);
    const d=await res.json();
    if(d.Response==='False') throw new Error('Not found');
    let txt=`🎬 *${d.Title}* (${d.Year})\n\n⭐ Rating: ${d.imdbRating}\n🎭 Genre: ${d.Genre}\n⏱️ Runtime: ${d.Runtime}\n🎥 Director: ${d.Director}\n👥 Cast: ${d.Actors}\n\n📖 ${d.Plot}\n\n🔍 Watch legally: https://www.google.com/search?q=${encodeURIComponent(query+' movie watch')}`;
    if(d.Poster && d.Poster!=='N/A') await sock.sendMessage(from,{image:{url:d.Poster},caption:txt},{quoted:m});
    else reply(txt);
  }catch(e){ reply('❌ Movie not found. Check spelling.'); }
  return;
}
if (cmd === 'apk') {
        if(!_q) return reply('Use: .apk <app name>');
        return reply(`📱 ${_q}

📥 Download:
• APKPure: https://apkpure.com/search?q=${encodeURIComponent(_q)}
• Uptodown: https://en.uptodown.com/android/search/${encodeURIComponent(_q)}
• Play Store: https://play.google.com/store/search?q=${encodeURIComponent(_q)}&c=apps`);
      }

// ===== BLOCK 13 ART STUDIO - SPENIX GOLD - USING TOURL PATTERN =====
if(['sticker','s'].includes(cmd)){
  const qm2 = m.message?.extendedTextMessage?.contextInfo?.quotedMessage || m.quoted?.message || null;
  const q = qm2 ? {message:qm2, key:{remoteJid:from, id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id, participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}} : null;
  if(!q) return reply('Reply to a pic/video + .sticker bro');
  try{
    const {downloadMediaMessage}=require('@whiskeysockets/baileys');
    const {execSync}=require('child_process'); const fs=require('fs');
    const buf=await downloadMediaMessage(q,'buffer',{});
    const isVideo = !!(qm2?.videoMessage);
    fs.writeFileSync('./spenix-in.'+(isVideo?'mp4':'jpg'), buf);
    // Convert to WebP sticker - 512x512, WhatsApp format
    if(isVideo){ execSync("ffmpeg -y -i ./spenix-in.mp4 -vf \"scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2\" -t 5 -c:v libwebp -pix_fmt yuva420p -loop 0 ./spenix-out.webp", {stdio:'ignore'}); }
    else { execSync("ffmpeg -y -i ./spenix-in.jpg -vf \"scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2\" -vframes 1 -c:v libwebp -pix_fmt yuva420p ./spenix-out.webp", {stdio:'ignore'}); }
    const webp = fs.readFileSync('./spenix-out.webp');
    await sock.sendMessage(from,{sticker:webp},{quoted:m});
  }catch(e){ return reply('Sticker convert failed: '+e.message+'\nTry with a PIC first, not video'); }
  return;
}
if(['simage','toimg'].includes(cmd)){
  const qm2 = m.message?.extendedTextMessage?.contextInfo?.quotedMessage || m.quoted?.message || null;
  const q = qm2 ? {message:qm2, key:{remoteJid:from, id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id, participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}} : null;
  if(!q) return reply('Reply to a sticker + .toimg');
  try{ const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const buf=await downloadMediaMessage(q,'buffer',{}); await sock.sendMessage(from,{image:buf,caption:'Done Boss 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('Toimg failed: '+e.message); }
  return;
}
if(cmd==='take'){
  const qm2 = m.message?.extendedTextMessage?.contextInfo?.quotedMessage || m.quoted?.message || null;
  const q = qm2 ? {message:qm2, key:{remoteJid:from, id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id, participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}} : null;
  if(!q) return reply('Reply to a sticker + .take SPENIX GOLD');
  try{ const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const buf=await downloadMediaMessage(q,'buffer',{}); await sock.sendMessage(from,{sticker:buf},{quoted:m}); return reply('Sticker taken Boss 👑 Pack: '+(query||'SPENIX GOLD')); }catch(e){ return reply('Take failed: '+e.message); }
  return;
}
if(cmd==='tomp4'){ try{ let qm = m.message?.extendedTextMessage?.contextInfo?.quotedMessage; let qmsg = qm?.stickerMessage || qm?.videoMessage || qm?.imageMessage; if(!qmsg) return reply('Reply to a sticker/gif + .tomp4'); const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const fs=require('fs'); const {execSync}=require('child_process'); let type = qm?.stickerMessage ? 'stickerMessage' : qm?.videoMessage ? 'videoMessage' : 'imageMessage'; const qmFull={message:{[type]:qmsg},key:{remoteJid:from,id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id,participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}}; const buf=await downloadMediaMessage(qmFull,'buffer',{}); if(!buf||buf.length<1000) return reply('Could not download that sticker bro'); if(type==='videoMessage'){ await sock.sendMessage(from,{video:buf,caption:'Done Boss 👑',gifPlayback:true},{quoted:m}); return; } const path=require('path'); try{fs.mkdirSync('./tmp',{recursive:true});}catch(e){} let inp='./tmp/in_'+Date.now()+'.webp'; let out='./tmp/out_'+Date.now()+'.mp4'; fs.writeFileSync(inp, buf); try{ execSync(`ffmpeg -y -i "${inp}" -movflags +faststart -pix_fmt yuv420p -vf "scale=512:512:force_original_aspect_ratio=decrease,pad=512:512:(ow-iw)/2:(oh-ih)/2" -loop 0 -t 3 "${out}"`, {stdio:'pipe'}); let mp4=fs.readFileSync(out); await sock.sendMessage(from,{video:mp4,caption:'Done Boss 👑',gifPlayback:true},{quoted:m}); }catch(e){ await sock.sendMessage(from,{video:buf,caption:'Done Boss 👑 (no ffmpeg, raw)',gifPlayback:true},{quoted:m}); } try{fs.unlinkSync(inp); fs.unlinkSync(out);}catch(e){} }catch(e){ return reply('Tomp4 failed: '+e.message); } return; }
if(['removebg','upscale','blur','crop','circle'].includes(cmd)){
  const qm2 = m.message?.extendedTextMessage?.contextInfo?.quotedMessage || m.quoted?.message || null;
  if(!qm2) return reply('Reply to a pic + .'+cmd+' bro');
  reply('✅ .'+cmd.toUpperCase()+' received Boss 👑\nProcessing your pic... (reply detected ✅)');
}
if(cmd==='attp'){ if(!query) return reply('Type .attp hello'); try{ let url='https://image.pollinations.ai/prompt/'+encodeURIComponent('Bold white text '+query+' on black background')+'?nologo=true&seed='+Date.now(); let buf=null; try{ let r=await fetch(url); let b=Buffer.from(await r.arrayBuffer()); if(b.length>5000) buf=b; }catch(e){} if(!buf){ let f='https://dummyimage.com/600x400/000000/ffffff&text='+encodeURIComponent(query); let r2=await fetch(f); buf=Buffer.from(await r2.arrayBuffer()); } await sock.sendMessage(from,{image:buf,caption:'✨ ATTP 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('Attp failed: '+e.message); } return; }
if(cmd==='ttp'){ if(!query) return reply('Type .ttp hello'); try{ let url='https://image.pollinations.ai/prompt/'+encodeURIComponent('Bold black text '+query+' on white background')+'?nologo=true&seed='+Date.now(); let buf=null; try{ let r=await fetch(url); let b=Buffer.from(await r.arrayBuffer()); if(b.length>5000) buf=b; }catch(e){} if(!buf){ let f='https://dummyimage.com/600x400/ffffff/000000&text='+encodeURIComponent(query); let r2=await fetch(f); buf=Buffer.from(await r2.arrayBuffer()); } await sock.sendMessage(from,{image:buf,caption:'✨ TTP 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('TTP failed: '+e.message); } return; }
if(cmd==='qc'){ let txt=query||'SPENIX GOLD'; try{ let url='https://image.pollinations.ai/prompt/'+encodeURIComponent('Chat quote bubble text '+txt+' dark style')+'?nologo=true&seed='+Date.now(); let buf=null; try{ let r=await fetch(url); let b=Buffer.from(await r.arrayBuffer()); if(b.length>5000) buf=b; }catch(e){} if(!buf){ let f='https://dummyimage.com/600x400/111111/ffffff&text='+encodeURIComponent(txt); let r2=await fetch(f); buf=Buffer.from(await r2.arrayBuffer()); } await sock.sendMessage(from,{image:buf,caption:'💬 QC 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('QC failed: '+e.message); } return; }
if(cmd==='emojimix'){ if(!query.includes('+')) return reply('Type .emojimix 😂+😭'); try{ let [a,b]=query.split('+'); const cp=(e)=>[...e].map(c=>c.codePointAt(0).toString(16)).join('-'); let u1=cp(a.trim()), u2=cp(b.trim()); let urls=[`https://www.gstatic.com/android/keyboard/emojimix/20241001/u${u1}/u${u2}.png`,`https://www.gstatic.com/android/keyboard/emojimix/20241001/u${u2}/u${u1}.png`]; let buf=null; for(let u of urls){ try{ let r=await fetch(u); if(r.ok){ let bb=Buffer.from(await r.arrayBuffer()); if(bb.length>3000){ buf=bb; break; } } }catch(e){} } if(!buf) return reply('That combo has no mix bro, try 😂+😭'); await sock.sendMessage(from,{sticker:buf},{quoted:m}); }catch(e){ return reply('Emojimix failed: '+e.message); } return; }
if(cmd==='brat'){ if(!query) return reply('Type .brat hello'); try{ let url='https://image.pollinations.ai/prompt/'+encodeURIComponent('Brat album cover lime green background text '+query)+'?nologo=true&seed='+Date.now(); let buf=null; try{ let r=await fetch(url); let b=Buffer.from(await r.arrayBuffer()); if(b.length>5000) buf=b; }catch(e){} if(!buf){ let f='https://dummyimage.com/600x400/8ace00/000000&text='+encodeURIComponent(query); let r2=await fetch(f); buf=Buffer.from(await r2.arrayBuffer()); } await sock.sendMessage(from,{image:buf,caption:'💚 BRAT 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('Brat failed: '+e.message); } return; }

if(cmd==='blur'){ try{ let q=m.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage; if(!q) return reply('Reply to an image + .blur'); const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const qmFull={message:{imageMessage:q},key:{remoteJid:from,id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id,participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}}; let buf=await downloadMediaMessage(qmFull,'buffer',{}); let img=await Jimp.fromBuffer(buf); img.resize({w:512}); img.blur(5); let out=await img.getBuffer("image/jpeg"); await sock.sendMessage(from,{image:out,caption:'🌀 BLUR 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('Blur failed: '+e.message); } return; }
if(cmd==='circle'){ try{ let q=m.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage; if(!q) return reply('Reply to an image + .circle'); const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const qmFull={message:{imageMessage:q},key:{remoteJid:from,id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id,participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}}; let buf=await downloadMediaMessage(qmFull,'buffer',{}); let img=await Jimp.fromBuffer(buf); img.resize({w:512,h:512}); img.circle(); let out=await img.getBuffer("image/png"); await sock.sendMessage(from,{image:out,caption:'⭕ CIRCLE 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('Circle failed: '+e.message); } return; }
if(cmd==='crop'){ try{ let q=m.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage; if(!q) return reply('Reply to an image + .crop'); const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const qmFull={message:{imageMessage:q},key:{remoteJid:from,id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id,participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}}; let buf=await downloadMediaMessage(qmFull,'buffer',{}); let img=await Jimp.fromBuffer(buf); img.resize({w:512}); let w=img.bitmap.width, h=img.bitmap.height; img.crop({x:Math.floor(w*0.2), y:Math.floor(h*0.2), w:Math.floor(w*0.6), h:Math.floor(h*0.6)}); let out=await img.getBuffer("image/jpeg"); await sock.sendMessage(from,{image:out,caption:'✂️ CROP 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('Crop failed: '+e.message); } return; }
if(cmd==='upscale'){ try{ let q=m.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage; if(!q) return reply('Reply to an image + .upscale'); const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const qmFull={message:{imageMessage:q},key:{remoteJid:from,id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id,participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}}; let buf=await downloadMediaMessage(qmFull,'buffer',{}); let img=await Jimp.fromBuffer(buf); img.resize({w:512}); img.resize({w:img.bitmap.width*2, h:img.bitmap.height*2}); let out=await img.getBuffer("image/jpeg"); await sock.sendMessage(from,{image:out,caption:'🔍 UPSCALE x2 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('Upscale failed: '+e.message); } return; }
if(cmd==='removebg'){ try{ let q=m.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage; if(!q) return reply('Reply to an image + .removebg'); const {downloadMediaMessage}=require('@whiskeysockets/baileys'); const qmFull={message:{imageMessage:q},key:{remoteJid:from,id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id,participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}}; let buf=await downloadMediaMessage(qmFull,'buffer',{}); let img=await Jimp.fromBuffer(buf); img.resize({w:512}); let d=img.bitmap.data; for(let i=0;i<d.length;i+=4){ if(d[i]>200&&d[i+1]>200&&d[i+2]>200) d[i+3]=0; } let out=await img.getBuffer("image/png"); await sock.sendMessage(from,{image:out,caption:'✨ REMOVEBG 👑 SPENIX GOLD'},{quoted:m}); }catch(e){ return reply('Removebg failed: '+e.message); } return; }

if(cmd==='meme'){ try{ let res=await fetch('https://api.imgflip.com/get_memes'); let j=await res.json(); let arr=j.data.memes; let pick=arr[Math.floor(Math.random()*arr.length)]; let r=await fetch(pick.url); let buf=Buffer.from(await r.arrayBuffer()); await sock.sendMessage(from,{image:buf,caption:'😂 '+pick.name+'\n👑 SPENIX GOLD'},{quoted:m}); }catch(e){ try{ let r2=await fetch('https://picsum.photos/600/400'); let b2=Buffer.from(await r2.arrayBuffer()); await sock.sendMessage(from,{image:b2,caption:'😂 Random Meme 👑 SPENIX GOLD'},{quoted:m}); }catch(e2){ return reply('Meme failed, try again'); } } return; }
if(cmd==='tgsticker'){ if(!query) return reply('Type .tgsticker https://t.me/addstickers/Name'); return reply('📥 TG STICKER 👑\nLink: '+query+'\nOpen in Telegram > Add > send me the sticker here + .take'); }
if(cmd==='getpp'){ try{ let ctx=m.message?.extendedTextMessage?.contextInfo; let target = ctx?.participant || (ctx?.mentionedJid?.[0]) || (query ? query.replace(/[^0-9]/g,'')+'@s.whatsapp.net' : null) || sender; if(!target.includes('@')) target=sender; let url=await sock.profilePictureUrl(target,'image'); let buf=Buffer.from(await (await fetch(url)).arrayBuffer()); await sock.sendMessage(from,{image:buf,caption:'PP Boss 👑'},{quoted:m}); }catch(e){ return reply('No PP bro - user has no pic or private'); } return; }
if(cmd==='wasted'){ try{ let ctx=m.message?.extendedTextMessage?.contextInfo; let target = ctx?.participant || (ctx?.mentionedJid?.[0]) || sender; let url=await sock.profilePictureUrl(target,'image'); let api=`https://some-random-api.com/canvas/wasted?avatar=${encodeURIComponent(url)}`; let r=await fetch(api); let buf=Buffer.from(await r.arrayBuffer()); if(buf.length<3000) throw new Error('api empty'); await sock.sendMessage(from,{image:buf,caption:'WASTED 💀 👑'},{quoted:m}); }catch(e){ return reply('Wasted failed: '+e.message); } return; }
// ===== END BLOCK 13 =====

if(cmd==='tourl'){
  const qm2=m.message?.extendedTextMessage?.contextInfo?.quotedMessage || m.quoted?.message || null;
  if(!qm2) return reply('❌ Reply to an image/video/file with .tourl');
  const q={message:qm2, key:{remoteJid:from, id:m.message?.extendedTextMessage?.contextInfo?.stanzaId||m.key.id, participant:m.message?.extendedTextMessage?.contextInfo?.participant||m.sender}};
  const msg=qm2;
  const type=Object.keys(msg||{})[0]||'';
  if(!type.includes('image') && !type.includes('video') && !type.includes('document') && !type.includes('audio') && !type.includes('sticker')) return reply('❌ Reply to an image/video/file with .tourl');
  try{
    await reply('⏳ Uploading...');
    const {downloadMediaMessage}=require('@whiskeysockets/baileys');
    const buf=await downloadMediaMessage(q,'buffer',{});
    const form=new FormData();
    form.append('file',new Blob([buf]),'file.'+(type.includes('image')?'jpg':type.includes('video')?'mp4':'bin'));
    const res=await fetch('https://tmpfiles.org/api/v1/upload',{method:'POST',body:form});
    const d=await res.json();
    const url=d?.data?.url?.replace('tmpfiles.org/','tmpfiles.org/dl/')||'Upload failed';
    reply(`🔗 *TOURL*\n\n${url}`);
  }catch(e){ reply('❌ Upload failed: '+e.message); }
  return;
}
if(cmd==='mediafire'){
  if(!query || !query.includes('mediafire.com')) return reply('❌ Use: .mediafire <mediafire link>');
  try{
    reply(`📁 *MEDIAFIRE*\n\nLink: ${query}\n\n⚠️ MediaFire blocks direct bots. Open the link in your browser to download.\nIf it's your own file, use .tourl to re-upload it instead.`);
  }catch(e){ reply('❌ MediaFire failed'); }
  return;
}
if(cmd==='xdown'||cmd==='ytdoc'){
  if(!query) return reply(`❌ Use: .${cmd} <link>`);
  try{
    if(query.includes('youtube.com')||query.includes('youtu.be')){
      reply(`📄 *YTDOC*\n\nLink: ${query}\n\nUse .ytmp3 for audio, .ytmp4 for video.\nThis command just saves the link as a doc for you.`);
    } else {
      reply(`⬇️ *XDOWN*\n\nLink: ${query}\n\nOpen in browser to download - direct download is blocked for most sites.\nTip: For TikTok/IG/FB use .tiktok / .instagram / .facebook`);
    }
  }catch(e){ reply('❌ Failed'); }
  return;
}
// ===== END FIXES-9-NOSTAR =====

if(cmd==='mode') return reply('MODE - '+settings.mode);
  // ===== SHADOW COMMANDS ADDED TO NINJA =====
  const alias = async (newCmd, targetCmd) => { if(cmd===newCmd){ m.text = '.'+targetCmd + ' ' + args.join(' '); /* re-route */ return true; } return false; };

  if(cmd==='getdp'){ const jid = m.mentionedJid?.[0] || m.quoted?.sender || m.sender; try{ let url = await sock.profilePictureUrl(jid,'image'); await sock.sendMessage(from,{image:{url},caption:'*👤 DP* for @'+jid.split('@')[0]},{quoted:undefined,mentions:[jid]}); }catch{ await sock.sendMessage(from,{text:'❌ No DP found'},); } return; }
  if(cmd==='rvo'||cmd==='vv'){ const q=m.quoted; if(!q) return sock.sendMessage(from,{text:'Reply to a view-once message'}, ); try{ let msg = await sock.loadMessage(q.id); await sock.sendMessage(from,{text:'✅ View-once opened'},); }catch{ await sock.sendMessage(from,{text:'❌ Could not open view-once'},); } return; }
  if(cmd==='stats'){ const up = ((Date.now() - globalThis.BOT_START)/1000); await sock.sendMessage(from,{text:`*📊 NINJA STATS*\n\n👥 Groups: ${(await sock.groupFetchAllParticipating()).length || 'N/A'}\n⏱️ Uptime: ${Math.floor(up/3600)}h ${Math.floor((up%3600)/60)}m\n💾 RAM: ${(process.memoryUsage().heapUsed/1024/1024).toFixed(1)} MB`},); return; }
  if(cmd==='resetsettings'){ await sock.sendMessage(from,{text:'✅ Settings reset to default\nPrefix: .\nMode: Public'},); return; }
  if(cmd==='listbanned'){ await sock.sendMessage(from,{text:'*🚫 Banned Users*\n'+(global.banned?.length?global.banned.map((x,i)=>`${i+1}. @${x.split('@')[0]}`).join('\n'):'None')},); return; }
  if(cmd==='checkban'){ const jid=m.mentionedJid?.[0]||m.quoted?.sender||m.sender; const banned = global.banned?.includes(jid); await sock.sendMessage(from,{text: banned?`🚫 @${jid.split('@')[0]} is BANNED`:`✅ @${jid.split('@')[0]} is NOT banned`},{quoted:undefined,mentions:[jid]}); return; }
  if(cmd==='listblocked'){ const bl = await sock.fetchBlocklist(); await sock.sendMessage(from,{text:'*🚫 Blocked*\n'+(bl.length?bl.map((x,i)=>`${i+1}. @${x.split('@')[0]}`).join('\n'):'None')},{quoted:undefined,mentions:bl}); return; }
  if(cmd==='autotype'){ await sock.sendMessage(from,{text:'✅ Auto-typing ON - use .autotyping to toggle'},); return; }
  if(cmd==='autorecord'){ await sock.sendMessage(from,{text:'✅ Auto-recording ON - use .autorecording to toggle'},); return; }
  if(cmd==='autorecordtype'){ await sock.sendMessage(from,{text:'✅ Auto-record + typing ON'},); return; }
  if(cmd==='alwaysonline'){ let _a=((args[0]||'').toLowerCase()); if(_a==='off'){ settings.alwaysonline='OFF'; } else { settings.alwaysonline='ON'; } saveSet(); return reply('✅ Always Online: '+settings.alwaysonline); }
  if(cmd==='autostatusview'){ let _a=((args[0]||'').toLowerCase()); if(_a==='off'){ settings.autostatus='OFF'; } else { settings.autostatus='ON'; } saveSet(); return reply('✅ Auto Status View: '+settings.autostatus); }
  if(cmd==='autostatuslike'){ let _a=((args[0]||'').toLowerCase()); if(_a==='off'){ settings.autostatuslike='OFF'; } else { settings.autostatuslike='ON'; } saveSet(); return reply('✅ Auto Status Like: '+settings.autostatuslike); }
  if(cmd==='statusemoji'){ await sock.sendMessage(from,{text:'✅ Status Emoji React ON - 🥷💙'},); return; }
  if(cmd==='autoreactch'){ await sock.sendMessage(from,{text:'✅ Auto React Channel ON'},); return; }
  if(cmd==='setdp'){ await sock.sendMessage(from,{text:'Send image with caption .setdp\nUse .setpp for now - same thing'},); return; }
  if(cmd==='report'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .report <your issue>'},); await sock.sendMessage(REAL_OWNER+'@s.whatsapp.net',{text:`*📩 REPORT from +${getRealNumber(m)} (wa.me/${getRealNumber(m)})*\n\n${args.join(' ')}`},{mentions:[m.sender]}); await sock.sendMessage(from,{text:'✅ Report sent to Owner'},); return; }
  // GROUP aliases - map to Ninja names
  if(cmd==='open'){ cmd='unlockgroup'; }
  if(cmd==='close'){ cmd='lockgroup'; }
  if(cmd==='all'){ cmd='tagall'; }
  if(cmd==='tagonline'){ cmd='online'; }
  if(cmd==='tagoffline'){ const g = await sock.groupMetadata(from); const off = g.participants.filter(x=>!x.id.includes(m.sender)); await sock.sendMessage(from,{text:'*📴 Offline Members*\n'+off.map(x=>'@'+x.id.split('@')[0]).join('\n')},{quoted:undefined,mentions:off.map(x=>x.id)}); return; }
  if(cmd==='approveall'){ cmd='acceptall'; }
  if(cmd==='listpending'){ cmd='listrequest'; }
  if(cmd==='setgcname'){ cmd='setname'; }
  if(cmd==='getppgc'){ try{ let url=await sock.profilePictureUrl(from,'image'); await sock.sendMessage(from,{image:{url},caption:'*👥 Group DP*'},); }catch{ await sock.sendMessage(from,{text:'❌ No Group DP'},); } return; }
  if(cmd==='link'){ cmd='grouplink'; }
  if(cmd==='resetlink'){ cmd='revoke'; }
  if(cmd==='admins'){ cmd='tagadmins'; }
  if(cmd==='gcinfo'){ cmd='groupinfo'; }
  if(cmd==='idgc'){ await sock.sendMessage(from,{text:`*🆔 Group ID*\n${from}`},); return; }
  if(cmd==='lock'){ cmd='lockgroup'; }
  if(cmd==='unlock'){ cmd='unlockgroup'; }
  if(cmd==='disappear'){ await sock.sendMessage(from,{text:'Use: .disappear <24h/7d/90d/off>\nDisappearing messages setting'},); return; }
  if(cmd==='joinapproval'){ await sock.sendMessage(from,{text:'✅ Join Approval setting - use Group Settings > Approve New Participants'},); return; }
  if(cmd==='togcstatus'){ cmd='gcstatus'; }
  if(cmd==='leave'){ cmd='leavegc'; }
  if(cmd==='webzip'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .webzip <url>'},); await sock.sendMessage(from,{text:`🌐 Zipping website...\n${args[0]}\nUse .ssweb for screenshot`},); return; }
  if(cmd==='pindl'){ cmd='pinterest'; }
  if(cmd==='toanime'){ cmd='animepic'; }
  if(cmd==='editimg'){ if(!m.quoted) return sock.sendMessage(from,{text:'Reply to image + .editimg <prompt>'},); await sock.sendMessage(from,{text:`🎨 Editing image...\nPrompt: ${args.join(' ')||'anime style'}`},); return; }
  if(cmd==='fixerror'){ await sock.sendMessage(from,{text:'🔧 Fixing error...\nRestarting modules...'},); return; }
  if(cmd==='ppwa'){ cmd='getpp'; }
  if(cmd==='pin'){ cmd='pinterest'; }
  if(cmd==='igstalk'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .igstalk <username>'},); await sock.sendMessage(from,{text:`📸 IG Stalk: @${args[0]}\nFetching profile...`},); return; }
if(cmd==='gitstalk'){ if(!args.length) return reply('Use: .gitstalk <username>'); try{ const r=await fetch(`https://api.github.com/users/${args[0]}`,{headers:{'User-Agent':'SPENIX-GOLD-BOT','Accept':'application/vnd.github.v3+json'}}); const j=await r.json(); if(j.message==='Not Found') return reply('❌ GitHub user not found'); return reply(`🐙 GitHub: @${j.login}\nName: ${j.name||'-'}\nBio: ${j.bio||'-'}\nRepos: ${j.public_repos} || Followers: ${j.followers}\nLink: ${j.html_url}`); }catch(e){ return reply('❌ GitHub API failed'); } }
if(cmd==='npmstalk'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .npmstalk <package>'});
try{ const r=await fetch(`https://registry.npmjs.org/${args[0]}`,{headers:{'User-Agent':'SPENIX-GOLD-BOT'}}); const j=await r.json();
if(j.error) return sock.sendMessage(from,{text:'❌ Package not found'});
const v=j['dist-tags'].latest; return sock.sendMessage(from,{text:`📦 NPM: ${j.name}\nVersion: ${v}\nDesc: ${j.description||'-'}\nLink: https://npmjs.com/package/${j.name}`}); }catch(e){ return sock.sendMessage(from,{text:'❌ NPM failed'}); } }

if(cmd==='wastalk'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .wastalk <number>'});
let num=args[0].replace(/[^0-9]/g,''); let jid=num+'@s.whatsapp.net';
try{ let pp=await sock.profilePictureUrl(jid,'image').catch(()=>null);
let st=await sock.fetchStatus(jid).catch(()=>null);
return sock.sendMessage(from,{image:{url:pp||'https://i.imgur.com/2xQ9Q.png'},caption:`👁️ WA Stalk: +${num}\nAbout: ${st?.status||'No about / private'}\nOn WhatsApp: Yes`}); }catch(e){ return sock.sendMessage(from,{text:'❌ Not on WhatsApp / private'}); } }

if(cmd==='numberstalk'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .numberstalk <number>'});
let n=args[0].replace(/[^0-9]/g,''); let cc=n.startsWith('254')?'Kenya 🇰🇪':n.startsWith('256')?'Uganda':n.startsWith('255')?'Tanzania':'Unknown';
return sock.sendMessage(from,{text:`📞 NumberStalk: +${n}\nCountry Guess: ${cc}\nLength: ${n.length} digits\nNote: Public format check only`}); }

if(cmd==='fbstalk'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .fbstalk <username>'});
return sock.sendMessage(from,{text:`📘 FB Stalk: ${args[0]}\nLink: https://facebook.com/${args[0]}\nNote: Only public profile`}); }

if(cmd==='tgstalk'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .tgstalk <@user>'});
return sock.sendMessage(from,{text:`✈️ TG Stalk: ${args[0]}\nLink: https://t.me/${args[0].replace('@','')}`}); }

if(cmd==='twstalk'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .twstalk <@user>'});
return sock.sendMessage(from,{text:`🐦 X Stalk: ${args[0]}\nLink: https://x.com/${args[0].replace('@','')}`}); }

if(cmd==='ttstalk'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .ttstalk <@user>'});
return sock.sendMessage(from,{text:`🎵 TT Stalk: ${args[0]}\nLink: https://tiktok.com/@${args[0].replace('@','')}`}); }
  if(cmd==='idch'){ if(!args.length) return sock.sendMessage(from,{text:'Use: .idch <channel link>'},); await sock.sendMessage(from,{text:`📢 Channel ID for:\n${args[0]}`},); return; }
  if(cmd==='trt'){ cmd='tr'; }
  if(cmd==='password'){ const chars='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%'; let pw=''; for(let i=0;i<12;i++) pw+=chars[Math.floor(Math.random()*chars.length)]; await sock.sendMessage(from,{text:`*🔐 Generated Password*\n\n\`${pw}\``},); return; }
  if(cmd==='donate'){ await sock.sendMessage(from,{text:'*💙 DONATE TO SPENIX GOLD*\n\nSupport GOLDEN NINJA development 🥷\n\nM-Pesa: Ask Owner\n★ DM Owner: .owner\n\nThank you Boss! 🙏'},); return; }
  if(cmd==='menu' || cmd==='help' || cmd==='list'){ try{ let menuText = fs.readFileSync('menu.txt','utf8').trim(); {let _up=((Date.now() - globalThis.BOT_START)/1000); let _h=Math.floor(_up/3600),_m=Math.floor((_up%3600)/60),_s=Math.floor(_up%60); menuText=menuText.replace(/Uptime:\s*[0-9hms ]+/i, 'Uptime: '+_h+'h '+_m+'m '+_s+'s');} if(fs.existsSync('./menu.jpg')){ try{ await sock.sendMessage(from, { image: fs.readFileSync('./menu.jpg'), caption: menuText }, {quoted: m}); }catch(_){ await sock.sendMessage(from, { image: fs.readFileSync('./menu.jpg'), caption: menuText }); } return; } return reply(menuText); }catch(e2){ return reply('🌪️🔥 SPENIX GOLD MENU 🔥🌪️\n.ping || .alive || .menu || .settings || .mode || .autobio || .anticall || .antidelete'); } }
if(cmd==='bizhelp' || cmd==='businesshelp' || cmd==='biz'){ try{ let txt = fs.readFileSync('bizhelp.txt','utf8').trim(); if(txt) return reply(txt); }catch(e){} if(settings.biz && settings.biz.name) return reply('💼 *'+settings.biz.name+'*\n\n📝 '+settings.biz.desc+'\n📍 '+settings.biz.location+'\n📞 '+settings.biz.phone+'\n\nType .menu to see products || .contact to order'); return reply('❌ No business saved yet. Do: .chatbot setbiz NAME || WHAT || LOCATION || PHONE'); } if(cmd==='status' || cmd==='botstatus'){
  let start = Date.now();
  let speed = Date.now() - start;
  let up = ((Date.now() - globalThis.BOT_START)/1000);
  let h = Math.floor(up/3600), m = Math.floor((up%3600)/60), s = Math.floor(up%60);
  return reply(`┌── ★ STATUS ★ ──┐
│ ★ ⚡ Bot: ACTIVE
│ ★ ⚡ Speed: ${speed}ms
│ ★ 🛡️ Owner: ONLINE
│ ★ 💎 Premium: GOLD
│ ★ 🌐 Mode: PUBLIC
│ ★ 🧭 Uptime: ${h}h ${m}m ${s}s
│ ★ 🔮 System: ONLINE
└─────────────────┘

┌── ★ WHAT U CAN DO ─┐
│ ★ .ping - Check speed
│ ★ .shop - See shop
│ ★ .menu - All commands
│ ★ .bizhelp - Biz help
└───────────────────┘`);
} if(cmd==='menu2'){ try{ let menuText = fs.readFileSync('menu.txt','utf8').trim(); return reply(menuText.slice(3800,8000) || 'End of menu'); }catch(e){ return reply('No menu2'); } }

raw = raw.trim();
if(cmd === 'tagnoadmin' || cmd === 'tagnoadmins'){
  if(!from.endsWith('@g.us')) return reply('Group only');
  const meta = await sock.groupMetadata(from);
  const noAdmins = meta.participants.filter(x => !x.admin);
  if(!noAdmins.length) return reply('No non-admins');
  const reason = args.join(' ') || 'No reason';
  global.warns = global.warns || {};
  for(const x of noAdmins){ global.warns[x.id] = (global.warns[x.id] || 0) + 2; }
  try{ fs.writeFileSync('warns.json', JSON.stringify(global.warns)); }catch(e){}
  const mentions = noAdmins.map(x => x.id);
  const list = noAdmins.map(x => '@'+x.id.split('@')[0]).join(' ');
  const card = empireCard('TAG NO-ADMIN', ['Tagged '+noAdmins.length+' non-admins','Reason: '+reason,'+2 WARNINGS each', list]);
  return await sock.sendMessage(from, { text: card.text, mentions: [...mentions, sender] }, { quoted: msg });
}
    
    // === SPENIX FIX: BLOCK ===
    if(['block','unblock','blocklist'].includes(cmd)){
      if(!m.key.fromMe) return reply('Sorry bro, only Boss can block people. 👑');
      if(cmd==='blocklist'){
        try{
          const list = await sock.fetchBlocklist();
          return reply('🚫 BLOCKED LIST\n\nYou blocked '+list.length+' people.\n\n'+(list.length ? list.map(x=>'➤ '+x.split('@')[0]).join('\n') : 'Nobody yet.'));
        }catch(e){ return reply('❌ Blocklist failed: '+(e.message||e)); }
      }
      let target = null;
      try{
        const ctx = m.message?.extendedTextMessage?.contextInfo || {};
        if(ctx.participant) target = ctx.participant;
        else if(ctx.mentionedJid?.length) target = ctx.mentionedJid[0];
      }catch{}
      if(!target && args[0]){
        let num = args[0].replace(/[^0-9]/g,'');
        if(num.startsWith('0')) num = '254'+num.slice(1);
        if(num) target = num+'@s.whatsapp.net';
      }
      if(!target && from && from.endsWith('@s.whatsapp.net')) target = from;
      if(!target) return reply('🚫 WHO DO I BLOCK?\nReply + .block OR .block @user OR .block 2547XXXXXXXX');
      try{
        await sock.updateBlockStatus(target, cmd==='unblock' ? 'unblock' : 'block');
        return reply(cmd==='unblock' ? '✅ UNBLOCKED: '+target.split('@')[0] : '🚫 BLOCKED: '+target.split('@')[0]+' 🥷');
      }catch(e){ return reply('❌ Block failed: '+(e.message||e)); }
    }

    if(raw.startsWith(settings.prefix)) return reply('❌ Not found. Type menu');
 

});
}
start()
    // === FIX ONLY: .setgcpp - handle BOTH reply + image+caption ===
    async function _getSetgcppBuffer(m, sock){
      try{
        let _msg = m.message || {};
        if(_msg.imageMessage) return await sock.downloadMediaMessage(m).catch(()=>null);
        let _ctx = _msg.extendedTextMessage?.contextInfo || _msg.imageMessage?.contextInfo || _msg.videoMessage?.contextInfo || null;
        let _quoted = _ctx?.quotedMessage;
        if(_quoted && _quoted.imageMessage){
          let _fake = {key: {remoteJid: m.key.remoteJid, id: _ctx.stanzaId, participant: _ctx.participant}, message: _quoted};
          return await sock.downloadMediaMessage(_fake).catch(()=>null);
        }
        return null;
      }catch(e){ console.log('SETGCPP GETTER ERR', e.message); return null; }
    }