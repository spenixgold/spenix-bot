const axios = require('axios');
const yts = require('yt-search');
const { Ytdl, Quality } = require('@distube/ytdl-core');
const { downloadMediaMessage } = require('@whiskeysockets/baileys');

// Helper to get buffer
async function getBuffer(url) {
  const res = await axios.get(url, { responseType: 'arraybuffer', timeout: 45000 });
  return Buffer.from(res.data);
}

async function handleMediaVault({ cmd, query, reply, sock, from, m }) {
  try {
    // 1. YTMP4 / VIDEO
    if (['ytmp4', 'video'].includes(cmd)) {
      if (!query) return reply(`Use: .${cmd} <link or name>`);
      await reply('⏳ Fetching video...');
      let url = query;
      if (!url.startsWith('http')) {
        const s = await yts(query);
        if (!s.videos.length) return reply('❌ No video found');
        url = s.videos[0].url;
      }
      const yt = new Ytdl();
      const info = await yt.getInfo(url);
      const stream = yt.download(info, { quality: Quality.HighestVideo, filter: { hasVideo: true, hasAudio: true } });
      const ch = []; for await (const c of stream) ch.push(c);
      await sock.sendMessage(from, { video: Buffer.concat(ch), mimetype: 'video/mp4', caption: 'GOLDEN NINJA V2' });
      return;
    }

    // 2. SOCIAL MEDIA (TikTok, IG, FB) via Nayan API
    if (['tiktok', 'tt', 'instagram', 'ig', 'facebook', 'fb'].includes(cmd)) {
      if (!query || !query.startsWith('http')) return reply(`Use: .${cmd} <url>`);
      await reply(`⏳ Fetching ${cmd} media...`);
      
      let endpoint = '';
      if (cmd === 'tiktok' || cmd === 'tt') endpoint = 'https://nayan-v1-tiktok.vercel.app/dl?url=';
      else if (cmd === 'instagram' || cmd === 'ig') endpoint = 'https://nayan-v1-instagram.vercel.app/dl?url=';
      else if (cmd === 'facebook' || cmd === 'fb') endpoint = 'https://nayan-v1-facebook.vercel.app/dl?url=';
      
      const res = await axios.get(endpoint + encodeURIComponent(query));
      const data = res.data;
      
      if (data.status !== true && !data.result) throw new Error('API returned empty');
      const mediaUrl = data.result?.url || data.video || data.result?.video_hd || (data.result && data.result[0] && data.result[0].url);
      if (!mediaUrl) throw new Error('No download link found');
      
      const buf = await getBuffer(mediaUrl);
      if (mediaUrl.includes('.mp4')) {
        await sock.sendMessage(from, { video: buf, mimetype: 'video/mp4', caption: 'GOLDEN NINJA V2' });
      } else {
        await sock.sendMessage(from, { image: buf, caption: 'GOLDEN NINJA V2' });
      }
      return;
    }

    // 3. APK
    if (cmd === 'apk') {
      if (!query) return reply('Use: .apk <app name>');
      await reply('⏳ Searching APK...');
      // Using a reliable apk search
      const res = await axios.get(`https://api.popcat.xyz/apk?q=${encodeURIComponent(query)}`);
      if (res.data.error) return reply('❌ APK not found');
      await reply(`📱 *${res.data.name}*\nDownloading...`);
      const buf = await getBuffer(res.data.download_url);
      await sock.sendMessage(from, { document: buf, mimetype: 'application/vnd.android.package-archive', fileName: `${res.data.name}.apk` });
      return;
    }

    // 4. ANIME / GIF / PINTEREST / PIXABAY
    if (['anime', 'gif', 'pinterest', 'pin', 'pixabay'].includes(cmd)) {
      if (!query && !['anime', 'gif'].includes(cmd)) return reply(`Use: .${cmd} <search>`);
      await reply('⏳ Fetching image...');
      let imgUrl = '';
      
      if (['anime', 'gif'].includes(cmd)) {
        const res = await axios.get(cmd === 'anime' ? 'https://nekos.best/api/v2/neko' : 'https://nekos.best/api/v2/hug');
        imgUrl = res.data.results[0].url;
      } else if (cmd === 'pixabay') {
        // Reliable public pixabay proxy
        const res = await axios.get(`https://pixabay.com/api/?key=13119377-fc7e10c6305a7de49da6ecb25&q=${encodeURIComponent(query)}&per_page=1`);
        if (!res.data.hits.length) throw new Error('No images');
        imgUrl = res.data.hits[0].webformatURL;
      } else {
        // Pinterest fallback using image search
        imgUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(query)}?nologo=true`;
      }
      
      const buf = await getBuffer(imgUrl);
      await sock.sendMessage(from, { image: buf, caption: 'GOLDEN NINJA V2' });
      return;
    }

    // 5. TOURL
    if (cmd === 'tourl') {
      const quotedMsg = m.message?.extendedTextMessage?.contextInfo?.quotedMessage;
      if (!quotedMsg) return reply('Reply to an image/video with .tourl');
      await reply('⏳ Uploading...');
      const buffer = await downloadMediaMessage({ message: quotedMsg }, 'buffer', {});
      
      // Tmpfiles upload via FormData
      const formData = new FormData();
      formData.append('file', new Blob([buffer]), 'upload.bin');
      const res = await fetch('https://tmpfiles.org/api/v1/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!data.data || !data.data.url) throw new Error('Upload failed');
      const directUrl = data.data.url.replace('tmpfiles.org/', 'tmpfiles.org/dl/');
      return reply(`🔗 *URL:*\n${directUrl}`);
    }

    // 6. RINGTONE / SPOTIFY (via YT Audio)
    if (['ringtone', 'spotify', 'song', 'music'].includes(cmd)) {
      if (!query) return reply(`Use: .${cmd} <song name>`);
      await reply('⏳ Fetching audio...');
      const s = await yts(query);
      if (!s.videos.length) return reply('❌ Not found');
      const yt = new Ytdl();
      const info = await yt.getInfo(s.videos[0].url);
      const stream = yt.download(info, { quality: Quality.HighestAudio, filter: { hasAudio: true, hasVideo: false } });
      const ch = []; for await (const c of stream) ch.push(c);
      await sock.sendMessage(from, { audio: Buffer.concat(ch), mimetype: 'audio/mpeg', fileName: 'GOLDEN-NINJA.mp3' });
      return;
    }

    // 7. YTDOC (YouTube Video as Document)
    if (cmd === 'ytdoc') {
      if (!query) return reply('Use: .ytdoc <link>');
      await reply('⏳ Downloading Video...');
      const yt = new Ytdl();
      const info = await yt.getInfo(query);
      const stream = yt.download(info, { quality: Quality.HighestVideo, filter: { hasVideo: true, hasAudio: true } });
      const ch = []; for await (const c of stream) ch.push(c);
      await sock.sendMessage(from, { document: Buffer.concat(ch), mimetype: 'video/mp4', fileName: info.videoDetails.title + '.mp4' });
      return;
    }

  } catch (e) {
    console.error('[MediaVault Error]', e.message);
    reply(`❌ Error: ${e.message.slice(0, 100)}`);
  }
}

module.exports = { handleMediaVault };
