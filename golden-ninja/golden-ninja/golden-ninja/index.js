const c = require('./cards.js');
const cmd = process.argv[2] || 'menu';
console.log(c[cmd] || c.menu);
