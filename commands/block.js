module.exports = {
  name: "block",
  async run(sock, m, args, cmd) {
    const jid = m.key.remoteJid;
    const isOwner = m.key.fromMe;
    const header = `亗👑 GOLDEN NINJA 🥷亗\n⚜️ SPENIX GOLD TECHNOLOGIES ⚜️\n━━━━━━━━━━━━━━━━━━━\n`;
    const footer = `\n━━━━━━━━━━━━━━━━━━━\n🌙💙 GOLDEN NINJA V2 // ASI\n👑 SPENIX GOLD`;

    if (!isOwner) return sock.sendMessage(jid, { text: `Hey Ninja! 👋\n\nSorry bro, only Boss can block people.\n\nThis one is for SPENIX GOLD only. 👑` });

    let target = null;
    if (m.message?.extendedTextMessage?.contextInfo?.participant) {
      target = m.message.extendedTextMessage.contextInfo.participant;
    } else if (m.message?.extendedTextMessage?.contextInfo?.mentionedJid?.length) {
      target = m.message.extendedTextMessage.contextInfo.mentionedJid[0];
    } else if (args[0]) {
      let num = args[0].replace(/[^0-9]/g, "");
      if (num.startsWith("0")) num = "254" + num.slice(1);
      target = num + "@s.whatsapp.net";
    } else if (jid.endsWith("@s.whatsapp.net")) {
      target = jid;
    }

    if (!target) {
      return sock.sendMessage(jid, { text: header + `\n🚫 WHO DO I BLOCK?\n\nHey Boss! 👑\n\nTell me who is disturbing you bro, I will block them.\n\n📝 WHAT YOU CAN TYPE\n➤ Reply to their message + .block\n➤ .block @user\n➤ .block 2547XXXXXXXX\n\nDon't stress, Ninja handles it. 🥷` + footer });
    }

    if (cmd === "unblock") {
      await sock.updateBlockStatus(target, "unblock");
      return sock.sendMessage(jid, { text: header + `\n✅ UNBLOCKED!\n\nHey Boss! 👑\n\nOkay bro, I brought them back.\n\nYou forgave them? Or you just want to see what they will say next? 😂\n\nYour call boss.` + footer });
    }

    if (cmd === "blocklist") {
      const list = await sock.fetchBlocklist();
      return sock.sendMessage(jid, { text: header + `\n🚫 YOUR BLOCKED LIST\n\nHey Boss! 👑\n\nYou blocked ${list.length} people bro.\n\n${list.length ? list.map(x => "➤ " + x.split("@")[0]).join("\n") : "Nobody yet. Peaceful life 😂"}` + footer });
    }

    await sock.updateBlockStatus(target, "block");
    await sock.sendMessage(jid, { text: header + `\n🚫 BLOCKED!\n\nHey Boss! 👑\n\nDone bro. I blocked them for you.\n\nNo more disturbance. No more stress.\n\nIf they try to text you again, they can't. Ninja handled it. 🥷` + footer, mentions: [target] });
  }
};
