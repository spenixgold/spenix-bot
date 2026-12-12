const { default: makeWASocket, useMultiFileAuthState } = require('@whiskeysockets/baileys');
const axios = require('axios');
const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// Helper to download image
const getBuf = async (url) => Buffer.from((await axios.get(url, { responseType: 'arraybuffer', timeout: 15000 })).data);

async function startExtras() {
    console.log('Extras Bot Starting...');
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    const sock = makeWASocket({ auth: state, printQRInTerminal: false });
    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('messages.upsert', async ({ messages }) => {
        const m = messages[0];
        if (!m.message || m.key.fromMe) return;
        
        const text = m.message.conversation || m.message.extendedTextMessage?.text || '';
        if (!text.startsWith('.')) return;
        
        const args = text.slice(1).trim().split(/ +/);
        const cmd = args.shift().toLowerCase();
        const _q = args.join(' ');
        const from = m.key.remoteJid;

        const reply = (msg) => sock.sendMessage(from, { text: msg }, { quoted: m });

        if (['pixabay', 'pinterest', 'pin', 'gif', 'apk'].includes(cmd)) {
            if (!_q && cmd !== 'gif') return reply(`Use: .${cmd} <search>`);
            
            await reply('⏳ Fetching...');
            try {
                if (cmd === 'apk') {
                    return reply(`🔗 APK Link: https://apkpure.com/search?q=${encodeURIComponent(_q)}`);
                } 
                
                if (cmd === 'gif') {
                    const r = await axios.get(`https://nekos.best/api/v2/hug`);
                    const buf = await getBuf(r.data.results[0].url);
                    return sock.sendMessage(from, { image: buf, caption: 'GOLDEN NINJA V2' });
                } 
                
                // Pixabay
                const r = await axios.get(`https://pixabay.com/api/?key=13119377-fc7e10c6305a7de49da6ecb25&q=${encodeURIComponent(_q)}&per_page=1`);
                if (r.data.hits && r.data.hits.length > 0) {
                    const buf = await getBuf(r.data.hits[0].webformatURL);
                    return sock.sendMessage(from, { image: buf, caption: 'GOLDEN NINJA V2' });
                } else {
                    return reply('❌ No images found.');
                }
            } catch(e) {
                return reply('❌ Search failed.');
            }
        }

        if (['mediafire', 'xdown', 'ytdoc', 'movie'].includes(cmd)) {
            if (!_q || !_q.startsWith('http')) return reply(`Use: .${cmd} <url>`);
            await reply(`⏳ Downloading ${cmd}...`);
            const out = path.join(__dirname, `doc_${Date.now()}.mp4`);
            exec(`yt-dlp -f "best[ext=mp4]/best" -o "${out}" "${_q}"`, async (err) => {
                if (err || !fs.existsSync(out)) return reply(`❌ Download failed.`);
                const buf = fs.readFileSync(out);
                fs.unlinkSync(out);
                await sock.sendMessage(from, { document: buf, mimetype: 'video/mp4', fileName: `${cmd}.mp4` });
            });
        }
    });
}

startExtras();
