#!/bin/bash
cd ~/spenix-bot
cp backups/bot-WORKING.js bot.js
cp backups/playarena.js playarena.js
cp backups/pixelforge.js pixelforge.js
cp backups/playarena-state.json playarena-state.json 2>/dev/null || true
echo "✅ RESTORED bot.js + playarena.js + pixelforge.js"
node --check bot.js && node --check playarena.js && node --check pixelforge.js && echo "✅ ALL CLEAN"
./restart.sh
echo "✅ BOT RESTARTED - test .rps rock and .fancy Spenix"
