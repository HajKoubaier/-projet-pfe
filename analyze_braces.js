
const fs = require('fs');
const path = require('path');

try {
    const filePath = path.join(__dirname, 'components', 'Dashboard.tsx');
    console.log(`Reading file: ${filePath}`);
    const content = fs.readFileSync(filePath, 'utf8');
    console.log(`File size: ${content.length}`);
    const lines = content.split('\n');

    let balance = 0;
    let stack = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i];
        for (let j = 0; j < line.length; j++) {
            const char = line[j];
            if (char === '{') {
                balance++;
                stack.push({ line: i + 1, col: j + 1 });
            } else if (char === '}') {
                if (balance > 0) {
                    balance--;
                    stack.pop();
                } else {
                    console.log(`Unmatched } at line ${i + 1} col ${j + 1}`);
                }
            }
        }
    }

    console.log(`Final balance: ${balance}`);
    if (balance > 0) {
        console.log('Last 5 unclosed { at:');
        const last5 = stack.slice(-5);
        last5.forEach(s => console.log(`  Line ${s.line} col ${s.col}`));
    }
} catch (err) {
    console.error(err);
}
