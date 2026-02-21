const fs = require('fs');
const file = 'components/compare-dashboard.tsx';
let content = fs.readFileSync(file, 'utf8');

// 1. Fix the #$1 loading glitch in the black cards
content = content.replace(
    /                    #\$\{idx \+ 1\}/g,
    '                    #{idx + 1}'
);

// 2. Reduce the gap above the metrics matrix
content = content.replace(
    /      <div className="flex flex-col gap-8">/g,
    '      <div className="flex flex-col gap-2">'
);
content = content.replace(
    /      <div className="relative group\/grid w-full pb-8">/g,
    '      <div className="relative group/grid w-full pb-2">'
);

// 3. Center the labels and data in CompareStatTable
content = content.replace(
    /<th className="py-6 pr-6 text-xs font-black uppercase tracking-\[0.2em\] text-muted-foreground border-b border-border\/50 italic">Metric Analysis<\/th>/g,
    '<th className="py-6 px-4 text-center text-xs font-black uppercase tracking-[0.2em] text-muted-foreground border-b border-border/50 italic">Metric Analysis</th>'
);

content = content.replace(
    /<td className="py-6 pr-6 text-sm font-black text-muted-foreground group-hover:text-primary transition-colors italic">/g,
    '<td className="py-6 px-4 text-center text-sm font-black text-muted-foreground group-hover:text-primary transition-colors italic">'
);

// Add justify-center to the flex div containing the table cell numbers
content = content.replace(
    /<div className="flex items-center gap-3">/g,
    '<div className="flex items-center justify-center gap-3">'
);

fs.writeFileSync(file, content);
console.log("Modifications applied successfully.");
