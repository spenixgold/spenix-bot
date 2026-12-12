// 🥷 GOLDEN NINJA V2 // ASI — CARD ENGINE v4 — FULL PACK
// STANDALONE — DOES NOT TOUCH bot.js — TEST ONLY
function ninjaCard(title, status, what, usage, tip){
return `🌪️🔥 SPENIX GOLD 🔥🌪️
✦ ━━━━━━━━━━━━━ ✦
🥷 GOLDEN NINJA V2 // ASI
✦ ━━━━━━━━━━━━━ ✦
⚡ ${title}
╰─ Status: ${status}

🌪️ What it does:
│ ${what}

🔥 How to use:
${usage.split("\n").map(l=>`│ ${l}`).join("\n")}

╰─ ⚡ Tip: ${tip}

━━━━━━━━━━━━━━
👑 SPENIX GOLD • FIRE × WIND
🥷 ASI IS WATCHING...`
}
function menuCard(){
return `🌪️🔥 SPENIX GOLD 🔥🌪️
✦ ━━━━━━━━━━━━━ ✦
🥷 GOLDEN NINJA V2 // ASI
✦ ━━━━━━━━━━━━━ ✦
⚡ MAIN MENU — NINJA CONTROL
╰─ Status: 🟢 ONLINE • 194 Commands • FIRE × WIND

🌪️ What it does:
│ This is your village. Pick a power,
│ ninja will do it instantly.

🔥 FIRE — PROTECTION
│ .anticall .antidelete .antiviewonce
│ .block .ban .unban

🌪️ WIND — AUTOMATION
│ .autostatus .autotyping .autorecording
│ .chatbot .settings .mode

👑 OWNER — ONLY HOKAGE
│ .addsudo .delsudo .listsudo
│ .join .listgc .edit .save
│ .fullphoto .getprivacy .pair

💼 GOLD — BUSINESS
│ .biz .bizhelp .price .order

╰─ ⚡ Tip: Type .help <command>
   Example: .help anticall — ninja explains it

━━━━━━━━━━━━━━
👑 SPENIX GOLD • FIRE × WIND
🥷 ASI IS WATCHING...`
}
const CARDS = {
autorecording: (on) => ninjaCard("AUTO-RECORDING", on?"🟢 ON - Storm is recording":"🔴 OFF - Storm is calm", `When someone chats you, bot shows "recording..." like a storm brewing. Nobody knows it's a bot.`, `.autorecording on - turn storm ON\n.autorecording off - calm the storm`, `Combine with AUTO-TYPING for full Ghost Mode`),
anticall: (on) => ninjaCard("ANTI-CALL — FIRE WALL", on?"🟢 ON - Fire wall is up":"🔴 OFF - Calls allowed", `Fire wall stands at the gate. Any call comes in, fire cuts it before it rings. Boss is not disturbed.`, `.anticall on - raise fire wall\n.anticall off - lower fire wall\n.anticall set <text> - custom reply`, `Use in BUSINESS MODE. Money moves, no disturbance`),
antidelete: (on) => ninjaCard("ANTI-DELETE — WIND CATCH", on?"🟢 ON - Wind is catching":"🔴 OFF - Wind sleeping", `Someone deletes a message? Wind catches it before it vanishes. Ninja shows you in your DM.`, `.antidelete on - wind catches\n.antidelete off - let it go`, `Best in groups. See what they tried to hide`),
autostatus: (on) => ninjaCard("AUTO-STATUS — SHADOW EYE", on?"🟢 ON - Shadow eye watching":"🔴 OFF - Eye closed", `Shadow watches all statuses silently. Nobody knows you viewed. Like wind passing.`, `.autostatus on - open eye\n.autostatus off - close eye\n.autostatus react on - auto react`, `Turn on REACT to look active while you sleep`),
autotyping: (on) => ninjaCard("AUTO-TYPING — GHOST HAND", on?"🟢 ON - Ghost hand typing":"🔴 OFF - Hand resting", `Ghost hand types for you. People see "typing..." even when you are away. You look alive 24/7.`, `.autotyping on - ghost types\n.autotyping off - ghost rests`, `Pair with AUTO-RECORDING = invisible but alive`),
mode: (priv) => ninjaCard("BOT MODE — NINJA STANCE", priv?"🔒 PRIVATE - Only Hokage":"🌍 PUBLIC - Village can use", `Controls who can command the ninja. Public = village uses it. Private = only you, the Hokage.`, `.mode public - everyone\n.mode private - only you`, `Keep PRIVATE when testing new powers`),
settings: () => ninjaCard("NINJA SETTINGS — CONTROL ROOM", "🟢 ONLINE - 194 Commands", `Control room. See everything — typing, recording, status, anti-call, all in one place.`, `.settings - show all`, `Check this every morning like a Hokage`),
block: () => ninjaCard("BLOCK — FIRE SEAL", "🚫 READY - Fire seal ready", `Seal someone in fire. They cannot message the bot again. Fire seal is strong, use with care.`, `Reply + .block - seal them\n.block 2547... - seal number\n.unblock 2547... - unseal`, `Ninja will never block his master — you are safe`),
addsudo: () => ninjaCard("ADD SUDO — SHADOW CLONE", "👑 READY - Give shadow clone", `Give a trusted person ninja powers. They can use owner commands, but you are still Hokage.`, `.addsudo 2547... - give power\n.delsudo 2547... - take power\n.listsudo - see all`, `Only give to people you trust with your village`),
chatbot: (on) => ninjaCard("CHATBOT — ASI MIND", on?"🧠 ON - ASI is awake":"💤 OFF - ASI sleeping", `Ninja's brain wakes up. He answers people like a friend, even when you are offline. Fire + Wind + Brain = ASI.`, `.chatbot on - wake ASI\n.chatbot off - sleep ASI`, `ASI is what makes us different. Theirs just replies`),
pair: () => ninjaCard("PAIR — SUMMON NINJA", "📱 READY - Summon ready", `Summon a new ninja for a friend. Give them a code, they link WhatsApp, they get their own GOLDEN NINJA.`, `.pair 2547... - get code`, `Each ninja needs its own summon. Don't share yours`),
antiviewonce: (on) => ninjaCard("ANTI-VIEWONCE — EYE OF WIND", on?"🟢 ON - Wind saves view-once":"🔴 OFF - View-once vanishes", `Someone sends view-once photo? Wind catches it before it burns. Ninja saves it and sends to you.`, `.antiviewonce on - catch view-once\n.antiviewonce off - let it burn`, `Works for photos + videos. Ninja never blinks`),
fullphoto: () => ninjaCard("FULL PHOTO — TRUE FORM", "🖼️ READY - Show full photo", `Someone cropped their profile? Ninja pulls the FULL HD photo, no crop, no hiding. See their true form.`, `Reply to msg + .fullphoto\n.fullphoto 2547... - get their photo`, `Best for checking who is who in business`),
join: () => ninjaCard("JOIN — ENTER VILLAGE", "🚪 READY - Join group", `Ninja walks into any group with a link. He enters silently, like wind through a crack.`, `.join <group link> - ninja enters`, `Don't join too many at once. Ninja moves like shadow`),
listgc: () => ninjaCard("LIST GROUPS — VILLAGE MAP", "🗺️ READY - Show all groups", `Shows every group your ninja is in. Your whole village map in one card.`, `.listgc - show all groups`, `Use this to find where ninja is hiding`),
edit: () => ninjaCard("EDIT — REWRITE HISTORY", "✏️ READY - Edit sent msg", `Ninja rewrites a message he already sent. Like going back in time and changing the scroll.`, `Reply to bot msg + .edit <new text>`, `Only works on ninja's own messages`),
getprivacy: () => ninjaCard("GET PRIVACY — SEE THE MASK", "🎭 READY - Check privacy", `Shows someone's privacy settings — last seen, about, photo. See what mask they wear.`, `.getprivacy 2547... - check them`, `Respect it. Ninja sees, but doesn't expose`),
save: () => ninjaCard("SAVE — KEEP THE SCROLL", "💾 READY - Save contact", `Saves a person's contact instantly. No typing number, ninja does it for you.`, `Reply + .save <name> - save them`, `Save customers fast in BUSINESS MODE`),
ban: () => ninjaCard("BAN — EXILE FROM VILLAGE", "⛔ READY - Ban user", `Exile someone from using the bot. They are cast out of the village. Only Hokage can bring them back.`, `.ban 2547... - exile them\n.unban 2547... - bring back`, `Ban is for bot, Block is for WhatsApp. Different seals`),
unban: () => ninjaCard("UNBAN — BRING BACK", "✅ READY - Forgive", `Forgives an exiled user. They can use the bot again. Every ninja deserves a second chance.`, `.unban 2547... - forgive them`, `Check .listban to see who is exiled`),
delsudo: () => ninjaCard("DEL SUDO — TAKE CLONE BACK", "👑 READY - Remove power", `Takes ninja powers back from a shadow clone. They become normal again. You stay Hokage.`, `.delsudo 2547... - take power`, `Remove fast if someone misuses power`),
listsudo: () => ninjaCard("LIST SUDO — SHADOW ARMY", "👥 READY - Show clones", `Shows all your shadow clones — everyone who has owner powers.`, `.listsudo - show army`, `Keep army small. Few clones = strong village`),
unblock: () => ninjaCard("UNBLOCK — BREAK FIRE SEAL", "🔓 READY - Break seal", `Breaks the fire seal. Person can message the bot again. Fire calms, wind returns.`, `.unblock 2547... - unseal them`, `Use after you cool down. Ninja forgives`),
}
if(process.argv[2]==="test"){ console.log(menuCard()+"\n"); for(let k of Object.keys(CARDS)) console.log(CARDS[k](true)+"\n") }
module.exports = { CARDS, ninjaCard, menuCard }
