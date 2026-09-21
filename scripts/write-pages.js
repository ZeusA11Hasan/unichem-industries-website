const fs=require('fs');
const p='src/pages/ProductsPage.tsx';
fs.writeFileSync(p,`export default function ProductsPage() {
  return null;
}
`);
console.log('pages stub');
