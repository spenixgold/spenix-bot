console.log("TEST START");
process.on("unhandledRejection", e => console.log("REJECTION:", e.message));
async function start(){
  console.log("FETCH VERSION...");
  const {default:makeWASocket, useMultiFileAuthState, fetchLatestBaileysVersion} = require('@whiskeysockets/baileys');
  const {version} = await fetchLatestBaileysVersion();
  console.log("VERSION:", version);
  const {state, saveCreds} = await useMultiFileAuthState('auth');
  const sock = makeWASocket({version, auth: state, printQRInTerminal: false, browser: ['Windows','Chrome','120.0.0.0']});
  sock.ev.on('creds.update', saveCreds);
  sock.ev.on('connection.update', u => console.log("CONNECTION:", u.connection, u.lastDisconnect?.error?.message || ''));
}
start().catch(e => console.log("START FAIL:", e.message));
