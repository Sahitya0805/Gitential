const fs = require('fs');
const file = 'components/floating-elements.tsx';
let content = fs.readFileSync(file, 'utf8');

// Replace bg-primary/XX with bg-primary/(XX*2) dark:bg-primary/XX
content = content.replace(/bg-(primary|accent)\/(\d+)/g, (match, color, opacity) => {
    let lightOpacity = Math.min(parseInt(opacity) * 3, 80); // Triple the opacity for light mode, max 80
    if (lightOpacity < 30) lightOpacity = 30; // Minimum 30 for light mode to be visible
    return `bg-${color}/${lightOpacity} dark:bg-${color}/${opacity}`;
});

// Replace text-primary/XX with text-primary/(XX*2) dark:text-primary/XX
content = content.replace(/text-(primary|accent)\/(\d+)/g, (match, color, opacity) => {
    let lightOpacity = Math.min(parseInt(opacity) * 3, 90);
    if (lightOpacity < 40) lightOpacity = 40;
    return `text-${color}/${lightOpacity} dark:text-${color}/${opacity}`;
});

fs.writeFileSync(file, content);
console.log("Increased light mode intensity for floating elements.");
