(async () => {
  const { Ytdl, Quality } = require('@distube/ytdl-core');
  const yts = require('yt-search');
  try {
    const s = await yts('Doja Cat');
    const v = s.videos?.[0];
    console.log('yt-search videos[0]:', v ? v.url : 'NONE');
    if (!v) return;
    const yt = new Ytdl();
    const info = await yt.getInfo(v.url);
    console.log('getInfo OK:', info.videoDetails.title.slice(0,50));
    const stream = yt.download(info, {
      quality: Quality.HighestAudio,
      filter: { hasAudio: true, hasVideo: false },
    });
    let got = 0;
    for await (const c of stream) { got += c.length; if (got > 65536) { stream.destroy(); break; } }
    console.log('stream bytes:', got);
  } catch (e) {
    console.log('ERROR:', e.message.slice(0,300));
    console.log('CODE :', e.code || '(none)');
  }
})();
