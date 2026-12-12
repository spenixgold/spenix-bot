const { default: makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion } = require('@whiskeysockets/baileys');
const readline = require('readline');
const pino = require('pino');

async function start() {
  const { version } = await fetchLatestBaileysVersion();
  const { state, saveCreds } = await useMultiFileAuthState('auth');
  const sock = makeWASocket({
    version,
    auth: state,
    logger: pino({ level: 'silent' }),
    printQRInTerminal: false,
    browser: ['Chrome', 'Chrome', '1.0'],
    syncFullHistory: false,
    markOnlineOnConnect: false,
    generateHighQualityLinkPreview: false,
  });
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', ({ connection }) => {
    console.log('CONNECTION:', connection);
    if (connection === 'open') { console.log('✅ LINKED AS N1NJ4KEY! Ctrl+C then node bot.js'); process.exit(0); }
    // DO NOT auto-restart here - that was killing us
  });

  console.log('Waiting 10s for stable handshake...');
  await new Promise(r => setTimeout(r, 10000));
  console.log('Socket ready - requesting code now');

  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const num = await new Promise(res => rl.question('Enter MAIN number: ', res));
  rl.close();

  // Keep requesting fresh code every 40s until you link
  setInterval(async () => {
    try {
      const code = await sock.requestPairingCode(num.trim().replace(/[^0-9]/g,''));
      console.log('\n==== NEW PAIR CODE: ' + code + ' ==== USE THIS ONE NOW ====\n');
    } catch(e) { console.log('Code refresh failed, socket still alive, retrying...', e.message); }
  }, 40000);

  const firstCode = await sock.requestPairingCode(num.trim().replace(/[^0-9]/g,''));
  console.log('\n==== YOUR PAIR CODE: ' + firstCode + ' ==== TYPE THIS ON MAIN PHONE NOW ====\n');
  console.log('Keep this Termux open. If this code expires, a NEW one will print every 40s - use the LATEST one.');
}
start().catch(e => console.log('ERROR:', e.message));
