const fs = require('fs');
const path = require('path');

const libDir = 'C:\\Users\\huang\\.versepc\\libraries';

function walkDir(dir, results) {
    try {
        const items = fs.readdirSync(dir);
        for (const item of items) {
            const full = path.join(dir, item);
            try {
                const stat = fs.statSync(full);
                if (stat.isDirectory()) {
                    walkDir(full, results);
                } else if (item.endsWith('.jar')) {
                    const baseName = path.basename(item, '.jar');
                    if (baseName.length < 3) {
                        results.push({ path: full, name: item, size: stat.size, baseLen: baseName.length });
                    }
                }
            } catch (e) {}
        }
    } catch (e) {}
}

const results = [];
walkDir(libDir, results);

if (results.length === 0) {
    console.log('No suspicious jar files found in libraries/');
} else {
    console.log('Found suspicious jar files:');
    for (const r of results) {
        console.log(`  name="${r.name}" baseLen=${r.baseLen} size=${r.size} path=${r.path}`);
    }
}

const vDir = 'C:\\Users\\huang\\.versepc\\versions\\Zombie Invade 100 Days';
const vResults = [];
walkDir(vDir, vResults);
if (vResults.length > 0) {
    console.log('\nFound jar files in version dir:');
    for (const r of vResults) {
        console.log(`  name="${r.name}" baseLen=${r.baseLen} size=${r.size} path=${r.path}`);
    }
} else {
    console.log('\nNo jar files in version dir (besides the main one)');
}
