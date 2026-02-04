/**
 * String Manipulation Algorithms in TypeScript
 * 
 * Common string operations and algorithms.
 */

// ==================== BASIC STRING OPERATIONS ====================

/**
 * Reverse a string
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * PSEUDOCODE:
 * REVERSE(s):
 *   result ← ""
 *   for i ← length(s) - 1 downto 0 do
 *     result ← result + s[i]
 *   end for
 *   return result
 */
function reverseString(s: string): string {
    return s.split("").reverse().join("");
}

/**
 * Reverse string in-place (using array)
 */
function reverseInPlace(chars: string[]): void {
    let left = 0;
    let right = chars.length - 1;
    
    while (left < right) {
        [chars[left], chars[right]] = [chars[right], chars[left]];
        left++;
        right--;
    }
}

/**
 * Reverse words in a string
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * PSEUDOCODE:
 * REVERSE_WORDS(s):
 *   words ← split s by spaces
 *   reverse words array
 *   return join words by space
 */
function reverseWords(s: string): string {
    return s.trim().split(/\s+/).reverse().join(" ");
}

// ==================== PALINDROME ====================

/**
 * Check if string is palindrome
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * IS_PALINDROME(s):
 *   left ← 0
 *   right ← length(s) - 1
 *   
 *   while left < right do
 *     if s[left] ≠ s[right] then
 *       return false
 *     end if
 *     left ← left + 1
 *     right ← right - 1
 *   end while
 *   
 *   return true
 */
function isPalindrome(s: string): boolean {
    let left = 0;
    let right = s.length - 1;
    
    while (left < right) {
        if (s[left] !== s[right]) {
            return false;
        }
        left++;
        right--;
    }
    
    return true;
}

/**
 * Check if string is palindrome (ignoring case and non-alphanumeric)
 */
function isPalindromeAlphanumeric(s: string): boolean {
    const cleaned = s.toLowerCase().replace(/[^a-z0-9]/g, "");
    return isPalindrome(cleaned);
}

/**
 * Longest Palindromic Substring (Expand Around Center)
 * Time Complexity: O(n^2)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * LONGEST_PALINDROME_SUBSTRING(s):
 *   if length(s) < 2 then return s
 *   
 *   start ← 0
 *   maxLen ← 1
 *   
 *   for i ← 0 to length(s) - 1 do
 *     // Odd length palindromes
 *     len1 ← EXPAND_AROUND_CENTER(s, i, i)
 *     // Even length palindromes
 *     len2 ← EXPAND_AROUND_CENTER(s, i, i + 1)
 *     
 *     len ← max(len1, len2)
 *     if len > maxLen then
 *       maxLen ← len
 *       start ← i - (len - 1) / 2
 *     end if
 *   end for
 *   
 *   return s[start..start + maxLen - 1]
 */
function longestPalindromicSubstring(s: string): string {
    if (s.length < 2) return s;
    
    let start = 0;
    let maxLen = 1;
    
    function expandAroundCenter(left: number, right: number): number {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        return right - left - 1;
    }
    
    for (let i = 0; i < s.length; i++) {
        const len1 = expandAroundCenter(i, i);     // Odd length
        const len2 = expandAroundCenter(i, i + 1); // Even length
        
        const len = Math.max(len1, len2);
        
        if (len > maxLen) {
            maxLen = len;
            start = i - Math.floor((len - 1) / 2);
        }
    }
    
    return s.substring(start, start + maxLen);
}

/**
 * Count palindromic substrings
 * Time Complexity: O(n^2)
 */
function countPalindromicSubstrings(s: string): number {
    let count = 0;
    
    function expandAroundCenter(left: number, right: number): number {
        let localCount = 0;
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            localCount++;
            left--;
            right++;
        }
        return localCount;
    }
    
    for (let i = 0; i < s.length; i++) {
        count += expandAroundCenter(i, i);     // Odd length
        count += expandAroundCenter(i, i + 1); // Even length
    }
    
    return count;
}

// ==================== ANAGRAM ====================

/**
 * Check if two strings are anagrams
 * Time Complexity: O(n)
 * Space Complexity: O(k) where k = alphabet size
 * 
 * PSEUDOCODE:
 * IS_ANAGRAM(s1, s2):
 *   if length(s1) ≠ length(s2) then return false
 *   
 *   count ← empty map
 *   for each char in s1 do
 *     count[char] ← count[char] + 1
 *   end for
 *   
 *   for each char in s2 do
 *     count[char] ← count[char] - 1
 *     if count[char] < 0 then return false
 *   end for
 *   
 *   return true
 */
function isAnagram(s1: string, s2: string): boolean {
    if (s1.length !== s2.length) return false;
    
    const count = new Map<string, number>();
    
    for (const char of s1) {
        count.set(char, (count.get(char) || 0) + 1);
    }
    
    for (const char of s2) {
        const currentCount = count.get(char) || 0;
        if (currentCount === 0) return false;
        count.set(char, currentCount - 1);
    }
    
    return true;
}

/**
 * Group anagrams together
 * Time Complexity: O(n * k log k) where k = max string length
 * Space Complexity: O(n * k)
 * 
 * PSEUDOCODE:
 * GROUP_ANAGRAMS(strings):
 *   groups ← empty map
 *   for each s in strings do
 *     key ← sort(s)
 *     groups[key].append(s)
 *   end for
 *   return values of groups
 */
function groupAnagrams(strings: string[]): string[][] {
    const groups = new Map<string, string[]>();
    
    for (const s of strings) {
        const key = s.split("").sort().join("");
        
        if (!groups.has(key)) {
            groups.set(key, []);
        }
        groups.get(key)!.push(s);
    }
    
    return Array.from(groups.values());
}

// ==================== LONGEST COMMON SUBSEQUENCE ====================

/**
 * Longest Common Subsequence
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 * 
 * PSEUDOCODE:
 * LCS(s1, s2):
 *   m ← length(s1)
 *   n ← length(s2)
 *   dp ← (m+1) x (n+1) matrix of zeros
 *   
 *   for i ← 1 to m do
 *     for j ← 1 to n do
 *       if s1[i-1] = s2[j-1] then
 *         dp[i][j] ← dp[i-1][j-1] + 1
 *       else
 *         dp[i][j] ← max(dp[i-1][j], dp[i][j-1])
 *       end if
 *     end for
 *   end for
 *   
 *   // Backtrack to find the actual subsequence
 *   return backtrack(dp, s1, s2)
 */
function longestCommonSubsequence(s1: string, s2: string): string {
    const m = s1.length;
    const n = s2.length;
    
    // Create DP table
    const dp: number[][] = [];
    for (let i = 0; i <= m; i++) {
        dp[i] = new Array(n + 1).fill(0);
    }
    
    // Fill DP table
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    // Backtrack to find the actual subsequence
    let lcs = "";
    let i = m, j = n;
    
    while (i > 0 && j > 0) {
        if (s1[i - 1] === s2[j - 1]) {
            lcs = s1[i - 1] + lcs;
            i--;
            j--;
        } else if (dp[i - 1][j] > dp[i][j - 1]) {
            i--;
        } else {
            j--;
        }
    }
    
    return lcs;
}

/**
 * LCS length only (space optimized)
 * Space Complexity: O(n)
 */
function lcsLength(s1: string, s2: string): number {
    const m = s1.length;
    const n = s2.length;
    
    let prev = new Array(n + 1).fill(0);
    let curr = new Array(n + 1).fill(0);
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                curr[j] = prev[j - 1] + 1;
            } else {
                curr[j] = Math.max(prev[j], curr[j - 1]);
            }
        }
        [prev, curr] = [curr, prev];
    }
    
    return prev[n];
}

// ==================== LONGEST COMMON SUBSTRING ====================

/**
 * Longest Common Substring
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 * 
 * PSEUDOCODE:
 * LONGEST_COMMON_SUBSTRING(s1, s2):
 *   m ← length(s1)
 *   n ← length(s2)
 *   dp ← (m+1) x (n+1) matrix of zeros
 *   maxLen ← 0
 *   endPos ← 0
 *   
 *   for i ← 1 to m do
 *     for j ← 1 to n do
 *       if s1[i-1] = s2[j-1] then
 *         dp[i][j] ← dp[i-1][j-1] + 1
 *         if dp[i][j] > maxLen then
 *           maxLen ← dp[i][j]
 *           endPos ← i
 *         end if
 *       end if
 *     end for
 *   end for
 *   
 *   return s1[endPos - maxLen..endPos - 1]
 */
function longestCommonSubstring(s1: string, s2: string): string {
    const m = s1.length;
    const n = s2.length;
    
    const dp: number[][] = [];
    for (let i = 0; i <= m; i++) {
        dp[i] = new Array(n + 1).fill(0);
    }
    
    let maxLen = 0;
    let endPos = 0;
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
                
                if (dp[i][j] > maxLen) {
                    maxLen = dp[i][j];
                    endPos = i;
                }
            }
        }
    }
    
    return s1.substring(endPos - maxLen, endPos);
}

// ==================== EDIT DISTANCE ====================

/**
 * Edit Distance (Levenshtein Distance)
 * Time Complexity: O(m * n)
 * Space Complexity: O(m * n)
 * 
 * PSEUDOCODE:
 * EDIT_DISTANCE(s1, s2):
 *   m ← length(s1)
 *   n ← length(s2)
 *   dp ← (m+1) x (n+1) matrix
 *   
 *   // Initialize base cases
 *   for i ← 0 to m do dp[i][0] ← i
 *   for j ← 0 to n do dp[0][j] ← j
 *   
 *   for i ← 1 to m do
 *     for j ← 1 to n do
 *       if s1[i-1] = s2[j-1] then
 *         dp[i][j] ← dp[i-1][j-1]
 *       else
 *         dp[i][j] ← 1 + min(dp[i-1][j],     // Delete
 *                           dp[i][j-1],       // Insert
 *                           dp[i-1][j-1])     // Replace
 *       end if
 *     end for
 *   end for
 *   
 *   return dp[m][n]
 */
function editDistance(s1: string, s2: string): number {
    const m = s1.length;
    const n = s2.length;
    
    const dp: number[][] = [];
    for (let i = 0; i <= m; i++) {
        dp[i] = new Array(n + 1);
    }
    
    // Initialize base cases
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    
    // Fill DP table
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i - 1][j],     // Delete
                    dp[i][j - 1],     // Insert
                    dp[i - 1][j - 1]  // Replace
                );
            }
        }
    }
    
    return dp[m][n];
}

/**
 * Edit distance with operations
 */
interface EditOperation {
    type: "insert" | "delete" | "replace" | "keep";
    char: string;
    position: number;
}

function editDistanceWithOperations(s1: string, s2: string): { distance: number; operations: EditOperation[] } {
    const m = s1.length;
    const n = s2.length;
    
    const dp: number[][] = [];
    for (let i = 0; i <= m; i++) {
        dp[i] = new Array(n + 1);
    }
    
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(dp[i - 1][j], dp[i][j - 1], dp[i - 1][j - 1]);
            }
        }
    }
    
    // Backtrack to find operations
    const operations: EditOperation[] = [];
    let i = m, j = n;
    
    while (i > 0 || j > 0) {
        if (i > 0 && j > 0 && s1[i - 1] === s2[j - 1]) {
            operations.unshift({ type: "keep", char: s1[i - 1], position: i - 1 });
            i--;
            j--;
        } else if (j > 0 && (i === 0 || dp[i][j - 1] <= dp[i - 1][j] && dp[i][j - 1] <= dp[i - 1][j - 1])) {
            operations.unshift({ type: "insert", char: s2[j - 1], position: i });
            j--;
        } else if (i > 0 && (j === 0 || dp[i - 1][j] <= dp[i][j - 1] && dp[i - 1][j] <= dp[i - 1][j - 1])) {
            operations.unshift({ type: "delete", char: s1[i - 1], position: i - 1 });
            i--;
        } else {
            operations.unshift({ type: "replace", char: `${s1[i - 1]}->${s2[j - 1]}`, position: i - 1 });
            i--;
            j--;
        }
    }
    
    return { distance: dp[m][n], operations };
}

// ==================== STRING COMPRESSION ====================

/**
 * Run-length encoding
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * PSEUDOCODE:
 * RUN_LENGTH_ENCODE(s):
 *   if s is empty then return ""
 *   
 *   result ← ""
 *   count ← 1
 *   
 *   for i ← 1 to length(s) - 1 do
 *     if s[i] = s[i-1] then
 *       count ← count + 1
 *     else
 *       result ← result + s[i-1] + count
 *       count ← 1
 *     end if
 *   end for
 *   
 *   result ← result + s[last] + count
 *   return result
 */
function runLengthEncode(s: string): string {
    if (s.length === 0) return "";
    
    let result = "";
    let count = 1;
    
    for (let i = 1; i < s.length; i++) {
        if (s[i] === s[i - 1]) {
            count++;
        } else {
            result += s[i - 1] + count;
            count = 1;
        }
    }
    
    result += s[s.length - 1] + count;
    return result;
}

/**
 * Run-length decoding
 */
function runLengthDecode(encoded: string): string {
    let result = "";
    let i = 0;
    
    while (i < encoded.length) {
        const char = encoded[i];
        i++;
        
        let countStr = "";
        while (i < encoded.length && /\d/.test(encoded[i])) {
            countStr += encoded[i];
            i++;
        }
        
        const count = parseInt(countStr) || 1;
        result += char.repeat(count);
    }
    
    return result;
}

/**
 * String compression (only if shorter)
 */
function compressString(s: string): string {
    const compressed = runLengthEncode(s);
    return compressed.length < s.length ? compressed : s;
}

// ==================== STRING PERMUTATIONS ====================

/**
 * Generate all permutations of a string
 * Time Complexity: O(n * n!)
 * Space Complexity: O(n * n!)
 * 
 * PSEUDOCODE:
 * PERMUTATIONS(s):
 *   results ← []
 *   BACKTRACK(chars, 0, results)
 *   return results
 * 
 * BACKTRACK(chars, start, results):
 *   if start = length(chars) then
 *     results.append(join(chars))
 *     return
 *   end if
 *   
 *   for i ← start to length(chars) - 1 do
 *     swap chars[start] and chars[i]
 *     BACKTRACK(chars, start + 1, results)
 *     swap chars[start] and chars[i]  // backtrack
 *   end for
 */
function permutations(s: string): string[] {
    const results: string[] = [];
    const chars = s.split("");
    
    function backtrack(start: number): void {
        if (start === chars.length) {
            results.push(chars.join(""));
            return;
        }
        
        for (let i = start; i < chars.length; i++) {
            [chars[start], chars[i]] = [chars[i], chars[start]];
            backtrack(start + 1);
            [chars[start], chars[i]] = [chars[i], chars[start]];
        }
    }
    
    backtrack(0);
    return results;
}

/**
 * Unique permutations (handles duplicates)
 */
function uniquePermutations(s: string): string[] {
    const results: string[] = [];
    const chars = s.split("").sort();
    const used = new Array(chars.length).fill(false);
    
    function backtrack(current: string): void {
        if (current.length === chars.length) {
            results.push(current);
            return;
        }
        
        for (let i = 0; i < chars.length; i++) {
            if (used[i]) continue;
            if (i > 0 && chars[i] === chars[i - 1] && !used[i - 1]) continue;
            
            used[i] = true;
            backtrack(current + chars[i]);
            used[i] = false;
        }
    }
    
    backtrack("");
    return results;
}

// ==================== UTILITY FUNCTIONS ====================

/**
 * Check if string contains only unique characters
 */
function hasUniqueChars(s: string): boolean {
    const seen = new Set<string>();
    
    for (const char of s) {
        if (seen.has(char)) return false;
        seen.add(char);
    }
    
    return true;
}

/**
 * Find first non-repeating character
 */
function firstNonRepeating(s: string): string | null {
    const count = new Map<string, number>();
    
    for (const char of s) {
        count.set(char, (count.get(char) || 0) + 1);
    }
    
    for (const char of s) {
        if (count.get(char) === 1) {
            return char;
        }
    }
    
    return null;
}

/**
 * Check if one string is rotation of another
 * Time Complexity: O(n)
 */
function isRotation(s1: string, s2: string): boolean {
    if (s1.length !== s2.length) return false;
    return (s1 + s1).includes(s2);
}

/**
 * Count and say sequence
 */
function countAndSay(n: number): string {
    if (n === 1) return "1";
    
    let result = "1";
    
    for (let i = 2; i <= n; i++) {
        let next = "";
        let count = 1;
        
        for (let j = 1; j < result.length; j++) {
            if (result[j] === result[j - 1]) {
                count++;
            } else {
                next += count + result[j - 1];
                count = 1;
            }
        }
        
        next += count + result[result.length - 1];
        result = next;
    }
    
    return result;
}

/**
 * Valid parentheses check
 */
function isValidParentheses(s: string): boolean {
    const stack: string[] = [];
    const pairs: Record<string, string> = {
        ')': '(',
        ']': '[',
        '}': '{'
    };
    
    for (const char of s) {
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
        } else if (char === ')' || char === ']' || char === '}') {
            if (stack.length === 0 || stack.pop() !== pairs[char]) {
                return false;
            }
        }
    }
    
    return stack.length === 0;
}

/**
 * Longest valid parentheses substring
 */
function longestValidParentheses(s: string): number {
    let maxLen = 0;
    const stack: number[] = [-1];
    
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') {
            stack.push(i);
        } else {
            stack.pop();
            
            if (stack.length === 0) {
                stack.push(i);
            } else {
                maxLen = Math.max(maxLen, i - stack[stack.length - 1]);
            }
        }
    }
    
    return maxLen;
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== String Manipulation Algorithms (TypeScript) ===");
    
    // Basic operations
    console.log("\n--- Basic String Operations ---");
    const str = "Hello World";
    console.log(`Original: "${str}"`);
    console.log(`Reversed: "${reverseString(str)}"`);
    console.log(`Words reversed: "${reverseWords(str)}"`);
    
    // Palindrome
    console.log("\n--- Palindrome ---");
    console.log(`"racecar" is palindrome:`, isPalindrome("racecar"));
    console.log(`"A man, a plan, a canal: Panama" is palindrome:`, 
        isPalindromeAlphanumeric("A man, a plan, a canal: Panama"));
    console.log(`Longest palindromic substring of "babad":`, 
        longestPalindromicSubstring("babad"));
    console.log(`Count palindromic substrings in "aaa":`, 
        countPalindromicSubstrings("aaa"));
    
    // Anagram
    console.log("\n--- Anagram ---");
    console.log(`"listen" and "silent" are anagrams:`, isAnagram("listen", "silent"));
    console.log(`Group anagrams of ["eat","tea","tan","ate","nat","bat"]:`);
    const groups = groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]);
    groups.forEach(g => console.log(`  [${g.join(", ")}]`));
    
    // LCS
    console.log("\n--- Longest Common Subsequence ---");
    console.log(`LCS of "ABCDGH" and "AEDFHR":`, longestCommonSubsequence("ABCDGH", "AEDFHR"));
    console.log(`LCS length:`, lcsLength("ABCDGH", "AEDFHR"));
    
    // Longest Common Substring
    console.log("\n--- Longest Common Substring ---");
    console.log(`Longest common substring of "ABABC" and "BABCA":`, 
        longestCommonSubstring("ABABC", "BABCA"));
    
    // Edit Distance
    console.log("\n--- Edit Distance ---");
    console.log(`Edit distance between "kitten" and "sitting":`, 
        editDistance("kitten", "sitting"));
    
    const editResult = editDistanceWithOperations("kitten", "sitting");
    console.log("Operations:");
    editResult.operations.forEach(op => {
        if (op.type !== "keep") {
            console.log(`  ${op.type}: ${op.char} at position ${op.position}`);
        }
    });
    
    // String Compression
    console.log("\n--- String Compression ---");
    console.log(`RLE of "aabcccccaaa":`, runLengthEncode("aabcccccaaa"));
    console.log(`Decode "a2b1c5a3":`, runLengthDecode("a2b1c5a3"));
    
    // Permutations
    console.log("\n--- Permutations ---");
    console.log(`Permutations of "abc":`, permutations("abc"));
    console.log(`Unique permutations of "aab":`, uniquePermutations("aab"));
    
    // Utility functions
    console.log("\n--- Utility Functions ---");
    console.log(`"abcdef" has unique chars:`, hasUniqueChars("abcdef"));
    console.log(`First non-repeating in "leetcode":`, firstNonRepeating("leetcode"));
    console.log(`"waterbottle" is rotation of "erbottlewat":`, 
        isRotation("waterbottle", "erbottlewat"));
    console.log(`Count and say (5):`, countAndSay(5));
    console.log(`"()[]{}" has valid parentheses:`, isValidParentheses("()[]{}"));
    console.log(`Longest valid parentheses in ")()())":`, 
        longestValidParentheses(")()())"));
}

// Export for use as module
export {
    reverseString,
    reverseInPlace,
    reverseWords,
    isPalindrome,
    isPalindromeAlphanumeric,
    longestPalindromicSubstring,
    countPalindromicSubstrings,
    isAnagram,
    groupAnagrams,
    longestCommonSubsequence,
    lcsLength,
    longestCommonSubstring,
    editDistance,
    editDistanceWithOperations,
    runLengthEncode,
    runLengthDecode,
    compressString,
    permutations,
    uniquePermutations,
    hasUniqueChars,
    firstNonRepeating,
    isRotation,
    countAndSay,
    isValidParentheses,
    longestValidParentheses
};

// Run demo
main();
