/**
 * String Searching Algorithms in JavaScript
 * 
 * This file contains implementations of various string searching algorithms
 * including naive search, KMP, Rabin-Karp, and Boyer-Moore.
 */

// ==================== NAIVE STRING SEARCH ====================

/**
 * Naive String Search
 * Time Complexity: O(n * m) where n is text length, m is pattern length
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple to implement
 *   - No preprocessing required
 *   - Good for short patterns
 *   - Works with any character set
 * 
 * Weaknesses:
 *   - Slow for large texts O(n * m)
 *   - Doesn't learn from mismatches
 *   - Inefficient for repetitive patterns
 * 
 * PSEUDOCODE:
 * NAIVE_SEARCH(text, pattern):
 *   n ← length(text)
 *   m ← length(pattern)
 *   positions ← empty list
 *   
 *   for i ← 0 to n - m do
 *     j ← 0
 *     while j < m AND text[i + j] = pattern[j] do
 *       j ← j + 1
 *     end while
 *     if j = m then
 *       positions.append(i)
 *     end if
 *   end for
 *   
 *   return positions
 */
function naiveSearch(text, pattern) {
    const n = text.length;
    const m = pattern.length;
    const positions = [];
    
    if (m === 0 || m > n) {
        return positions;
    }
    
    for (let i = 0; i <= n - m; i++) {
        let j = 0;
        
        while (j < m && text[i + j] === pattern[j]) {
            j++;
        }
        
        if (j === m) {
            positions.push(i);
        }
    }
    
    return positions;
}

// ==================== KMP (KNUTH-MORRIS-PRATT) ====================

/**
 * KMP Algorithm
 * Time Complexity: O(n + m)
 * Space Complexity: O(m) for failure function
 * 
 * Strengths:
 *   - Linear time complexity
 *   - Never backtracks in text
 *   - Efficient for patterns with repeated prefixes
 *   - Guaranteed worst-case performance
 * 
 * Weaknesses:
 *   - Requires preprocessing (failure function)
 *   - Extra space for failure table
 *   - Complex to understand
 *   - Not cache-friendly
 * 
 * PSEUDOCODE:
 * COMPUTE_LPS(pattern):
 *   lps ← array of size m, all zeros
 *   length ← 0
 *   i ← 1
 *   
 *   while i < m do
 *     if pattern[i] = pattern[length] then
 *       length ← length + 1
 *       lps[i] ← length
 *       i ← i + 1
 *     else
 *       if length ≠ 0 then
 *         length ← lps[length - 1]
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
 *   lps ← COMPUTE_LPS(pattern)
 *   positions ← empty list
 *   i ← 0 // text index
 *   j ← 0 // pattern index
 *   
 *   while i < n do
 *     if pattern[j] = text[i] then
 *       i ← i + 1
 *       j ← j + 1
 *     end if
 *     
 *     if j = m then
 *       positions.append(i - j)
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
 *   return positions
 */
function computeLPS(pattern) {
    const m = pattern.length;
    const lps = new Array(m).fill(0);
    let length = 0;
    let i = 1;
    
    while (i < m) {
        if (pattern[i] === pattern[length]) {
            length++;
            lps[i] = length;
            i++;
        } else {
            if (length !== 0) {
                length = lps[length - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
    
    return lps;
}

function kmpSearch(text, pattern) {
    const n = text.length;
    const m = pattern.length;
    const positions = [];
    
    if (m === 0 || m > n) {
        return positions;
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
            positions.push(i - j);
            j = lps[j - 1];
        } else if (i < n && pattern[j] !== text[i]) {
            if (j !== 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }
    
    return positions;
}

// ==================== RABIN-KARP ====================

/**
 * Rabin-Karp Algorithm
 * Time Complexity: O(n + m) average, O(n * m) worst case
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Good average case performance
 *   - Can search for multiple patterns
 *   - Simple hash-based approach
 *   - Works well for plagiarism detection
 * 
 * Weaknesses:
 *   - O(n * m) worst case with hash collisions
 *   - Hash function choice matters
 *   - Spurious hits need verification
 *   - Not as fast as KMP for single pattern
 * 
 * PSEUDOCODE:
 * RABIN_KARP(text, pattern):
 *   d ← 256 // number of characters
 *   q ← prime number
 *   h ← d^(m-1) mod q
 *   p ← hash(pattern)
 *   t ← hash(text[0..m-1])
 *   
 *   for i ← 0 to n - m do
 *     if p = t then
 *       if text[i..i+m-1] = pattern then
 *         positions.append(i)
 *       end if
 *     end if
 *     
 *     if i < n - m then
 *       // Rolling hash
 *       t ← (d * (t - text[i] * h) + text[i + m]) mod q
 *     end if
 *   end for
 *   
 *   return positions
 */
function rabinKarp(text, pattern) {
    const n = text.length;
    const m = pattern.length;
    const positions = [];
    
    if (m === 0 || m > n) {
        return positions;
    }
    
    const d = 256; // Number of characters in alphabet
    const q = 101; // A prime number
    
    let h = 1;
    let p = 0; // Hash value for pattern
    let t = 0; // Hash value for text
    
    // Calculate h = d^(m-1) mod q
    for (let i = 0; i < m - 1; i++) {
        h = (h * d) % q;
    }
    
    // Calculate initial hash values
    for (let i = 0; i < m; i++) {
        p = (d * p + pattern.charCodeAt(i)) % q;
        t = (d * t + text.charCodeAt(i)) % q;
    }
    
    // Slide pattern over text
    for (let i = 0; i <= n - m; i++) {
        // Check if hash values match
        if (p === t) {
            // Verify character by character
            let match = true;
            for (let j = 0; j < m; j++) {
                if (text[i + j] !== pattern[j]) {
                    match = false;
                    break;
                }
            }
            if (match) {
                positions.push(i);
            }
        }
        
        // Calculate hash for next window
        if (i < n - m) {
            t = (d * (t - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % q;
            
            // Handle negative hash
            if (t < 0) {
                t += q;
            }
        }
    }
    
    return positions;
}

// ==================== BOYER-MOORE ====================

/**
 * Boyer-Moore Algorithm (Bad Character Rule)
 * Time Complexity: O(n/m) best case, O(n * m) worst case
 * Space Complexity: O(k) where k is alphabet size
 * 
 * Strengths:
 *   - Often sublinear in practice
 *   - Skips portions of text
 *   - Best for large alphabets
 *   - Very fast for natural language
 * 
 * Weaknesses:
 *   - Complex preprocessing
 *   - Worst case O(n * m)
 *   - More space for skip tables
 *   - Less effective for small alphabets
 * 
 * PSEUDOCODE:
 * BOYER_MOORE(text, pattern):
 *   badChar ← BUILD_BAD_CHAR_TABLE(pattern)
 *   positions ← empty list
 *   s ← 0 // shift of pattern with respect to text
 *   
 *   while s ≤ n - m do
 *     j ← m - 1
 *     while j ≥ 0 AND pattern[j] = text[s + j] do
 *       j ← j - 1
 *     end while
 *     
 *     if j < 0 then
 *       positions.append(s)
 *       s ← s + (s + m < n ? m - badChar[text[s + m]] : 1)
 *     else
 *       s ← s + max(1, j - badChar[text[s + j]])
 *     end if
 *   end while
 *   
 *   return positions
 */
function buildBadCharTable(pattern) {
    const table = new Map();
    const m = pattern.length;
    
    // Initialize all characters to -1 (not in pattern)
    for (let i = 0; i < m - 1; i++) {
        table.set(pattern[i], i);
    }
    
    return table;
}

function boyerMoore(text, pattern) {
    const n = text.length;
    const m = pattern.length;
    const positions = [];
    
    if (m === 0 || m > n) {
        return positions;
    }
    
    const badChar = buildBadCharTable(pattern);
    let s = 0; // Shift
    
    while (s <= n - m) {
        let j = m - 1;
        
        // Match from right to left
        while (j >= 0 && pattern[j] === text[s + j]) {
            j--;
        }
        
        if (j < 0) {
            // Pattern found
            positions.push(s);
            
            // Shift to align next character in text with last occurrence in pattern
            if (s + m < n) {
                const nextChar = text[s + m];
                s += m - (badChar.has(nextChar) ? badChar.get(nextChar) : -1);
            } else {
                s++;
            }
        } else {
            // Shift based on bad character rule
            const badCharShift = badChar.has(text[s + j]) ? badChar.get(text[s + j]) : -1;
            s += Math.max(1, j - badCharShift);
        }
    }
    
    return positions;
}

// ==================== Z-ALGORITHM ====================

/**
 * Z-Algorithm
 * Time Complexity: O(n + m)
 * Space Complexity: O(n + m)
 * 
 * Strengths:
 *   - Linear time complexity
 *   - Simple to implement
 *   - Useful for many string problems
 *   - Can find all occurrences efficiently
 * 
 * Weaknesses:
 *   - Requires extra space for Z array
 *   - Needs concatenation with special character
 * 
 * PSEUDOCODE:
 * Z_ALGORITHM(s):
 *   z ← array of size n
 *   l ← 0, r ← 0
 *   
 *   for i ← 1 to n-1 do
 *     if i < r then
 *       z[i] ← min(r - i, z[i - l])
 *     end if
 *     while i + z[i] < n AND s[z[i]] = s[i + z[i]] do
 *       z[i]++
 *     end while
 *     if i + z[i] > r then
 *       l ← i
 *       r ← i + z[i]
 *     end if
 *   end for
 *   
 *   return z
 */
function zAlgorithm(s) {
    const n = s.length;
    const z = new Array(n).fill(0);
    let l = 0, r = 0;
    
    for (let i = 1; i < n; i++) {
        if (i < r) {
            z[i] = Math.min(r - i, z[i - l]);
        }
        
        while (i + z[i] < n && s[z[i]] === s[i + z[i]]) {
            z[i]++;
        }
        
        if (i + z[i] > r) {
            l = i;
            r = i + z[i];
        }
    }
    
    return z;
}

function zSearch(text, pattern) {
    const concat = pattern + "$" + text;
    const z = zAlgorithm(concat);
    const positions = [];
    const m = pattern.length;
    
    for (let i = m + 1; i < concat.length; i++) {
        if (z[i] === m) {
            positions.push(i - m - 1);
        }
    }
    
    return positions;
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== String Searching Algorithms Demo ===\n");
    
    const text = "AABAACAADAABAABA";
    const pattern = "AABA";
    
    console.log(`Text: "${text}"`);
    console.log(`Pattern: "${pattern}"\n`);
    
    // Naive Search
    console.log("--- Naive Search ---");
    const naiveResult = naiveSearch(text, pattern);
    console.log(`Found at positions: [${naiveResult.join(", ")}]`);
    
    // KMP Search
    console.log("\n--- KMP Search ---");
    const lps = computeLPS(pattern);
    console.log(`LPS array: [${lps.join(", ")}]`);
    const kmpResult = kmpSearch(text, pattern);
    console.log(`Found at positions: [${kmpResult.join(", ")}]`);
    
    // Rabin-Karp Search
    console.log("\n--- Rabin-Karp Search ---");
    const rkResult = rabinKarp(text, pattern);
    console.log(`Found at positions: [${rkResult.join(", ")}]`);
    
    // Boyer-Moore Search
    console.log("\n--- Boyer-Moore Search ---");
    const bmResult = boyerMoore(text, pattern);
    console.log(`Found at positions: [${bmResult.join(", ")}]`);
    
    // Z-Algorithm Search
    console.log("\n--- Z-Algorithm Search ---");
    const zResult = zSearch(text, pattern);
    console.log(`Found at positions: [${zResult.join(", ")}]`);
    
    // Additional examples
    console.log("\n--- Additional Examples ---");
    
    const text2 = "abcxabcdabxabcdabcdabcy";
    const pattern2 = "abcdabcy";
    
    console.log(`\nText: "${text2}"`);
    console.log(`Pattern: "${pattern2}"`);
    console.log(`KMP: [${kmpSearch(text2, pattern2).join(", ")}]`);
    console.log(`Boyer-Moore: [${boyerMoore(text2, pattern2).join(", ")}]`);
    
    // Pattern not found
    const text3 = "Hello World";
    const pattern3 = "xyz";
    
    console.log(`\nText: "${text3}"`);
    console.log(`Pattern: "${pattern3}"`);
    console.log(`Result: [${naiveSearch(text3, pattern3).join(", ") || "Not found"}]`);
}

// Export for use as module
module.exports = {
    naiveSearch,
    computeLPS,
    kmpSearch,
    rabinKarp,
    buildBadCharTable,
    boyerMoore,
    zAlgorithm,
    zSearch
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
