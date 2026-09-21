const fs=require('fs');
const out='src/pages/ProductsPage.tsx';
fs.writeFileSync(out,fs.readFileSync(out,'utf8'));
fs.appendFileSync(out,fs.readFileSync('scripts/products_page_chunk1.txt','utf8'));
fs.appendFileSync(out,fs.readFileSync('scripts/products_page_chunk2.txt','utf8'));
fs.appendFileSync(out,fs.readFileSync('scripts/products_page_chunk3.txt','utf8'));
console.log('products page written');
