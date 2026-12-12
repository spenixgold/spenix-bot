#!/bin/bash
clear
echo "================ NINJA LINK - PAIRING CODE ================"
echo "YOUR PAIRING CODE"
echo "GOLD CODE"
echo "Real WhatsApp code (use this in WhatsApp): GOLD-CODE"
echo "=========================================================="
echo ""
read -p "Enter number like 2547XXXXXXXX: " NUM
echo "Starting GOLDEN NINJA V2 // ASI..."
node bot.js --pairing-code GOLD-CODE --number $NUM
