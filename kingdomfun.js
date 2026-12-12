// 👑 KINGDOM FUN - SPENIX GOLD
const pick = a => a[Math.floor(Math.random()*a.length)];
const JOKES = [
  "Why did the phone go to therapy? Too many missed calls 😂",
  "Why did the chicken join WhatsApp? To cross the chat 🐔",
  "My WiFi went down for 5 minutes today. So I had to talk to my family. They seem like nice people 😭",
  "Why don't skeletons fight each other? They don't have the guts 💀",
  "What do you call a fish without eyes? A fsh 🐟",
  "Why did the scarecrow win an award? He was outstanding in his field 🌾",
  "I told my computer I needed a break. Now it won't stop sending me KitKat ads 🍫",
  "Why did the maths book look sad? Too many problems 📚",
  "What did one wall say to the other? I'll meet you at the corner 🧱",
  "Why did the coffee file a police report? It got mugged ☕"
];
const JOKEZ = [
  "Bro your WiFi is so slow, even the loading bar gave up 😭",
  "Your phone is so hot, it needs its own fan 🔥",
  "You type so slow, the keyboard falls asleep ⌨️😴",
  "Your jokes are so dry, Sahara called for water 🏜️",
  "You are so funny, even Siri laughed... then crashed 🤖",
  "Bro your battery dies faster than my motivation on Monday 🔋😭"
];
const FACTS = [
  "Honey never spoils. Archaeologists found 3,000-year-old honey still good 🍯",
  "Bananas are berries, but strawberries aren't 🍌",
  "Octopuses have 3 hearts 🐙",
  "Your brain uses about 20% of your body's energy 🧠",
  "Sharks existed before trees 🦈🌳",
  "Hot water freezes faster than cold water sometimes - it's called the Mpemba effect 🧊",
  "There are more stars in the universe than grains of sand on Earth ✨",
  "A day on Venus is longer than a year on Venus 🪐"
];
const QUOTES = [
  "👑 'A king is not born, he is made.' - SPENIX GOLD",
  "🔥 'Don't wait for opportunity. Create it.'",
  "🥷 'Silence is the loudest reply.'",
  "💎 'Pressure makes diamonds.'",
  "🚀 'Dream big, work hard, stay humble.'",
  "👑 'Loyalty over everything.'",
  "⚡ 'Your only limit is you.'",
  "🌙 'Stars can't shine without darkness.'"
];
const COMPLIMENTS = [
  "You have main character energy 👑✨", "Your vibe is unmatched 🔥", "You are smarter than Google, no search needed 🧠",
  "Your smile could fix WiFi 😍", "You are the reason the group is fun 🎉", "You look like a whole movie star 🎬"
];
const INSULTS = [
  "You have the personality of a loading screen 😴", "Your brain has 1% battery and no charger 🪫",
  "You are proof that even mistakes can walk 🚶", "If laziness was a job, you'd be CEO 😂"
];
const ROASTS = [
  "🔥 Roast: Your comebacks are so slow, they arrive next week 📅",
  "🔥 Roast: You bring nothing to the table, not even the table 🪑",
  "🔥 Roast: Your WiFi signal is stronger than your arguments 📶",
  "🔥 Roast: You are like a software update - nobody asked for you, everybody ignores you 💻"
];
const FLIRTS = [
  "Are you WiFi? Because I'm really feeling the connection 📶😍",
  "Are you Google? Because you have everything I'm searching for 🔍❤️",
  "If you were a song, you'd be on repeat all day 🎵",
  "Do you have a map? I keep getting lost in your eyes 🗺️😍"
];
const RIZZ = [
  "Rizz level: 1000% 😎🔥 - Even the bot is blushing",
  "Smooth like butter, sharp like a ninja 🥷✨",
  "You didn't talk, you cast a spell 🪄❤️",
  "Certified Rizz Master - SPENIX approved 👑"
];
const SHAYARI = [
  "Teri muskurahat pe fida hai dil ❤️\nTu mile to lage, mil gayi manzil ✨",
  "Chandni raat mein chand se keh diya humne\nTumse zyada khoobsurat koi nahi 🌙",
  "Dil ki baat labon pe aayi nahi\nTumhe dekh ke neend aayi nahi 😍",
  "Tere bina zindagi adhoori hai\nTu jo mile to duniya poori hai 💖"
];
const GOODNIGHT = [
  "🌙 Goodnight Kingdom! Sleep like a King/Queen 👑💤\nTomorrow we conquer again 🔥",
  "🌙 Goodnight! May your dreams be as golden as SPENIX ✨\nDon't let the bed bugs bite 😴",
  "🌙 Goodnight fam! Phone on charge, dreams on gold mode 🔋👑"
];
const ROSEDAY = [
  "🌹 Happy Rose Day! A rose for you, because you make the Kingdom beautiful ❤️",
  "🌹 Roses are red, violets are blue, SPENIX GOLD is lucky to have you ❤️👑",
  "🌹 Sending you a virtual rose - keep it, it never wilts 🥀✨"
];
const ILOVEYOU = [
  "❤️ I love you too! SPENIX GOLD loves the Kingdom forever 👑❤️",
  "❤️ Aww! You just made the whole Kingdom blush 🥰",
  "❤️ Love you more! 3000 - Iron Man style ❤️🔥"
];

function getTarget(mm, args){
  const ctxInfo = mm?.message?.extendedTextMessage?.contextInfo || {};
  const mentioned = ctxInfo.mentionedJid || [];
  if(mentioned.length) return "@"+mentioned[0].split('@')[0];
  if(ctxInfo.participant) return "@"+ctxInfo.participant.split('@')[0];
  if(args && args.trim()) return args.trim().split(' ')[0];
  return "you";
}
async function handle(cmd, args, ctx){
  const {reply, mm} = ctx;
  const c = cmd.toLowerCase();
  const target = getTarget(mm, args);
  if(c==='joke'){ reply(`😂 *KINGDOM FUN - JOKE*\n\n${pick(JOKES)}`); return true; }
  if(c==='jokez'){ reply(`😂 *KINGDOM FUN - JOKEZ*\n\n${pick(JOKEZ)}`); return true; }
  if(c==='fact'){ reply(`🧠 *KINGDOM FUN - FACT*\n\n${pick(FACTS)}`); return true; }
  if(c==='quote'){ reply(`💬 *KINGDOM FUN - QUOTE*\n\n${pick(QUOTES)}`); return true; }
  if(c==='compliment'){ reply(`✨ *KINGDOM FUN - COMPLIMENT*\n\n${target} - ${pick(COMPLIMENTS)}`); return true; }
  if(c==='insult'){ reply(`😈 *KINGDOM FUN - INSULT*\n\n${target} - ${pick(INSULTS)}`); return true; }
  if(c==='roast'){ reply(`🔥 *KINGDOM FUN - ROAST*\n\n${target} - ${pick(ROASTS)}`); return true; }
  if(c==='flirt'){ reply(`😍 *KINGDOM FUN - FLIRT*\n\n${target} - ${pick(FLIRTS)}`); return true; }
  if(c==='rizz'){ reply(`😎 *KINGDOM FUN - RIZZ*\n\n${target} - ${pick(RIZZ)}`); return true; }
  if(c==='shayari'){ reply(`💖 *KINGDOM FUN - SHAYARI*\n\n${pick(SHAYARI)}`); return true; }
  if(c==='goodnight'){ reply(`🌙 *KINGDOM FUN - GOODNIGHT*\n\n${pick(GOODNIGHT)}`); return true; }
  if(c==='roseday'){ reply(`🌹 *KINGDOM FUN - ROSE DAY*\n\n${pick(ROSEDAY)}`); return true; }
  if(c==='iloveyou' || c==='i' && false){ reply(`❤️ *KINGDOM FUN*\n\n${pick(ILOVEYOU)}`); return true; }
  if(c==='ship'){
    const parts = (args||'').trim().split(/\s+/).filter(Boolean);
    const a = parts[0] || "You", b = parts[1] || "Crush";
    const pct = Math.floor(Math.random()*101);
    let msg = pct>80 ? "💍 MARRIAGE MATERIAL! Wedding loading..." : pct>50 ? "❤️ Good match! Go for it!" : pct>30 ? "🤔 Maybe... try harder" : "💔 Bro... run 😭";
    reply(`💘 *KINGDOM FUN - SHIP*\n\n${a} ❤️ ${b}\n\n💘 Love: ${pct}%\n${'❤️'.repeat(Math.ceil(pct/20))}${'🤍'.repeat(5-Math.ceil(pct/20))}\n\n${msg}`);
    return true;
  }
  if(c==='coupleapp' || c==='couple'){
    const parts = (args||'').trim().split(/\s+/).filter(Boolean);
    const a = parts[0] || "You", b = parts[1] || pick(["Rizz Queen","Ninja King","Golden Star","Crush"]);
    const pct = Math.floor(Math.random()*101);
    reply(`💑 *KINGDOM FUN - COUPLE APP*\n\n👤 ${a}\n❤️+\n👤 ${b}\n\n💘 Compatibility: ${pct}%\n${pct>70 ? "💍 PERFECT COUPLE! SPENIX approves 👑" : pct>40 ? "😍 Cute together!" : "😅 Just friends for now"}`);
    return true;
  }
  return false;
}
module.exports = { handle };
