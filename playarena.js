// === PLAY ARENA - Batch 1 + Batch 2 - from menu.txt ===
const fs = require('fs');
const STATE_FILE = './playarena-state.json';
let games = {};
try{ if(fs.existsSync(STATE_FILE)) games = JSON.parse(fs.readFileSync(STATE_FILE,'utf8')||'{}'); }catch{}
function saveGames(){ try{ fs.writeFileSync(STATE_FILE, JSON.stringify(games)); }catch{} }
const R = a => a[Math.floor(Math.random()*a.length)];
const TRIVIA = [["Capital of Kenya?","Nairobi"],["2 + 2 x 3 = ?","8"],["Who sang 'Calm Down'?","Rema"],["Largest planet?","Jupiter"],["What is H2O?","Water"],["Capital of France?","Paris"],["How many days in leap year?","366"],["First president of Kenya?","Jomo Kenyatta"]];
const SCRAMBLE_WORDS = ["NINJA","GOLDEN","SPENIX","KENYA","MUSIC","LEGEND","EMPIRE","QUEEN","KING","PYTHON"];
const WORDLE_WORDS = ["GOLD","KING","NINJA","QUEEN","BRAVE","LIGHT","POWER","CROWN"];
const HANG_WORDS = ["SPENIX","GOLDEN","NINJA","KENYA","EMPIRE","LEGEND"];
const RIDDLES = [["I speak without a mouth and hear without ears. What am I?","Echo"],["What has keys but can't open locks?","Piano"],["The more you take, the more you leave behind. What?","Footsteps"],["What runs but never walks?","Water"]];
const WYR_Q = ["Be invisible OR fly?","Be rich OR famous?","Never sleep OR never eat?","Live in Nairobi OR Mombasa?","Have 1M now OR 10M in 10 years?"];
const TRUTHS = ["What's your biggest secret?","Who is your crush?","Last lie you told?","Most embarrassing moment?"];
const DARES = ["Send a voice note singing","Change your DP for 1hr","Text your crush 'hi'","Do 10 pushups and send proof"];
function card(t, lines){ try{ return empireCard(t, lines).text; }catch{ return lines.join("\n"); } }
function help(){ return card("🎮🔥 PLAY ARENA",["║ Batch 1: .trivia .scramble .wordle .hangman .guess .ttt .wyr","║ Batch 2: .rps .slots .truth .dare .dice .coinflip .8ball .riddle","║ Answer with: .ans <your answer>"]); }
function handle(cmd, args, ctx){
  const {reply, from} = ctx; const a=(args||"").trim(); const low=a.toLowerCase();
  if(cmd==="playarena"||cmd==="play"||cmd==="games") return reply(help()), true;
  if(cmd==="rps"){ if(!["rock","paper","scissors"].includes(low)) return reply(card("🎮🔥 PLAY ARENA",["║ Usage: .rps rock | paper | scissors"])), true;
    const bot=R(["rock","paper","scissors"]); const win=(low==="rock"&&bot==="scissors")||(low==="paper"&&bot==="rock")||(low==="scissors"&&bot==="paper"); const draw=low===bot;
    return reply(card("🎮🔥 PLAY ARENA",["║ ✊ You: "+low,"║ 🤖 Bot: "+bot,"║ Result: "+(draw?"🤝 DRAW":win?"🏆 YOU WIN!":"💀 BOT WINS")])), true; }
  if(cmd==="slots"||cmd==="slot"){ const s=["🍒","🍋","🔔","💎","👑","7️⃣","⭐"]; const r1=R(s),r2=R(s),r3=R(s); const win=r1===r2&&r2===r3;
    return reply(card("🎮🔥 PLAY ARENA",["║ 🎰 | "+r1+" | "+r2+" | "+r3+" |","║ Result: "+(win?"🎉 JACKPOT!":"Try again ninja")])), true; }
  if(cmd==="dice") return reply(card("🎮🔥 PLAY ARENA",["║ 🎲 You rolled: "+(Math.floor(Math.random()*6)+1)])), true;
  if(cmd==="coinflip"||cmd==="coin") return reply(card("🎮🔥 PLAY ARENA",["║ 🪙 Coin: "+R(["Heads","Tails"])])), true;
  if(cmd==="8ball"){ if(!a) return reply(card("🎮🔥 PLAY ARENA",["║ Usage: .8ball Will I be rich?"])), true;
    return reply(card("🎮🔥 PLAY ARENA",["║ ❓ Q: "+a,"║ 🎱 A: "+R(["Yes","No","Maybe","Definitely","Ask again","Never","100% Yes","Bro... no"])])), true; }
  if(cmd==="truth") return reply(card("🎮🔥 PLAY ARENA",["║ 😇 TRUTH: "+R(TRUTHS)])), true;
  if(cmd==="dare") return reply(card("🎮🔥 PLAY ARENA",["║ 😈 DARE: "+R(DARES)])), true;
  if(cmd==="wyr") return reply(card("🎮🔥 PLAY ARENA",["║ 🤔 WYR: "+R(WYR_Q),"║ Reply: .ans A or .ans B"])), true;
  if(cmd==="trivia"){ const [q,ans]=R(TRIVIA); games[from]={type:"trivia",ans:ans.toLowerCase()}; return reply(card("🎮🔥 PLAY ARENA",["║ 🧠 TRIVIA: "+q,"║ Reply: .ans <answer>"])), true; }
  if(cmd==="scramble"){ const w=R(SCRAMBLE_WORDS); const sc=w.split("").sort(()=>Math.random()-0.5).join(""); games[from]={type:"scramble",ans:w.toLowerCase()}; return reply(card("🎮🔥 PLAY ARENA",["║ 🔀 SCRAMBLE: "+sc,"║ Reply: .ans <word>"])), true; }
  if(cmd==="wordle"){ const w=R(WORDLE_WORDS); games[from]={type:"wordle",ans:w.toLowerCase(),tries:0}; return reply(card("🎮🔥 PLAY ARENA",["║ 🔤 WORDLE: "+w.length+" letters","║ Reply: .ans <word>"])), true; }
  if(cmd==="hangman"){ const w=R(HANG_WORDS); games[from]={type:"hangman",ans:w.toLowerCase(),guessed:[],lives:6}; return reply(card("🎮🔥 PLAY ARENA",["║ 🪓 HANGMAN: "+"_ ".repeat(w.length),"║ Lives: 6 | Reply: .ans <letter>"])), true; }
  if(cmd==="guess"){ const n=Math.floor(Math.random()*100)+1; games[from]={type:"guess",ans:n}; return reply(card("🎮🔥 PLAY ARENA",["║ 🔢 GUESS: 1-100","║ Reply: .ans <number>"])), true; }
  if(cmd==="riddle"){ const [q,ans]=R(RIDDLES); games[from]={type:"riddle",ans:ans.toLowerCase()}; return reply(card("🎮🔥 PLAY ARENA",["║ 🧩 RIDDLE: "+q,"║ Reply: .ans <answer>"])), true; }
  if(cmd==="ttt"||cmd==="tictactoe"){ games[from]={type:"ttt",board:Array(9).fill(" "),turn:"X"}; return reply(card("🎮🔥 PLAY ARENA",["║ ❌⭕ TICTACTOE:","║ 1 2 3","║ 4 5 6","║ 7 8 9","║ You are X, reply: .ans <1-9>"])), true; }
  if(cmd==="ans"){
    const st=games[from]; if(!st) return reply(card("🎮🔥 PLAY ARENA",["║ No active game. Start one: .trivia .scramble .wordle .hangman .guess .riddle .ttt"])), true;
    if(st.type==="hangman"){ const letter=low[0]; if(!letter) return reply(card("🎮🔥 PLAY ARENA",["║ Send a letter: .ans a"])), true;
      if(st.guessed.includes(letter)) return reply(card("🎮🔥 PLAY ARENA",["║ Already guessed: "+letter])), true;
      st.guessed.push(letter); if(!st.ans.includes(letter)) st.lives--;
      const disp=st.ans.split("").map(c=>st.guessed.includes(c)?c.toUpperCase():"_").join(" ");
      if(!disp.includes("_")){ delete games[from]; saveGames(); return reply(card("🎮🔥 PLAY ARENA",["║ 🏆 YOU WIN! Word: "+st.ans.toUpperCase()])), true; }
      if(st.lives<=0){ delete games[from]; saveGames(); return reply(card("🎮🔥 PLAY ARENA",["║ 💀 GAME OVER! Word was: "+st.ans.toUpperCase()])), true; }
      return reply(card("🎮🔥 PLAY ARENA",["║ 🪓 "+disp,"║ Lives: "+st.lives+" | Guessed: "+st.guessed.join(",")])), true; }
    if(st.type==="guess"){ const n=parseInt(a); if(isNaN(n)) return reply(card("🎮🔥 PLAY ARENA",["║ Send a number: .ans 50"])), true;
      if(n===st.ans){ delete games[from]; saveGames(); return reply(card("🎮🔥 PLAY ARENA",["║ 🎉 CORRECT! It was "+st.ans])), true; }
      return reply(card("🎮🔥 PLAY ARENA",["║ "+(n<st.ans?"📈 HIGHER":"📉 LOWER")+" | Try again: .ans <number>"])), true; }
    if(st.type==="ttt"){ const pos=parseInt(a)-1; if(isNaN(pos)||pos<0||pos>8||st.board[pos]!==" ") return reply(card("🎮🔥 PLAY ARENA",["║ Invalid move. .ans 1-9 empty cell"])), true;
      st.board[pos]="X"; const empty=st.board.map((v,i)=>v===" "?i:-1).filter(i=>i>=0); if(empty.length) st.board[R(empty)]="O";
      const b=st.board; const disp="║ "+b.slice(0,3).join(" | ")+"\n║ "+b.slice(3,6).join(" | ")+"\n║ "+b.slice(6,9).join(" | ");
      const wins=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
      for(const [x,y,z] of wins){ if(b[x]!==" "&&b[x]===b[y]&&b[y]===b[z]){ delete games[from]; saveGames(); return reply(card("🎮🔥 PLAY ARENA",[disp,"║ Result: "+(b[x]==="X"?"🏆 YOU WIN!":"💀 BOT WINS")])), true; } }
      if(!b.includes(" ")){ delete games[from]; saveGames(); return reply(card("🎮🔥 PLAY ARENA",[disp,"║ 🤝 DRAW"])), true; }
      return reply(card("🎮🔥 PLAY ARENA",[disp,"║ Your move: .ans <1-9>"])), true; }
    if(low===st.ans){ delete games[from]; saveGames(); return reply(card("🎮🔥 PLAY ARENA",["║ 🏆 CORRECT! Answer: "+st.ans.toUpperCase()])), true; }
    if(st.type==="wordle"){ st.tries++; if(st.tries>=5){ delete games[from]; saveGames(); return reply(card("🎮🔥 PLAY ARENA",["║ 💀 OUT OF TRIES! Word was: "+st.ans.toUpperCase()])), true; } return reply(card("🎮🔥 PLAY ARENA",["║ ❌ Wrong! Tries left: "+(5-st.tries)])), true; }
    return reply(card("🎮🔥 PLAY ARENA",["║ ❌ Wrong! Try again: .ans <answer>"])), true;
  }
  return false;
}
module.exports = { handle };
