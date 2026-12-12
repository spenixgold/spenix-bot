// 🥷 GOLDEN NINJA V2 - MENU + BUSINESS - NO OWNER NUMBER PUBLIC
module.exports = {
  menu: async (sock, msg, args, { reply }) => {
    return reply(`👑 *GOLDEN NINJA V2* 👑
🥷 By SPENIX GOLD

*MENU*
.menu - Show menu
.ping - Speed test
.alive - Bot alive?
.owner - Owner info
.info - Bot info
.ai <ask> - Ask AI

*BUSINESS* 💼
.business - Business info
.catalog - Our products
.price - Price list
.order - How to order
.ads - Advertise with us
.freebusiness - FREE Business

*PREMIUM* 👑
.premium - Premium info
.buy - Buy premium

*CONTACT* 📩
.contact - Contact Owner (Private)

Type .menu to start 🔥`);
  },

  business: async (sock, msg, args, { reply }) => {
    return reply(`💼 *GOLDEN NINJA BUSINESS*

Owner: SPENIX GOLD
Brand: GOLDEN NINJA V2 / SPENYTH

We do:
✅ Bots & AI
✅ Websites
✅ Ads & Promotion
✅ Premium Services

Type .catalog to see products
Type .order to order
Type .freebusiness for FREE option
Type .contact to reach Owner privately 📩`);
  },

  contact: async (sock, msg, args, { reply }) => {
    return reply(`📩 *CONTACT OWNER - PRIVATE*

Your number is SAFE. Owner number is HIDDEN.

To contact Owner, type like this:
.contact YourName | YourNumber | YourEmail | Your Message

Example:
.contact John | 0712345678 | john@gmail.com | I want BUSINESS PREMIUM

Bot will send it to SPENIX GOLD privately 👑
No one else will see it.`);
  },

  freebusiness: async (sock, msg, args, { reply }) => {
    return reply(`💼 *FREE BUSINESS*

✅ Your business listed in .catalog (basic)
✅ 1x Free Ads on Status
✅ .ai limited

Want MORE? Type .premium
To claim FREE, type .contact`);
  },

  catalog: async (sock, msg, args, { reply }) => {
    return reply(`🛒 *CATALOG*

1. GOLDEN NINJA PREMIUM 👑
2. SPENYTH AI Access 🧠
3. Website Building 🌐
4. Bot Building 🤖
5. Ads / Promotion 📢
6. FREE BUSINESS 💼

Type .price for prices
Type .contact to order`);
  },

  price: async (sock, msg, args, { reply }) => {
    return reply(`💰 *PRICE LIST*

💼 FREE BUSINESS: FREE
👑 PREMIUM: DM Owner via .contact
💼👑 BUSINESS PREMIUM: DM Owner via .contact

Type .contact to ask price`);
  },

  order: async (sock, msg, args, { reply }) => {
    return reply(`🛒 *HOW TO ORDER*

1. Type .catalog
2. Choose what you want
3. Type .contact YourName | YourNumber | YourEmail | What you want
4. Owner will reply to YOU privately 👑`);
  },

  ads: async (sock, msg, args, { reply }) => {
    return reply(`📢 *ADVERTISE WITH US*

Want your business seen?
We promote on:
✅ WhatsApp Status
✅ Groups
✅ Coming: Telegram + Website

Type .contact to advertise 💼`);
  },
};
