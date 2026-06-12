import GermanStemmer from './js/german-stemmer.js';

const stemmer = new GermanStemmer();

// Test words and their expected p1 positions
const testWords = [
    { word: 'Tisch', expected_p1_desc: 'after h (position 5)' },
    { word: 'Buch', expected_p1_desc: 'after h (position 4)' },
    { word: 'Mann', expected_p1_desc: 'after n (position 4)' },
    { word: 'Haus', expected_p1_desc: 'after s (position 4)' },
    { word: 'Kind', expected_p1_desc: 'after d (position 4)' }
];

console.log('Testing German stemmer p1 positions after fix:\n');

testWords.forEach(({ word, expected_p1_desc }) => {
    const result = stemmer.stem(word);
    console.log(`Word: ${word}`);
    console.log(`  Stemmed: ${result}`);
    console.log(`  Expected p1: ${expected_p1_desc}`);
    console.log();
});

// Additional test to show the stemmer works
console.log('\nAdditional stemming tests:');
const additionalTests = ['Tische', 'Bücher', 'Männer', 'Häuser', 'Kinder'];
additionalTests.forEach(word => {
    console.log(`  ${word} -> ${stemmer.stem(word)}`);
});
