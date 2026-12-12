// 👑 PREMIUM - GOLDEN NINJA V2 - ALL LEVELS
module.exports = {
  premium: async (sock, msg, args, { reply }) => {
    return reply(`👑 *GOLDEN NINJA PREMIUM*

*1. FREE* 💼
- .menu, .ping, .ai (limited)
- FREE BUSINESS (basic listing)

*2. PREMIUM* 👑
- Unlimited SPENYTH AI
- Fast replies
- No limits
- Premium badge

*3. BUSINESS PREMIUM* 💼👑
- Everything in PREMIUM
- Your business in .catalog
- Ads + Promotion
- Bot for your business
- Priority support

Type .buy to buy
Type .contact to contact Owner privately`);
  },

  buy: async (sock, msg, args, { reply }) => {
    return reply(`🛒 *BUY PREMIUM*

To buy:
1. Choose: FREE / PREMIUM / BUSINESS PREMIUM
2. Type .contact YourName | YourNumber | YourEmail | I want PREMIUM
3. Owner will reply to YOU privately 👑`);
  },

  businesspremium: async (sock, msg, args, { reply }) => {
    return reply(`💼👑 *BUSINESS PREMIUM*

For Shops, Brands, Creators:
✅ Your product in our Catalog
✅ Ads on Status + Groups
✅ Your own Bot / AI
✅ Priority Support

Type .contact to join
GOLDEN NINJA V2 - SPENIX GOLD`);
  },
};
