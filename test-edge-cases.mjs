// Test edge cases where I_x constraint would be triggered
class TestStemmer {
    constructor() {
        this.current = '';
        this.c = 0;
        this.limit = 0;
    }

    setCurrent(word) {
        this.current = word;
        this.c = 0;
        this.limit = word.length;
    }

    go_out_grouping(s, min, max) {
        while (this.c < this.limit) {
            let ch = this.current.charCodeAt(this.c);
            if (ch <= max && ch >= min) {
                ch -= min;
                if ((s[ch >>> 3] & (0X1 << (ch & 0x7))) !== 0) {
                    return true;
                }
            }
            this.c++;
        }
        return false;
    }

    go_in_grouping(s, min, max) {
        while (this.c < this.limit) {
            let ch = this.current.charCodeAt(this.c);
            if (ch > max || ch < min)
                return true;
            ch -= min;
            if ((s[ch >>> 3] & (0x1 << (ch & 0x7))) === 0)
                return true;
            this.c++;
        }
        return false;
    }

    // Original buggy version
    mark_regions_old() {
        const g_v = [17, 65, 16, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 32, 8];
        let I_p1 = this.limit;
        let I_x;

        const v_1 = this.c;
        if (this.c + 3 > this.limit) return { p1: this.limit };
        this.c += 3;
        I_x = this.c;
        this.c = v_1;

        if (!this.go_out_grouping(g_v, 97, 252)) return { p1: this.limit };
        this.c++;
        if (!this.go_in_grouping(g_v, 97, 252)) return { p1: this.limit };
        this.c++;
        I_p1 = this.c;

        if (I_p1 < I_x) {
            I_p1 = I_x;
        }

        return { p1: I_p1, I_x: I_x };
    }

    // Fixed version
    mark_regions_new() {
        const g_v = [17, 65, 16, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 32, 8];
        let I_p1 = this.limit;

        if (!this.go_out_grouping(g_v, 97, 252)) return { p1: this.limit };
        this.c++;
        if (!this.go_in_grouping(g_v, 97, 252)) return { p1: this.limit };
        this.c++;
        I_p1 = this.c;

        return { p1: I_p1 };
    }
}

const stemmer = new TestStemmer();

// Test cases where vowel is early and p1 might be < 3
const testWords = [
    'Aal',      // eel - starts with vowel
    'Uhr',      // clock - starts with vowel
    'Ohr',      // ear - starts with vowel
    'Ei',       // egg - starts with vowel, very short
    'Au',       // exclamation - starts with vowel
    'Baum',     // tree - consonant start
    'Igel',     // hedgehog - starts with vowel
];

console.log('Testing edge cases where I_x constraint matters:\n');

testWords.forEach(word => {
    console.log(`\n=== ${word} (${word.length} chars) ===`);
    console.log(`Letters: ${[...word].map((c, i) => `${i}:${c}`).join(' ')}`);

    // Test old version
    stemmer.setCurrent(word);
    const old_result = stemmer.mark_regions_old();
    console.log(`OLD: p1=${old_result.p1} (I_x=${old_result.I_x}), char at p1: ${word[old_result.p1] || 'END'}`);

    // Test new version
    stemmer.setCurrent(word);
    const new_result = stemmer.mark_regions_new();
    console.log(`NEW: p1=${new_result.p1}, char at p1: ${word[new_result.p1] || 'END'}`);

    if (old_result.p1 !== new_result.p1) {
        console.log(`     *** DIFFERENCE DETECTED ***`);
        console.log(`     OLD p1=${old_result.p1}: "${word.substring(0, old_result.p1)}" | "${word.substring(old_result.p1)}"`);
        console.log(`     NEW p1=${new_result.p1}: "${word.substring(0, new_result.p1)}" | "${word.substring(new_result.p1)}"`);
    }
});
