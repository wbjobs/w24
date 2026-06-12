import EnglishStemmer from './js/english-stemmer.js';

const stemmer = new EnglishStemmer();

const testCases = [
    { input: 'deed',    expected: 'deed',    desc: 'eed is root, not suffix' },
    { input: 'need',    expected: 'need',    desc: 'eed is root, not suffix' },
    { input: 'reed',    expected: 'reed',    desc: 'eed is root, not suffix' },
    { input: 'proceed', expected: 'proceed', desc: 'existing exception (proc)' },
    { input: 'agree',   expected: 'agre',    desc: 'normal ee replacement' },
    { input: 'hope',    expected: 'hope',    desc: 'not affected by eed rule' },
];

let passed = 0;
let failed = 0;

for (const tc of testCases) {
    const result = stemmer.stem(tc.input);
    const ok = result === tc.expected;
    if (ok) {
        console.log(`  PASS  ${tc.input.padEnd(10)} -> ${result.padEnd(10)} (${tc.desc})`);
        passed++;
    } else {
        console.log(`  FAIL  ${tc.input.padEnd(10)} -> ${result.padEnd(10)} expected "${tc.expected}" (${tc.desc})`);
        failed++;
    }
}

console.log(`\n  Results: ${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
