const fs = require('fs');
const p = 'src/components/CartDrawer.tsx';
let s = fs.readFileSync(p, 'utf8');
s = s.replace("? \"Free\" : '", "? \"Free\" : `$${shipping.toFixed(2)}`");
fs.writeFileSync(p, s);
console.log('shipping fixed');
