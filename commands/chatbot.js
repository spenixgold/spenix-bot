const fs=require('fs'); const path=require('path');
const file=path.join(__dirname,'chatbot-settings.json');
function load(){try{return JSON.parse(fs.readFileSync(file,'utf8'))}catch{return {}}}
function save(d){fs.writeFileSync(file,JSON.stringify(d,null,2))}
module.exports={name:"chatbot",async run(sock,m,args,cmd){
const jid=m.key.remoteJid;
const isOwner=m.key.fromMe;
if(!isOwner) return sock.sendMessage(jid,{text:"Only Boss can change chatbot 👑"});
let db=load(); if(!db[jid]) db[jid]={mode:"on",biz:""};
let a1=(args[0]||"").toLowerCase();
let a2=(args[1]||"").toLowerCase();
const T=`╔════◇⭐◇════★\n`;
const L=`╠═══════★\n`;
const B=`╚═══════★`;
const bizDefault=`SPENIX GOLD - Bots + Services | Bots: Basic, Premium, Royal | Services: Setup, Pairing, Custom Menu, Fix Error | Order: .catalog > .price > .order | Payment: M-Pesa | Delivery: Same Day | Contact: .contact`;

// SET YOUR OWN BUSINESS
if(a1==="setbiz"){let t=args.slice(1).join(" "); if(!t) return sock.sendMessage(jid,{text:`${T}SET BUSINESS ☆\n${L}║ Example: ☆\n║ .chatbot setbiz We sell Premium Bot 1000 Ksh, M-Pesa 0712345678 ☆\n${B}`}); db[jid].biz=t; save(db); return sock.sendMessage(jid,{text:`${T}BUSINESS SAVED ☆\n${L}║ ✅ Saved! ☆\n║ ${t} ☆\n║ Now type .chatbot to see it ☆\n${B}`});}
if(a1==="mybiz"){return sock.sendMessage(jid,{text:`${T}MY BUSINESS ☆\n${L}║ ${db[jid].biz||"Not set yet"} ☆\n${B}`});}

// THIS IS THE CARD IN YOUR SCREENSHOT - NOW WITH EVERYTHING EXPLAINED HERE
if(!a1){
let cur=db[jid].mode.toUpperCase();
let mybiz=db[jid].biz||bizDefault;
return sock.sendMessage(jid,{text:
`${T}CHATBOT ☆\n${L}║ 🤖 Chatbot ☆\n║ Bot replies automatically with AI when someone chats it. ☆\n║ ☆\n║ 📊 Current: ${db[jid].mode==="off"?"❌ OFF":"✅ "+cur} ☆\n║ ☆\n║ 📋 2 MODES EXPLAINED HERE: ☆\n║ ☆\n║ 1️⃣ 💼 BUSINESS CHATBOT ☆\n║ For customers / shop ☆\n║ Explains EVERYTHING about YOUR business ☆\n║ Price, Catalog, Order, Payment, Delivery ☆\n║ Your Business: ${mybiz} ☆\n║ To ON: .chatbot business on ☆\n║ ☆\n║ 2️⃣ 🥷 NORMAL CHATBOT ☆\n║ For friends / normal chat ☆\n║ Replies fun, chill, like Ninja 😂 ☆\n║ To ON: .chatbot normal on ☆\n║ To ON Normal (short): .chatbot on ☆\n║ ☆\n║ ✏️ SET YOUR OWN BUSINESS HERE: ☆\n║ .chatbot setbiz [your info] ☆\n║ .chatbot mybiz = See your business ☆\n║ ☆\n║ To turn OFF: .chatbot off ☆\n${B}`});
}
if(a1==="business"&&a2==="on"){db[jid].mode="business";save(db);let b=db[jid].biz||bizDefault;return sock.sendMessage(jid,{text:`${T}BUSINESS CHATBOT ☆\n${L}║ ✅ TURNED ON 💼 ☆\n║ ${b} ☆\n${B}`});}
if(a1==="normal"&&a2==="on"){db[jid].mode="normal";save(db);return sock.sendMessage(jid,{text:`${T}NORMAL CHATBOT ☆\n${L}║ ✅ TURNED ON 🥷 ☆\n║ Fun & chill like Ninja 😂 ☆\n${B}`});}
if(a1==="on"){db[jid].mode="normal";save(db);return sock.sendMessage(jid,{text:`${T}CHATBOT ☆\n${L}║ ✅ TURNED ON ☆\n║ Mode: NORMAL 🥷 ☆\n║ Tip: Type .chatbot to see Business mode ☆\n${B}`});}
if(a1==="off"){db[jid].mode="off";save(db);return sock.sendMessage(jid,{text:`${T}CHATBOT ☆\n${L}║ ❌ TURNED OFF ☆\n${B}`});}
}};
