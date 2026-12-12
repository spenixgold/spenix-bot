const fs=require('fs');
const F='./premium1.json';
function load(){ let d={autoreply:{on:false,text:''},away:{on:false,text:'',since:0},schedules:[],filters:{},persona:{on:false,text:''},ghost:{on:false}}; try{ let f=JSON.parse(fs.readFileSync(F,'utf8')); return {...d, ...f, autoreply:{...d.autoreply, ...(f.autoreply||{})}, away:{...d.away, ...(f.away||{})}, persona:{...d.persona, ...(f.persona||{})}, ghost:{...d.ghost, ...(f.ghost||{})}, filters:f.filters||{}, schedules:f.schedules||[]}; }catch(e){ return d; } }
function save(s){ fs.writeFileSync(F,JSON.stringify(s,null,2)); }
function parseTime(t){ t=(t||'').toLowerCase(); let m=t.match(/^(\d+)(s|sec|secs|m|min|mins|h|hr|hrs)$/); if(!m) return 0; let n=parseInt(m[1]); let u=m[2]; if(u.startsWith('s')) return n*1000; if(u.startsWith('m')) return n*60*1000; return n*60*60*1000; }
async function run({cmd,query,reply,from,sock,owner}){
 if(!owner) return reply('❌ Owner only');
 let s=load(); let txt=(query||'').trim();
 if(cmd==='autoreply'){
  if(!txt) return reply('🤖 AUTOREPLY\n\nStatus: '+(s.autoreply.on?'✅ ON':'❌ OFF')+'\nCurrent: '+(s.autoreply.text||'Not set yet')+'\n\nUse:\n.autoreply <message>\n.autoreply on\n.autoreply off');
  if(txt.toLowerCase()==='on'){ s.autoreply.on=true; save(s); return reply('✅ 🤖 AUTOREPLY TURNED ON\n\nReply:\n'+(s.autoreply.text||'Hello! Welcome to SPENIX GOLD 👑')); }
  if(txt.toLowerCase()==='off'){ s.autoreply.on=false; save(s); return reply('❌ 🤖 AUTOREPLY TURNED OFF'); }
  s.autoreply={on:true,text:txt}; save(s); return reply('✅ 🤖 AUTOREPLY SAVED + ON\n\n"'+txt+'"');
 }
 if(cmd==='away'){
  if(!txt) return reply('🌙 AWAY MODE\n\nStatus: '+(s.away.on?'✅ ON':'❌ OFF')+'\nMessage: '+(s.away.text||'Not set')+'\n\nUse:\n.away <message>\n.away off');
  if(txt.toLowerCase()==='off'){ s.away={on:false,text:'',since:0}; save(s); return reply('✅ 🌙 WELCOME BACK!\n\n❌ Away mode is OFF.'); }
  s.away={on:true,text:txt,since:Date.now()}; save(s); return reply('🌙 ✅ YOU ARE NOW AWAY\n\n"'+txt+'"\n\nBack: .away off');
 }
 if(cmd==='schedule'){
  if(!txt) return reply('⏰ SCHEDULE MESSAGE\n\nUse:\n.schedule 10min <msg>\n.schedule list\n.schedule cancel 1\n\nSaved: '+s.schedules.length);
  if(txt.toLowerCase()==='list'){ if(!s.schedules.length) return reply('⏰ ❌ No scheduled messages.'); return reply('⏰ ✅ YOUR SCHEDULED MESSAGES\n\n'+s.schedules.map((x,i)=>(i+1)+'. In '+Math.max(0,Math.round((x.at-Date.now())/60000))+' min - '+x.text).join('\n')); }
  if(txt.toLowerCase().startsWith('cancel')){ let n=parseInt(txt.split(' ')[1])-1; if(isNaN(n)||!s.schedules[n]) return reply('❌ No such number.\nCheck: .schedule list'); let r=s.schedules.splice(n,1)[0]; save(s); return reply('✅ Cancelled:\n"'+r.text+'"'); }
  let parts=txt.split(/\s+/); let ms=parseTime(parts[0]); if(!ms) return reply('❌ Time not understood.\nUse: 10s, 10min, 1h'); let msgText=parts.slice(1).join(' '); if(!msgText) return reply('❌ No message.\nExample:\n.schedule 10min Hello'); let item={at:Date.now()+ms,to:from,text:msgText}; s.schedules.push(item); save(s);
  setTimeout(async()=>{ try{ let cur=load(); cur.schedules=cur.schedules.filter(x=>x.at!==item.at||x.text!==item.text); save(cur); await sock.sendMessage(item.to,{text:'⏰ SCHEDULED MESSAGE\n\n'+item.text}); }catch(e){} },ms);
  return reply('✅ ⏰ SCHEDULED!\n\nIn: '+parts[0]+'\nMessage:\n"'+msgText+'"');
 }
 if(cmd==='filter'){
  if(!txt) return reply('🔍 FILTER\n\nUse:\n.filter hi Hello! Welcome to SPENIX GOLD 👑\n.filter list\n.filter del hi');
  if(txt.toLowerCase()==='list'){ let k=Object.keys(s.filters||{}); if(!k.length) return reply('🔍 ❌ No filters yet.'); return reply('🔍 ✅ YOUR FILTERS\n\n'+k.map(k=>'• '+k+' → '+s.filters[k]).join('\n')); }
  if(txt.toLowerCase().startsWith('del ')){ let k=txt.slice(4).trim().toLowerCase(); if(!s.filters[k]) return reply('❌ No filter for: '+k); delete s.filters[k]; save(s); return reply('✅ 🔍 Filter deleted: '+k); }
  let sp=txt.split(/\s+/); let k=sp[0].toLowerCase(); let v=sp.slice(1).join(' '); if(!v) return reply('❌ No reply text.\nExample:\n.filter hi Hello'); s.filters=s.filters||{}; s.filters[k]=v; save(s); return reply('✅ 🔍 Filter saved!\n\n"'+k+'" → "'+v+'"');
 }
 if(cmd==='persona'){
  if(!txt) return reply('🎭 PERSONA\n\nStatus: '+(s.persona.on?'✅ ON':'❌ OFF')+'\nCurrent: '+(s.persona.text||'Not set')+'\n\nUse:\n.persona <how bot talks>\n.persona off');
  if(txt.toLowerCase()==='off'){ s.persona={on:false,text:''}; save(s); return reply('❌ 🎭 Persona OFF'); }
  s.persona={on:true,text:txt}; save(s); return reply('✅ 🎭 Persona saved + ON\n\n"'+txt+'"');
 }
 if(cmd==='ghost'){
  if(!txt) return reply('👻 GHOST MODE\n\nWhat it does:\nWhen ON, bot is 100% QUIET to everyone except YOU.\n\nEven if they send:\n.menu, hi, .ping, hello\nThey get NOTHING back.\n\nStatus: '+(s.ghost.on?'✅ ON - Bot is invisible':'❌ OFF - Bot replies normally')+'\n\nHow to use:\n.ghost on - Go invisible\n.ghost off - Come back\n\nOwner still works:\nYou can still use .menu, .ghost off, etc.');
  if(txt.toLowerCase()==='on'){ s.ghost={on:true}; save(s); return reply('✅ 👻 Ghost ON\n\nBot is quiet. No auto-reply / away.'); }
  if(txt.toLowerCase()==='off'){ s.ghost={on:false}; save(s); return reply('❌ 👻 Ghost OFF\n\nBot is back to normal.'); }
  return reply('❌ Use: .ghost on / .ghost off');
 }
}
async function checkAuto({from,sock,fromMe,isGroup,text}){
 try{
  if(fromMe||isGroup) return false;
  let s=load();
  if(s.ghost&&s.ghost.on) return false;
  let t=(text||'').toLowerCase().trim();
  if(t&&s.filters&&s.filters[t]){ await sock.sendMessage(from,{text:s.filters[t]}); return true; }
  if(s.away.on&&s.away.text){ await sock.sendMessage(from,{text:'🌙 I am AWAY\n\n'+s.away.text}); return true; }
  if(s.autoreply.on&&s.autoreply.text){ await sock.sendMessage(from,{text:s.autoreply.text}); return true; }
 }catch(e){} return false;
}
module.exports={run,checkAuto};

// === RESTORE SCHEDULES AFTER RESTART ===
module.exports.restoreSchedules = async (sock) => {
  try{
    let s = load();
    for(let item of (s.schedules||[])){
      let ms = Math.max(0, item.at - Date.now());
      setTimeout(async()=>{
        try{
          let cur = load();
          cur.schedules = cur.schedules.filter(x=>x.at!==item.at||x.text!==item.text);
          save(cur);
          await sock.sendMessage(item.to, {text:'⏰ SCHEDULED MESSAGE\n\n'+item.text});
        }catch(e){}
      }, ms);
    }
    console.log('✅ Restored '+(s.schedules||[]).length+' schedules');
  }catch(e){ console.log('schedule restore fail', e.message); }
};
