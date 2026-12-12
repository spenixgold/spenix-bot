const fs=require('fs');
const t=fs.readFileSync('bot.js','utf8');
const cmds=['add','kick','kickall','promote','demote','mute','unmute','lockgroup','unlockgroup','revoke','grouplink','setname','setdesc','setgcpp','gcstatus','newgroup','leavegc','groupinfo','staff','jid','tagall','tag','hidetag','tagadmins','online','onlineusers','onlineadmins','welcome','goodbye','rules','poll','afk','antilink','antitag','antibot','antibadword','antispam','slowmode','warn','warnings','enable','disable','acceptall','rejectall','listrequest','linkinfo','checkwarn','resetwarn','tagnotadmin','promoteme','say','promote'];
console.log('=== LISTENER CHECK ===');
console.log('Has EMPIRE CARD HELPER:', t.includes('EMPIRE CARD HELPER'));
console.log('Has EMPIRE GROUP BLOCK:', t.includes('EMPIRE GROUP COMMANDS - CARDS'));
console.log('Has messages.upsert listener:', t.includes('messages.upsert') || t.includes('messages_upsert'));
console.log('Has cmd parse:', t.includes("cmd===") || t.includes('cmd ==='));
console.log('---');
// Where is empire block vs early return?
let empirePos=t.indexOf('EMPIRE GROUP COMMANDS');
let firstReturn=t.indexOf('return reply');
console.log('Empire block position:', empirePos);
console.log('First return position:', firstReturn);
console.log(empirePos!==-1 && empirePos < firstReturn ? '✅ Empire block is BEFORE first return - REACHABLE' : '❌ Empire block AFTER return / BLOCKED - commands will NOT run');
// Check each cmd is in block
let block=t.slice(empirePos, empirePos+8000);
for(let c of cmds){
  let inBlock = block.includes(`'${c}'`) || block.includes(`cmd==='${c}'`);
  let anywhere = t.includes(c);
  console.log((inBlock?'✅':'❌')+' '+c+' | in EMPIRE block: '+inBlock+' | anywhere in file: '+anywhere);
}
console.log('---');
console.log('Total lines:', t.split('\n').length);
console.log('Check for duplicate promoteme:', (t.match(/promoteme/g)||[]).length);
