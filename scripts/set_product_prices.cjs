const fs = require("fs");
const path = require("path");

const file = path.join(__dirname, "..", "src", "data", "products.ts");
let s = fs.readFileSync(file, "utf8");

const prices = {
  "1": [330, 380],
  "2": [480, 540],
  "3": [390, 450],
  "4": [240, 280],
  "5": [350, 400],
  "6": [480, 550],
  "7": [625, 720],
  "8": [1450, 1650],
  "9": [280, 320],
  "10": [890, 990],
  "11": [420, 480],
  "12": [980, 1100],
  "13": [320, 360],
  "14": [180, 220],
  "15": [450, 520],
};

for (const [id, [price, original]] of Object.entries(prices)) {
  const re = new RegExp(`(id: "${id}",[\\s\\S]*?price: )0(,\\s*originalPrice: )0`);
  if (!re.test(s)) {
    console.error("miss", id);
    process.exit(1);
  }
  s = s.replace(re, `$1${price}$2${original}`);
}

fs.writeFileSync(file, s);
console.log("updated prices for", Object.keys(prices).length, "products");
