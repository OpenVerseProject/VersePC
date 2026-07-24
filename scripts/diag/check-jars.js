const fs = require('fs');
const path = require('path');

const json = JSON.parse(fs.readFileSync('C:\\Users\\huang\\.versepc\\versions\\Zombie Invade 100 Days\\Zombie Invade 100 Days.json', 'utf8'));

console.log('Total libraries:', (json.libraries || []).length);

const noJar = [];
const noArtifact = [];
const nativeLibs = [];
for (const lib of (json.libraries || [])) {
    if (lib.natives) {
        nativeLibs.push({ name: lib.name, natives: lib.natives });
    }
    if (!lib.downloads) {
        noArtifact.push(lib.name);
        continue;
    }
    if (lib.downloads.artifact) {
        const p = lib.downloads.artifact.path;
        if (!p.endsWith('.jar')) {
            noJar.push({ name: lib.name, path: p });
        }
    } else if (lib.downloads.classifiers) {
        for (const [k, v] of Object.entries(lib.downloads.classifiers)) {
            if (v.path && !v.path.endsWith('.jar')) {
                noJar.push({ name: lib.name + ':' + k, path: v.path });
            }
        }
    } else {
        noArtifact.push(lib.name);
    }
}

console.log('Libs without .jar extension:', noJar.length);
for (const n of noJar) console.log('  ', n.name, '->', n.path);
console.log('Libs without downloads:', noArtifact.length);
for (const n of noArtifact) console.log('  ', n);
console.log('Native libs:', nativeLibs.length);
for (const n of nativeLibs) console.log('  ', n.name, JSON.stringify(n.natives));
