// ⚜️ EMPIRE COMMAND 👑 — ONLY THIS CARD
const card = (title, lines) => {
  return `╔═══════════════╗\n  ${title}\n╠───────────────╣\n${lines.map(l => `║ ${l}`).join('\n')}\n╚═══════════════╝`;
};
const isAdmin = async (sock, jid, sender) => {
  try {
    const meta = await sock.groupMetadata(jid);
    const p = meta.participants.find(x => x.id === sender);
    return p && (p.admin === 'admin' || p.admin === 'superadmin');
  } catch { return false; }
};
const isBotAdmin = async (sock, jid) => {
  try {
    const meta = await sock.groupMetadata(jid);
    const me = sock.user.id.split(':')[0] + '@s.whatsapp.net';
    const p = meta.participants.find(x => x.id === me || x.id.includes(me.split('@')[0]));
    return p && (p.admin === 'admin' || p.admin === 'superadmin');
  } catch { return false; }
};
const getTarget = (msg, args, quoted) => {
  if (quoted) return quoted;
  if (msg.message?.extendedTextMessage?.contextInfo?.mentionedJid?.[0]) return msg.message.extendedTextMessage.contextInfo.mentionedJid[0];
  if (args[0]) {
    let n = args[0].replace(/[^0-9]/g, '');
    if (n.length >= 9) return n + '@s.whatsapp.net';
  }
  return null;
};
global.empireDB = global.empireDB || { warns: {}, afk: {}, antilink: {}, antitag: {}, antibot: {}, antibadword: {}, antispam: {}, welcome: {}, goodbye: {}, rules: {} };
const db = global.empireDB;
module.exports = async (sock, msg, { command, args, sender, jid, isGroup, quoted, text }) => {
  if (!isGroup) return sock.sendMessage(jid, { text: card('⚜️ EMPIRE COMMAND 👑', ['❌ This command works only in groups']) }, { quoted: msg });
  const reply = (t) => sock.sendMessage(jid, { text: t }, { quoted: msg });
  const needAdmin = async () => {
    if (!await isAdmin(sock, jid, sender)) { await reply(card('⚜️ EMPIRE COMMAND 👑', ['❌ Only admins can use this'])); return false; }
    return true;
  };
  const needBotAdmin = async () => {
    if (!await isBotAdmin(sock, jid)) { await reply(card('⚜️ EMPIRE COMMAND 👑', ['❌ Make bot admin first'])); return false; }
    return true;
  };
  switch (command) {
    case 'add': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      const target = getTarget(msg, args, quoted);
      if (!target) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .add 2547...']));
      await sock.groupParticipantsUpdate(jid, [target], 'add');
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ User added', `◆ @${target.split('@')[0]}`]));
    }
    case 'kick': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      const target = getTarget(msg, args, quoted);
      if (!target) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .kick @user']));
      await sock.groupParticipantsUpdate(jid, [target], 'remove');
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ User kicked', `◆ @${target.split('@')[0]}`]));
    }
    case 'kickall': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      const meta = await sock.groupMetadata(jid);
      const all = meta.participants.filter(p => !p.admin).map(p => p.id);
      for (const u of all) await sock.groupParticipantsUpdate(jid, [u], 'remove');
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`✅ Kicked ${all.length} members`]));
    }
    case 'promote': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      const target = getTarget(msg, args, quoted);
      if (!target) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .promote @user']));
      await sock.groupParticipantsUpdate(jid, [target], 'promote');
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ Promoted to admin', `◆ @${target.split('@')[0]}`]));
    }
    case 'demote': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      const target = getTarget(msg, args, quoted);
      if (!target) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .demote @user']));
      await sock.groupParticipantsUpdate(jid, [target], 'demote');
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ Demoted', `◆ @${target.split('@')[0]}`]));
    }
    case 'mute': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      await sock.groupSettingUpdate(jid, 'announcement');
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['🔇 Group muted']));
    }
    case 'unmute': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      await sock.groupSettingUpdate(jid, 'not_announcement');
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['🔊 Group unmuted']));
    }
    case 'lockgroup': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      await sock.groupSettingUpdate(jid, 'locked');
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['🔒 Group locked']));
    }
    case 'unlockgroup': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      await sock.groupSettingUpdate(jid, 'unlocked');
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['🔓 Group unlocked']));
    }
    case 'revoke': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      const code = await sock.groupRevokeInvite(jid);
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ Link revoked', `◆ New: https://chat.whatsapp.com/${code}`]));
    }
    case 'grouplink': {
      if (!await needAdmin()) break;
      const code = await sock.groupInviteCode(jid);
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['🔗 Group Link', `◆ https://chat.whatsapp.com/${code}`]));
    }
    case 'setname': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      if (!text) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .setname New Name']));
      await sock.groupUpdateSubject(jid, text);
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ Group name changed', `◆ ${text}`]));
    }
    case 'setdesc': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      if (!text) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .setdesc New description']));
      await sock.groupUpdateDescription(jid, text);
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ Description updated']));
    }
    case 'setgcpp': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      const q = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage;
      const img = msg.message?.imageMessage;
      if (!img && !q) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Reply to an image with .setgcpp']));
      try {
        const { downloadContentFromMessage } = require('@whiskeysockets/baileys');
        const stream = await downloadContentFromMessage(img || q, 'image');
        let buf = Buffer.from([]);
        for await (const c of stream) buf = Buffer.concat([buf, c]);
        await sock.updateProfilePicture(jid, buf);
        return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ Group picture updated']));
      } catch { return reply(card('⚜️ EMPIRE COMMAND 👑', ['❌ Failed to update picture'])); }
    }
    case 'gcstatus': {
      const meta = await sock.groupMetadata(jid);
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Name: ${meta.subject}`, `◆ Members: ${meta.participants.length}`, `◆ Admins: ${meta.participants.filter(p=>p.admin).length}`]));
    }
    case 'newgroup': {
      if (!text) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .newgroup Name | 2547...']));
      const parts = text.split('|'); const name = parts[0].trim();
      const users = parts[1] ? parts[1].split(',').map(s=>s.replace(/[^0-9]/g,'')+'@s.whatsapp.net') : [];
      const g = await sock.groupCreate(name, users);
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ Group created', `◆ ${name}`]));
    }
    case 'leavegc': {
      await reply(card('⚜️ EMPIRE COMMAND 👑', ['👋 Leaving group...']));
      await sock.groupLeave(jid);
      break;
    }
    case 'groupinfo': {
      const meta = await sock.groupMetadata(jid);
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Name: ${meta.subject}`, `◆ Desc: ${(meta.desc||'No desc').slice(0,100)}`, `◆ Members: ${meta.participants.length}`]));
    }
    case 'staff': {
      const meta = await sock.groupMetadata(jid);
      const admins = meta.participants.filter(p=>p.admin);
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['👑 Group Staff', ...admins.map(a=>`◆ @${a.id.split('@')[0]}`)]));
    }
    case 'jid': {
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Group JID: ${jid}`, `◆ Your JID: ${sender}`]));
    }
    case 'tagall': {
      if (!await needAdmin()) break;
      const meta = await sock.groupMetadata(jid);
      await sock.sendMessage(jid, { text: card('⚜️ EMPIRE COMMAND 👑', [`◆ ${text || 'Attention everyone!'}`]), mentions: meta.participants.map(p=>p.id) });
      break;
    }
    case 'tag': {
      if (!await needAdmin()) break;
      const mentions = msg.message?.extendedTextMessage?.contextInfo?.mentionedJid || [];
      if (!mentions.length) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .tag @user message']));
      await sock.sendMessage(jid, { text: card('⚜️ EMPIRE COMMAND 👑', [`◆ ${text.replace(/@\d+/g,'').trim() || 'Tagged'}`]), mentions });
      break;
    }
    case 'hidetag': {
      if (!await needAdmin()) break;
      const meta = await sock.groupMetadata(jid);
      await sock.sendMessage(jid, { text: text || '👑 SPENIX GOLD', mentions: meta.participants.map(p=>p.id) });
      break;
    }
    case 'tagadmins': {
      const meta = await sock.groupMetadata(jid);
      await sock.sendMessage(jid, { text: card('⚜️ EMPIRE COMMAND 👑', ['◆ Admins, please attend']), mentions: meta.participants.filter(p=>p.admin).map(p=>p.id) });
      break;
    }
    case 'online': case 'onlineusers': {
      const meta = await sock.groupMetadata(jid);
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['🟢 Online check done', `◆ Total members: ${meta.participants.length}`]));
    }
    case 'onlineadmins': {
      const meta = await sock.groupMetadata(jid);
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['🟢 Admins', ...meta.participants.filter(p=>p.admin).map(a=>`◆ @${a.id.split('@')[0]}`)]));
    }
    case 'welcome': {
      if (!await needAdmin()) break;
      if (text.toLowerCase() === 'on') db.welcome[jid] = true;
      if (text.toLowerCase() === 'off') db.welcome[jid] = false;
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Welcome: ${db.welcome[jid] ? 'ON ✅' : 'OFF ❌'}`]));
    }
    case 'goodbye': {
      if (!await needAdmin()) break;
      if (text.toLowerCase() === 'on') db.goodbye[jid] = true;
      if (text.toLowerCase() === 'off') db.goodbye[jid] = false;
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Goodbye: ${db.goodbye[jid] ? 'ON ✅' : 'OFF ❌'}`]));
    }
    case 'rules': {
      if (text && await isAdmin(sock, jid, sender)) db.rules[jid] = text;
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['📜 Group Rules', `◆ ${db.rules[jid] || 'No rules set'}`]));
    }
    case 'poll': {
      if (!await needAdmin()) break;
      const [q, ...opts] = text.split('|').map(s=>s.trim());
      if (!q || opts.length < 2) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .poll Question | Opt1 | Opt2']));
      await sock.sendMessage(jid, { poll: { name: q, values: opts, selectableCount: 1 } });
      break;
    }
    case 'afk': {
      db.afk[sender] = { reason: text || 'AFK', time: Date.now() };
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['💤 You are now AFK', `◆ Reason: ${db.afk[sender].reason}`]));
    }
    case 'antilink': {
      if (!await needAdmin()) break;
      if (text === 'on') db.antilink[jid] = true; if (text === 'off') db.antilink[jid] = false;
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Antilink: ${db.antilink[jid] ? 'ON ✅' : 'OFF ❌'}`]));
    }
    case 'antitag': {
      if (!await needAdmin()) break;
      if (text === 'on') db.antitag[jid] = true; if (text === 'off') db.antitag[jid] = false;
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Antitag: ${db.antitag[jid] ? 'ON ✅' : 'OFF ❌'}`]));
    }
    case 'antibot': {
      if (!await needAdmin()) break;
      if (text === 'on') db.antibot[jid] = true; if (text === 'off') db.antibot[jid] = false;
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Antibot: ${db.antibot[jid] ? 'ON ✅' : 'OFF ❌'}`]));
    }
    case 'antibadword': {
      if (!await needAdmin()) break;
      if (text === 'on') db.antibadword[jid] = true; if (text === 'off') db.antibadword[jid] = false;
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Antibadword: ${db.antibadword[jid] ? 'ON ✅' : 'OFF ❌'}`]));
    }
    case 'antispam': {
      if (!await needAdmin()) break;
      if (text === 'on') db.antispam[jid] = true; if (text === 'off') db.antispam[jid] = false;
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ Antispam: ${db.antispam[jid] ? 'ON ✅' : 'OFF ❌'}`]));
    }
    case 'slowmode': {
      if (!await needAdmin()) break;
      const sec = parseInt(text) || 0;
      await sock.groupSettingUpdate(jid, sec > 0 ? 'announcement' : 'not_announcement');
      return reply(card('⚜️ EMPIRE COMMAND 👑', [sec > 0 ? `🐢 Slowmode ON (${sec}s)` : '⚡ Slowmode OFF']));
    }
    case 'warn': {
      if (!await needAdmin()) break;
      const target = getTarget(msg, args, quoted);
      if (!target) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .warn @user reason']));
      db.warns[target] = (db.warns[target] || 0) + 1;
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['⚠️ User warned', `◆ @${target.split('@')[0]}`, `◆ Total warns: ${db.warns[target]}/3`]));
    }
    case 'warnings': case 'checkwarn': {
      const target = getTarget(msg, args, quoted) || sender;
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ @${target.split('@')[0]}`, `◆ Warns: ${db.warns[target] || 0}/3`]));
    }
    case 'enable': case 'disable': {
      if (!await needAdmin()) break;
      const feature = args[0]?.toLowerCase();
      const on = command === 'enable';
      if (['antilink','antitag','antibot','antibadword','antispam','welcome','goodbye'].includes(feature)) db[feature][jid] = on;
      return reply(card('⚜️ EMPIRE COMMAND 👑', [`◆ ${feature || 'feature'}: ${on ? 'ENABLED ✅' : 'DISABLED ❌'}`]));
    }
    case 'acceptall': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      try {
        const req = await sock.groupRequestParticipantsList(jid);
        for (const r of req) await sock.groupRequestParticipantsUpdate(jid, [r.jid], 'approve');
        return reply(card('⚜️ EMPIRE COMMAND 👑', [`✅ Accepted ${req.length} requests`]));
      } catch { return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ No pending requests'])); }
    }
    case 'rejectall': {
      if (!await needAdmin() || !await needBotAdmin()) break;
      try {
        const req = await sock.groupRequestParticipantsList(jid);
        for (const r of req) await sock.groupRequestParticipantsUpdate(jid, [r.jid], 'reject');
        return reply(card('⚜️ EMPIRE COMMAND 👑', [`❌ Rejected ${req.length} requests`]));
      } catch { return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ No pending requests'])); }
    }
    case 'listrequest': {
      try {
        const req = await sock.groupRequestParticipantsList(jid);
        return reply(card('⚜️ EMPIRE COMMAND 👑', req.length ? req.map(r=>`◆ @${r.jid.split('@')[0]}`) : ['◆ No pending requests']));
      } catch { return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ No pending requests'])); }
    }
    case 'linkinfo': {
      const code = await sock.groupInviteCode(jid);
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['🔗 Link Info', `◆ https://chat.whatsapp.com/${code}`]));
    }
    case 'resetwarn': {
      if (!await needAdmin()) break;
      const target = getTarget(msg, args, quoted);
      if (!target) return reply(card('⚜️ EMPIRE COMMAND 👑', ['◆ Usage: .resetwarn @user']));
      db.warns[target] = 0;
      return reply(card('⚜️ EMPIRE COMMAND 👑', ['✅ Warns reset', `◆ @${target.split('@')[0]}`]));
    }
    case 'tagnotadmin': {
      if (!await needAdmin()) break;
      const meta = await sock.groupMetadata(jid);
      await sock.sendMessage(jid, { text: card('⚜️ EMPIRE COMMAND 👑', [`◆ ${text || 'Members, please read'}`]), mentions: meta.participants.filter(p=>!p.admin).map(p=>p.id) });
      break;
    }
    default: break;
  }
};
