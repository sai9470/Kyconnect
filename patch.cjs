const fs = require('fs');
let content = fs.readFileSync('src/components/PostJobModal.tsx', 'utf8');
const searchStr = `                />
              </div>
            </div>
            {/* Footer Form Bar */}`;
console.log(content.includes(searchStr));

const lines = content.split('\n');
const idx = lines.findIndex(l => l.includes('{/* Footer Form Bar */}'));
if (idx > -1) {
    lines.splice(idx, 0, `
              {/* VMS Distribution Toggle */}
              <div className="flex items-center gap-3 bg-indigo-50 dark:bg-indigo-950/20 p-4 rounded-xl border border-indigo-100 dark:border-indigo-900/30 text-left mt-6">
                <input type="checkbox" id="vms-sync" className="w-4 h-4 text-indigo-600 rounded border-gray-300 focus:ring-indigo-500" />
                <label htmlFor="vms-sync" className="text-sm font-bold text-indigo-900 dark:text-indigo-300 cursor-pointer">
                  Syndicate to VMS/Multi-board <span className="text-[10px] font-normal block text-indigo-700 dark:text-indigo-400">Push this requirement to external vendor management systems automatically.</span>
                </label>
              </div>

              {/* Screening Questions Toggle */}
              <div className="flex items-center gap-3 bg-blue-50 dark:bg-blue-950/20 p-4 rounded-xl border border-blue-100 dark:border-blue-900/30 text-left mt-4 mb-2">
                <input type="checkbox" id="screening-q" className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" />
                <label htmlFor="screening-q" className="text-sm font-bold text-blue-900 dark:text-blue-300 cursor-pointer">
                  Add Knockout / Screening Questions <span className="text-[10px] font-normal block text-blue-700 dark:text-blue-400">Require candidates to answer mandatory questions before submission.</span>
                </label>
              </div>`);
    fs.writeFileSync('src/components/PostJobModal.tsx', lines.join('\n'));
}
