#!/bin/bash
cd ~/spenix-bot
mkdir -p backups
# Keep only last 5 backups so Termux doesn't fill up
ls -t backups/bot-*.js 2>/dev/null | tail -n +6 | xargs -r rm
cp bot.js "backups/bot-$(date +%Y-%m-%d_%H-%M-%S).js"
echo "✅ BACKED UP: backups/bot-$(date +%Y-%m-%d_%H-%M-%S).js"
node --check bot.js || { echo "❌ SYNTAX ERROR - NOT RESTARTING, old bot still running"; exit 1; }
pm2 restart golden-ninja --update-env
echo "✅ GOLDEN NINJA RESTARTED"
