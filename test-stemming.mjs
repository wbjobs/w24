import GermanStemmer from './js/german-stemmer.js';

const stemmer = new GermanStemmer();

console.log('Testing actual stemming results with the fix:\n');

const testCases = [
    // Words where I_x constraint would have triggered (vowel at start)
    { word: 'obst', expected: 'obst' },
    { word: 'apfel', expected: 'apfel' },
    { word: 'erde', expected: 'erd' },
    { word: 'ofen', expected: 'of' },

    // Words from requirement
    { word: 'tisch', expected: 'tisch' },
    { word: 'buch', expected: 'buch' },
    { word: 'mann', expected: 'mann' },
    { word: 'haus', expected: 'haus' },
    { word: 'kind', expected: 'kind' },

    // Plural forms
    { word: 'tische', expected: 'tisch' },
    { word: 'bücher', expected: 'buch' },
    { word: 'männer', expected: 'mann' },
    { word: 'häuser', expected: 'haus' },
    { word: 'kinder', expected: 'kind' },

    // More test cases
    { word: 'äpfel', expected: 'apfel' },
    { word: 'öfen', expected: 'of' },
];

testCases.forEach(({ word, expected }) => {
    const result = stemmer.stem(word);
    const status = result === expected ? '✓' : '✗';
    console.log(`${status} ${word.padEnd(10)} -> ${result.padEnd(10)} (expected: ${expected})`);
});
