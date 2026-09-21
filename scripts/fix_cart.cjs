const fs=require('fs');
const p='src/components/CartDrawer.tsx';
let s=fs.readFileSync(p,'utf8');
const bad = s.indexOf("? \"Free\" : '");
if (bad !== -1) {
  s = s.slice(0, bad) + "? \"Free\" : '$' + shipping.toFixed(2)}</span>";
  fs.writeFileSync(p, s);
  console.log('fixed cart');
} else {
  console.log('no patch needed');
}
