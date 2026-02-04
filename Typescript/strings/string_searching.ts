/**
 * String Searching Algorithms in TypeScript
 * 
 * Pattern matching algorithms to find occurrences of a pattern in a text.
 */

// ==================== NAIVE PATTERN SEARCH ====================

/**
 * Naive Pattern Search
 * 
 * Time Complexity: O((n - m + 1) * m) where n = text length, m = pattern length
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple implementation
 *   - No preprocessing required
 *   - Good for short patterns
 * 
 * Weaknesses:
 *   - Inefficient for large texts
 *   - Does not skip characters
 * 
 * PSEUDOCODE:
 * NAIVE_SEARCH(text, pattern):
 *   n ← length(text)
 *   m ← length(pattern)
 *   results ← []
 *   
 *   for i ← 0 to n - m do
 *     j ← 0
 *     while j < m AND text[i + j] = pattern[j] do
 *       j ← j + 1
 *     end while
 *     
 *     if j = m then
 *       results.append(i)
 *     end if
 *   end for
 *   
 *   return results
 */
function naiveSearch(text: string, pattern: string): number[] {
    const results: number[] = [];
    const n = text.length;
    const m = pattern.length;
    
    if (m === 0 || m > n) {
        return results;
    }
    
    for (let i = 0; i <= n - m; i++) {
        let j = 0;
        
        while (j < m && text[i + j] === pattern[j]) {
            j++;
        }
        
        if (j === m) {
            results.push(i);
        }
    }
    
    return results;
}

// ==================== KMP ALGORITHM ====================

/**
 * KMP (Knuth-Morris-Pratt) Algorithm
 * 
 * Time Complexity: O(n + m)
 * Space Complexity: O(m) for failure function
 * 
 * Strengths:
 *   - Linear time complexity
 *   - No backtracking in text
 *   - Efficient for patterns with repeated substrings
 * 
 * Weaknesses:
 *   - Requires preprocessing
 *   - Extra space for failure function
 * 
 * PSEUDOCODE:
 * COMPUTE_LPS(pattern):
 *   m ← length(pattern)
 *   lps ← array of zeros of size m
 *   len ← 0
 *   i ← 1
 *   
 *   while i < m do
 *     if pattern[i] = pattern[len] then
 *       len ← len + 1
 *       lps[i] ← len
 *       i ← i + 1
 *     else
 *       if len ≠ 0 then
 *         len ← lps[len - 1]
 *       else
 *         lps[i] ← 0
 *         i ← i + 1
 *       end if
 *     end if
 *   end while
 *   
 *   return lps
 * 
 * KMP_SEARCH(text, pattern):
 *   n ← length(text)
 *   m ← length(pattern)
 *   lps ← COMPUTE_LPS(pattern)
 *   results ← []
 *   
 *   i ← 0  // text index
 *   j ← 0  // pattern index
 *   
 *   while i < n do
 *     if pattern[j] = text[i] then
 *       i ← i + 1
 *       j ← j + 1
 *     end if
 *     
 *     if j = m then
 *       results.append(i - j)
 *       j ← lps[j - 1]
 *     else if i < n AND pattern[j] ≠ text[i] then
 *       if j ≠ 0 then
 *         j ← lps[j - 1]
 *       else
 *         i ← i + 1
 *       end if
 *     end if
 *   end while
 *   
 *   return results
 */
function computeLPS(pattern: string): number[] {
    const m = pattern.length;
    const lps: number[] = new Array(m).fill(0);
    
    let len = 0;
    let i = 1;
    
    while (i < m) {
        if (pattern[i] === pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len !== 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
    
    return lps;
}

function kmpSearch(text: string, pattern: string): number[] {
    const results: number[] = [];
    const n = text.length;
    const m = pattern.length;
    
    if (m === 0 || m > n) {
        return results;
    }
    
    const lps = computeLPS(pattern);
    
    let i = 0; // text index
    let j = 0; // pattern index
    
    while (i < n) {
        if (pattern[j] === text[i]) {
            i++;
            j++;
        }
        
        if (j === m) {
            results.push(i - j);
            j = lps[j - 1];
        } else if (i < n && pattern[j] !== text[i]) {
            if (j !== 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }
    
    return results;
}

// ==================== RABIN-KARP ALGORITHM ====================

/**
 * Rabin-Karp Algorithm
 * 
 * Time Complexity: O(n + m) average, O(nm) worst case
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Good for multiple pattern search
 *   - Average linear time
 *   - Uses hashing
 * 
 * Weaknesses:
 *   - Worst case O(nm) with hash collisions
 *   - Requires careful choice of hash function
 * 
 * PSEUDOCODE:
 * RABIN_KARP(text, pattern):
 *   n ← length(text)
 *   m ← length(pattern)
 *   d ← 256 (alphabet size)
 *   q ← large prime
 *   
 *   // Calculate hash of pattern and first window
 *   patternHash ← 0
 *   textHash ← 0
 *   h ← d^(m-1) mod q
 *   
 *   for i ← 0 to m - 1 do
 *     patternHash ← (d * patternHash + pattern[i]) mod q
 *     textHash ← (d * textHash + text[i]) mod q
 *   end for
 *   
 *   results ← []
 *   
 *   for i ← 0 to n - m do
 *     if patternHash = textHash then
 *       // Verify character by character
 *       if text[i..i+m-1] = pattern then
 *         results.append(i)
 *       end if
 *     end if
 *     
 *     // Calculate hash for next window
 *     if i < n - m then
 *       textHash ← (d * (textHash - text[i] * h) + text[i + m]) mod q
 *       if textHash < 0 then
 *         textHash ← textHash + q
 *       end if
 *     end if
 *   end for
 *   
 *   return results
 */
function rabinKarp(text: string, pattern: string): number[] {
    const results: number[] = [];
    const n = text.length;
    const m = pattern.length;
    
    if (m === 0 || m > n) {
        return results;
    }
    
    const d = 256;  // alphabet size
    const q = 101;  // prime number
    
    let patternHash = 0;
    let textHash = 0;
    let h = 1;
    
    // Calculate h = d^(m-1) mod q
    for (let i = 0; i < m - 1; i++) {
        h = (h * d) % q;
    }
    
    // Calculate initial hash values
    for (let i = 0; i < m; i++) {
        patternHash = (d * patternHash + pattern.charCodeAt(i)) % q;
        textHash = (d * textHash + text.charCodeAt(i)) % q;
    }
    
    // Slide pattern over text
    for (let i = 0; i <= n - m; i++) {
        if (patternHash === textHash) {
            // Verify character by character
            let match = true;
            for (let j = 0; j < m; j++) {
                if (text[i + j] !== pattern[j]) {
                    match = false;
                    break;
                }
            }
            if (match) {
                results.push(i);
            }
        }
        
        // Calculate hash for next window
        if (i < n - m) {
            textHash = (d * (textHash - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % q;
            if (textHash < 0) {
                textHash += q;
            }
        }
    }
    
    return results;
}

// ==================== BOYER-MOORE ALGORITHM ====================

/**
 * Boyer-Moore Algorithm (Bad Character Heuristic)
 * 
 * Time Complexity: O(nm) worst case, O(n/m) best case
 * Space Complexity: O(k) where k = alphabet size
 * 
 * Strengths:
 *   - Sublinear in practice
 *   - Skips characters efficiently
 *   - Best for large alphabets
 * 
 * Weaknesses:
 *   - Preprocessing required
 *   - Complex full implementation
 * 
 * PSEUDOCODE:
 * BAD_CHARACTER_TABLE(pattern):
 *   table ← -1 for all characters
 *   for i ← 0 to m - 1 do
 *     table[pattern[i]] ← i
 *   end for
 *   return table
 * 
 * BOYER_MOORE(text, pattern):
 *   n ← length(text)
 *   m ← length(pattern)
 *   badChar ← BAD_CHARACTER_TABLE(pattern)
 *   results ← []
 *   
 *   s ← 0  // shift
 *   while s <= n - m do
 *     j ← m - 1
 *     
 *     while j >= 0 AND pattern[j] = text[s + j] do
 *       j ← j - 1
 *     end while
 *     
 *     if j < 0 then
 *       results.append(s)
 *       if s + m < n then
 *         s ← s + m - badChar[text[s + m]]
 *       else
 *         s ← s + 1
 *       end if
 *     else
 *       s ← s + max(1, j - badChar[text[s + j]])
 *     end if
 *   end while
 *   
 *   return results
 */
function boyerMoore(text: string, pattern: string): number[] {
    const results: number[] = [];
    const n = text.length;
    const m = pattern.length;
    
    if (m === 0 || m > n) {
        return results;
    }
    
    // Build bad character table
    const badChar = new Map<string, number>();
    for (let i = 0; i < m; i++) {
        badChar.set(pattern[i], i);
    }
    
    let s = 0; // shift
    
    while (s <= n - m) {
        let j = m - 1;
        
        // Match from right to left
        while (j >= 0 && pattern[j] === text[s + j]) {
            j--;
        }
        
        if (j < 0) {
            // Pattern found
            results.push(s);
            
            // Shift based on next character
            if (s + m < n) {
                const nextChar = text[s + m];
                s += m - (badChar.get(nextChar) ?? -1);
            } else {
                s++;
            }
        } else {
            // Shift based on bad character
            const mismatchChar = text[s + j];
            const lastOccurrence = badChar.get(mismatchChar) ?? -1;
            s += Math.max(1, j - lastOccurrence);
        }
    }
    
    return results;
}

// ==================== Z-ALGORITHM ====================

/**
 * Z-Algorithm
 * 
 * Time Complexity: O(n + m)
 * Space Complexity: O(n + m)
 * 
 * Strengths:
 *   - Linear time complexity
 *   - Useful for many string problems
 *   - Single pass algorithm
 * 
 * Weaknesses:
 *   - Extra space for Z-array
 *   - More complex to understand
 * 
 * PSEUDOCODE:
 * COMPUTE_Z_ARRAY(s):
 *   n ← length(s)
 *   Z ← array of zeros of size n
 *   Z[0] ← n
 *   l, r ← 0, 0
 *   
 *   for i ← 1 to n - 1 do
 *     if i < r then
 *       Z[i] ← min(r - i, Z[i - l])
 *     end if
 *     
 *     while i + Z[i] < n AND s[Z[i]] = s[i + Z[i]] do
 *       Z[i] ← Z[i] + 1
 *     end while
 *     
 *     if i + Z[i] > r then
 *       l ← i
 *       r ← i + Z[i]
 *     end if
 *   end for
 *   
 *   return Z
 * 
 * Z_SEARCH(text, pattern):
 *   combined ← pattern + "$" + text
 *   Z ← COMPUTE_Z_ARRAY(combined)
 *   m ← length(pattern)
 *   results ← []
 *   
 *   for i ← m + 1 to length(combined) - 1 do
 *     if Z[i] = m then
 *       results.append(i - m - 1)
 *     end if
 *   end for
 *   
 *   return results
 */
function computeZArray(s: string): number[] {
    const n = s.length;
    const Z: number[] = new Array(n).fill(0);
    
    Z[0] = n;
    let l = 0, r = 0;
    
    for (let i = 1; i < n; i++) {
        if (i < r) {
            Z[i] = Math.min(r - i, Z[i - l]);
        }
        
        while (i + Z[i] < n && s[Z[i]] === s[i + Z[i]]) {
            Z[i]++;
        }
        
        if (i + Z[i] > r) {
            l = i;
            r = i + Z[i];
        }
    }
    
    return Z;
}

function zSearch(text: string, pattern: string): number[] {
    const results: number[] = [];
    
    if (pattern.length === 0 || pattern.length > text.length) {
        return results;
    }
    
    const combined = pattern + "$" + text;
    const Z = computeZArray(combined);
    const m = pattern.length;
    
    for (let i = m + 1; i < combined.length; i++) {
        if (Z[i] === m) {
            results.push(i - m - 1);
        }
    }
    
    return results;
}

// ==================== AHO-CORASICK ALGORITHM ====================

/**
 * Aho-Corasick Algorithm for multiple pattern matching
 * 
 * Time Complexity: O(n + m + z) where z = number of matches
 * Space Complexity: O(m * k) where k = alphabet size
 * 
 * Strengths:
 *   - Efficient for multiple patterns
 *   - Single pass through text
 *   - Linear time complexity
 * 
 * Weaknesses:
 *   - Complex implementation
 *   - Memory overhead for automaton
 */
class AhoCorasick {
    private goto: Map<number, Map<string, number>>;
    private fail: number[];
    private output: Map<number, string[]>;
    private stateCount: number;
    
    constructor() {
        this.goto = new Map();
        this.fail = [];
        this.output = new Map();
        this.stateCount = 0;
    }
    
    /**
     * Build the automaton from patterns
     * 
     * PSEUDOCODE:
     * BUILD_AUTOMATON(patterns):
     *   // Build goto function (trie)
     *   for each pattern do
     *     state ← 0
     *     for each char in pattern do
     *       if goto[state][char] undefined then
     *         goto[state][char] ← new state
     *       end if
     *       state ← goto[state][char]
     *     end for
     *     output[state].add(pattern)
     *   end for
     *   
     *   // Build failure function using BFS
     *   queue ← []
     *   for each char with goto[0][char] defined do
     *     fail[goto[0][char]] ← 0
     *     queue.enqueue(goto[0][char])
     *   end for
     *   
     *   while queue not empty do
     *     r ← queue.dequeue()
     *     for each char with goto[r][char] defined do
     *       s ← goto[r][char]
     *       queue.enqueue(s)
     *       state ← fail[r]
     *       
     *       while state ≠ 0 AND goto[state][char] undefined do
     *         state ← fail[state]
     *       end while
     *       
     *       fail[s] ← goto[state][char] OR 0
     *       output[s] ← output[s] ∪ output[fail[s]]
     *     end for
     *   end while
     */
    build(patterns: string[]): void {
        this.goto = new Map([[0, new Map()]]);
        this.output = new Map([[0, []]]);
        this.stateCount = 1;
        
        // Build trie (goto function)
        for (const pattern of patterns) {
            let state = 0;
            
            for (const char of pattern) {
                if (!this.goto.has(state)) {
                    this.goto.set(state, new Map());
                }
                
                const transitions = this.goto.get(state)!;
                
                if (!transitions.has(char)) {
                    transitions.set(char, this.stateCount);
                    this.goto.set(this.stateCount, new Map());
                    this.output.set(this.stateCount, []);
                    this.stateCount++;
                }
                
                state = transitions.get(char)!;
            }
            
            this.output.get(state)!.push(pattern);
        }
        
        // Build failure function using BFS
        this.fail = new Array(this.stateCount).fill(0);
        const queue: number[] = [];
        
        // Initialize failure for depth-1 states
        const root = this.goto.get(0)!;
        for (const [, nextState] of root) {
            this.fail[nextState] = 0;
            queue.push(nextState);
        }
        
        while (queue.length > 0) {
            const r = queue.shift()!;
            const transitions = this.goto.get(r);
            
            if (transitions) {
                for (const [char, s] of transitions) {
                    queue.push(s);
                    
                    let state = this.fail[r];
                    
                    while (state !== 0 && !this.goto.get(state)?.has(char)) {
                        state = this.fail[state];
                    }
                    
                    this.fail[s] = this.goto.get(state)?.get(char) ?? 0;
                    
                    // Merge outputs
                    const failOutput = this.output.get(this.fail[s]) || [];
                    this.output.get(s)!.push(...failOutput);
                }
            }
        }
    }
    
    /**
     * Search for all patterns in text
     * 
     * PSEUDOCODE:
     * SEARCH(text):
     *   results ← []
     *   state ← 0
     *   
     *   for i ← 0 to length(text) - 1 do
     *     while state ≠ 0 AND goto[state][text[i]] undefined do
     *       state ← fail[state]
     *     end while
     *     
     *     state ← goto[state][text[i]] OR 0
     *     
     *     for each pattern in output[state] do
     *       results.append((i - length(pattern) + 1, pattern))
     *     end for
     *   end for
     *   
     *   return results
     */
    search(text: string): { index: number; pattern: string }[] {
        const results: { index: number; pattern: string }[] = [];
        let state = 0;
        
        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            
            while (state !== 0 && !this.goto.get(state)?.has(char)) {
                state = this.fail[state];
            }
            
            state = this.goto.get(state)?.get(char) ?? 0;
            
            const patterns = this.output.get(state) || [];
            for (const pattern of patterns) {
                results.push({
                    index: i - pattern.length + 1,
                    pattern
                });
            }
        }
        
        return results;
    }
}

// ==================== SUFFIX ARRAY ====================

/**
 * Build suffix array using naive approach
 * 
 * Time Complexity: O(n^2 log n)
 * Space Complexity: O(n)
 * 
 * PSEUDOCODE:
 * BUILD_SUFFIX_ARRAY(s):
 *   n ← length(s)
 *   suffixes ← [(i, s[i..n-1]) for i ← 0 to n-1]
 *   sort suffixes by suffix string
 *   return [suffix.index for suffix in suffixes]
 */
function buildSuffixArray(s: string): number[] {
    const n = s.length;
    const suffixes: { index: number; suffix: string }[] = [];
    
    for (let i = 0; i < n; i++) {
        suffixes.push({ index: i, suffix: s.substring(i) });
    }
    
    suffixes.sort((a, b) => a.suffix.localeCompare(b.suffix));
    
    return suffixes.map(s => s.index);
}

/**
 * Search using suffix array
 */
function suffixArraySearch(text: string, pattern: string, suffixArray: number[]): number[] {
    const results: number[] = [];
    const n = text.length;
    const m = pattern.length;
    
    // Binary search for first occurrence
    let left = 0;
    let right = n - 1;
    let first = -1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const suffix = text.substring(suffixArray[mid]);
        
        if (suffix.startsWith(pattern)) {
            first = mid;
            right = mid - 1;
        } else if (suffix < pattern) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    
    if (first === -1) {
        return results;
    }
    
    // Find all occurrences
    for (let i = first; i < n; i++) {
        const suffix = text.substring(suffixArray[i]);
        if (suffix.startsWith(pattern)) {
            results.push(suffixArray[i]);
        } else {
            break;
        }
    }
    
    return results.sort((a, b) => a - b);
}

// ==================== HELPER FUNCTIONS ====================

/**
 * Count occurrences of pattern in text
 */
function countOccurrences(text: string, pattern: string): number {
    return kmpSearch(text, pattern).length;
}

/**
 * Find first occurrence of pattern
 */
function findFirst(text: string, pattern: string): number {
    const results = kmpSearch(text, pattern);
    return results.length > 0 ? results[0] : -1;
}

/**
 * Find last occurrence of pattern
 */
function findLast(text: string, pattern: string): number {
    const results = kmpSearch(text, pattern);
    return results.length > 0 ? results[results.length - 1] : -1;
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== String Searching Algorithms (TypeScript) ===");
    
    const text = "ABABDABACDABABCABAB";
    const pattern = "ABAB";
    
    console.log(`\nText: "${text}"`);
    console.log(`Pattern: "${pattern}"`);
    
    // Naive Search
    console.log("\n--- Naive Search ---");
    const naiveResults = naiveSearch(text, pattern);
    console.log("Found at positions:", naiveResults.join(", "));
    
    // KMP Search
    console.log("\n--- KMP Search ---");
    const kmpResults = kmpSearch(text, pattern);
    console.log("Found at positions:", kmpResults.join(", "));
    console.log("LPS array for pattern:", computeLPS(pattern).join(", "));
    
    // Rabin-Karp Search
    console.log("\n--- Rabin-Karp Search ---");
    const rkResults = rabinKarp(text, pattern);
    console.log("Found at positions:", rkResults.join(", "));
    
    // Boyer-Moore Search
    console.log("\n--- Boyer-Moore Search ---");
    const bmResults = boyerMoore(text, pattern);
    console.log("Found at positions:", bmResults.join(", "));
    
    // Z-Algorithm Search
    console.log("\n--- Z-Algorithm Search ---");
    const zResults = zSearch(text, pattern);
    console.log("Found at positions:", zResults.join(", "));
    console.log("Z-array for pattern:", computeZArray(pattern).join(", "));
    
    // Aho-Corasick (Multiple Pattern)
    console.log("\n--- Aho-Corasick (Multiple Patterns) ---");
    const multiText = "ahishers";
    const patterns = ["he", "she", "his", "hers"];
    
    console.log(`Text: "${multiText}"`);
    console.log(`Patterns: [${patterns.map(p => `"${p}"`).join(", ")}]`);
    
    const ac = new AhoCorasick();
    ac.build(patterns);
    const acResults = ac.search(multiText);
    
    console.log("Matches found:");
    acResults.forEach(({ index, pattern }) => {
        console.log(`  Pattern "${pattern}" at index ${index}`);
    });
    
    // Suffix Array
    console.log("\n--- Suffix Array Search ---");
    const suffixArray = buildSuffixArray(text);
    console.log("Suffix Array:", suffixArray.join(", "));
    
    const saResults = suffixArraySearch(text, pattern, suffixArray);
    console.log(`Pattern "${pattern}" found at:`, saResults.join(", "));
    
    // Utility functions
    console.log("\n--- Utility Functions ---");
    console.log(`Count of "${pattern}":`, countOccurrences(text, pattern));
    console.log(`First occurrence:`, findFirst(text, pattern));
    console.log(`Last occurrence:`, findLast(text, pattern));
}

// Export for use as module
export {
    naiveSearch,
    kmpSearch,
    computeLPS,
    rabinKarp,
    boyerMoore,
    zSearch,
    computeZArray,
    AhoCorasick,
    buildSuffixArray,
    suffixArraySearch,
    countOccurrences,
    findFirst,
    findLast
};

// Run demo
main();
