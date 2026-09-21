const fs = require('fs');
const target = 'src/pages/ProductsPage.tsx';
const tail = `
              <div className="space-y-6">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Search</label>
                  <div className="relative"><Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input type="text" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search products..." className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-[#EEF1FB] text-sm text-[#090909] placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#183fad]" />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2 block">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2.5 rounded-xl bg-[#EEF1FB] text-sm text-[#090909] focus:outline-none focus:ring-2 focus:ring-[#183fad]">
                    <option>All</option>
                    {["Sealants","Fillers","Polymers","Admixtures","Surface Treatments","Corrosion Control","Accelerators","Coatings","Repair Mortars"].map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
`;
fs.appendFileSync(target, tail);
console.log('tail part1');
