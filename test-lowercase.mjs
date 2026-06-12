// Test with lowercase words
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

        console.log(`  OLD: Natural p1=${I_p1}, I_x=${I_x}`);
        if (I_p1 < I_x) {
            console.log(`  OLD: *** Constraint TRIGGERED! p1 < I_x, setting p1 = ${I_x} ***`);
            I_p1 = I_x;
        } else {
            console.log(`  OLD: Constraint not triggered`);
        }

        return { p1: I_p1 };
    }

    mark_regions_new() {
        const g_v = [17, 65, 16, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 0, 32, 8];
        let I_p1 = this.limit;

        if (!this.go_out_grouping(g_v, 97, 252)) return { p1: this.limit };
        this.c++;
        if (!this.go_in_grouping(g_v, 97, 252)) return { p1: this.limit };
        this.c++;
        I_p1 = this.c;

        console.log(`  NEW: Natural p1=${I_p1} (no constraint)`);

        return { p1: I_p1 };
    }
}

const stemmer = new TestStemmer();

// Lowercase words that should trigger the constraint
const testWords = [
    'obst',     // fruit (lowercase)
    'apfel',    // apple (lowercase)
    'erde',     // earth (lowercase)
    'ofen',     // oven (lowercase)
    'tisch',    // table (lowercase)
    'buch',     // book (lowercase)
    'mann',     // man (lowercase)
    'haus',     // house (lowercase)
    'kind',     // child (lowercase)
];

console.log('Testing with LOWERCASE words:\n');

testWords.forEach(word => {
    console.log(`\n=== ${word} (${word.length} chars) ===`);
    console.log(`Letters: ${[...word].map((c, i) => `${i}:${c}`).join(' ')}`);

    stemmer.setCurrent(word);
    const old_result = stemmer.mark_regions_old();

    stemmer.setCurrent(word);
    const new_result = stemmer.mark_regions_new();

    console.log(`  OLD final: p1=${old_result.p1} (char: ${word[old_result.p1] || 'END'})`);
    console.log(`  NEW final: p1=${new_result.p1} (char: ${word[new_result.p1] || 'END'})`);

    if (old_result.p1 !== new_result.p1) {
        console.log(`\n  >>> DIFFERENCE <<<`);
        console.log(`  OLD: "${word.substring(0, old_result.p1)}" | "${word.substring(old_result.p1)}"`);
        console.log(`  NEW: "${word.substring(0, new_result.p1)}" | "${word.substring(new_result.p1)}"`);
    }
});
