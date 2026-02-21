const fs = require('fs');
const file = 'components/compare-dashboard.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Fix the bizarre indentation around MultiCompareView
content = content.replace(
    /      function MultiCompareView\(\{results, usernames\}: \{results: any\[\]; usernames: string\[\] \}\) \{/g,
    'function MultiCompareView({ results, usernames }: { results: any[]; usernames: string[] }) {'
);

// 2. Fix the wrapper around the cards to match the table max-width and center it
content = content.replace(
    /        <div className="flex flex-wrap justify-center gap-6 relative z-10">/g,
    '        <div className="flex flex-wrap justify-center gap-6 relative z-10 w-full max-w-[1200px] mx-auto">'
);

// 3. Fix the wrapper around the table to also have the same max-width constraint
content = content.replace(
    /      <div className="min-w-max">/g,
    '      <div className="w-full max-w-[1200px] mx-auto overflow-hidden">'
);

// 4. Update the colgroup spacing to align closely with standard flex layouts
content = content.replace(
    /<col className="w-\[300px\]" \/>/g,
    '<col className="w-[30%]" />'
);

content = content.replace(
    /<col key=\{i\} className="w-\[320px\]" \/>/g,
    '<col key={i} className="w-[35%]" />'
);

fs.writeFileSync(file, content);
console.log("Formatting and wrappers corrected.");
