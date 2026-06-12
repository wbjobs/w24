// Instrumented test to show p1 positions
import GermanStemmer from './js/german-stemmer.js';

class TestableGermanStemmer extends GermanStemmer {
    stemWithDebug(word) {
        this.setCurrent(word);

        // Manually trace mark_regions
        const g_v = [17, 65, 16, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 32, 8];

        console.log(`\n=== Analyzing: ${word} ===`);
        console.log(`Characters: ${[...word].map((c, i) => `${i}:${c}`).join(' ')}`);

        let c = 0;
        const limit = word.length;

        // Simulate go_out_grouping (skip vowels)
        let start = c;
        while (c < limit) {
            const ch = word.charCodeAt(c);
            const idx = ch - 97;
            if (idx >= 0 && idx < g_v.length && (g_v[idx] & (1 << 0))) {
                c++;
            } else {
                break;
            }
        }
        console.log(`After go_out_grouping (skip vowels): c=${c} (char: ${word[c] || 'END'})`);

        c++; // Skip one more
        console.log(`After c++: c=${c} (char: ${word[c] || 'END'})`);

        // Simulate go_in_grouping (skip consonants)
        while (c < limit) {
            const ch = word.charCodeAt(c);
            const idx = ch - 97;
            if (idx >= 0 && idx < g_v.length && (g_v[idx] & (1 << 0))) {
                break; // Found vowel, stop
            }
            c++;
        }
        console.log(`After go_in_grouping (skip consonants): c=${c} (char: ${word[c] || 'END'})`);

        c++; // Skip one more
        const p1 = c;
        console.log(`After c++: c=${c}, so p1=${p1}`);

        // Now do actual stemming
        const result = this.stem(word);
        console.log(`Final stem result: ${result}`);

        return { p1, result };
    }
}

const stemmer = new TestableGermanStemmer();

const testWords = ['Tisch', 'Buch', 'Mann', 'Haus', 'Kind'];

testWords.forEach(word => {
    stemmer.stemWithDebug(word);
});
