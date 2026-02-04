/**
 * String Manipulation Algorithms in JavaScript
 * 
 * This file contains implementations of various string manipulation
 * functions including reverse, palindrome check, anagram operations, etc.
 */

// ==================== STRING REVERSE ====================

/**
 * Reverse a String
 * Time Complexity: O(n)
 * Space Complexity: O(n) - strings are immutable in JS
 * 
 * Strengths:
 *   - Simple and intuitive
 *   - Works for any string
 * 
 * Weaknesses:
 *   - Creates new string (immutable strings)
 *   - Not in-place
 * 
 * PSEUDOCODE:
 * REVERSE_STRING(str):
 *   chars ← convert str to array
 *   left ← 0
 *   right ← length(chars) - 1
 *   
 *   while left < right do
 *     swap chars[left] and chars[right]
 *     left ← left + 1
 *     right ← right - 1
 *   end while
 *   
 *   return join chars to string
 */
function reverseString(str) {
    const chars = str.split('');
    let left = 0;
    let right = chars.length - 1;
    
    while (left < right) {
        [chars[left], chars[right]] = [chars[right], chars[left]];
        left++;
        right--;
    }
    
    return chars.join('');
}

/**
 * Reverse Words in a String
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * PSEUDOCODE:
 * REVERSE_WORDS(str):
 *   words ← split str by spaces
 *   reverse words array
 *   return join words with space
 */
function reverseWords(str) {
    return str.trim().split(/\s+/).reverse().join(' ');
}

// ==================== PALINDROME ====================

/**
 * Check if String is Palindrome
 * Time Complexity: O(n)
 * Space Complexity: O(1) with two pointers
 * 
 * Strengths:
 *   - Linear time complexity
 *   - Early termination on mismatch
 *   - Can ignore case and non-alphanumeric
 * 
 * Weaknesses:
 *   - Simple version doesn't handle special chars
 * 
 * PSEUDOCODE:
 * IS_PALINDROME(str):
 *   left ← 0
 *   right ← length(str) - 1
 *   
 *   while left < right do
 *     if str[left] ≠ str[right] then
 *       return false
 *     end if
 *     left ← left + 1
 *     right ← right - 1
 *   end while
 *   
 *   return true
 */
function isPalindrome(str) {
    let left = 0;
    let right = str.length - 1;
    
    while (left < right) {
        if (str[left] !== str[right]) {
            return false;
        }
        left++;
        right--;
    }
    
    return true;
}

/**
 * Check if String is Palindrome (ignoring non-alphanumeric)
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * IS_PALINDROME_ALPHANUM(str):
 *   left ← 0
 *   right ← length(str) - 1
 *   
 *   while left < right do
 *     while left < right AND NOT is_alphanumeric(str[left]) do
 *       left ← left + 1
 *     end while
 *     while left < right AND NOT is_alphanumeric(str[right]) do
 *       right ← right - 1
 *     end while
 *     
 *     if to_lower(str[left]) ≠ to_lower(str[right]) then
 *       return false
 *     end if
 *     left ← left + 1
 *     right ← right - 1
 *   end while
 *   
 *   return true
 */
function isPalindromeAlphanumeric(str) {
    const isAlphanumeric = (char) => /[a-zA-Z0-9]/.test(char);
    
    let left = 0;
    let right = str.length - 1;
    
    while (left < right) {
        while (left < right && !isAlphanumeric(str[left])) {
            left++;
        }
        while (left < right && !isAlphanumeric(str[right])) {
            right--;
        }
        
        if (str[left].toLowerCase() !== str[right].toLowerCase()) {
            return false;
        }
        left++;
        right--;
    }
    
    return true;
}

// ==================== ANAGRAM ====================

/**
 * Check if Two Strings are Anagrams
 * Time Complexity: O(n)
 * Space Complexity: O(k) where k is character set size
 * 
 * Strengths:
 *   - Linear time using hash map
 *   - Works with any character set
 * 
 * Weaknesses:
 *   - Extra space for frequency map
 * 
 * PSEUDOCODE:
 * ARE_ANAGRAMS(str1, str2):
 *   if length(str1) ≠ length(str2) then
 *     return false
 *   end if
 *   
 *   freq ← empty map
 *   
 *   for each char in str1 do
 *     freq[char] ← freq[char] + 1
 *   end for
 *   
 *   for each char in str2 do
 *     freq[char] ← freq[char] - 1
 *     if freq[char] < 0 then
 *       return false
 *     end if
 *   end for
 *   
 *   return true
 */
function areAnagrams(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    
    const freq = new Map();
    
    for (const char of str1) {
        freq.set(char, (freq.get(char) || 0) + 1);
    }
    
    for (const char of str2) {
        const count = freq.get(char);
        if (!count) {
            return false;
        }
        freq.set(char, count - 1);
    }
    
    return true;
}

/**
 * Group Anagrams
 * Time Complexity: O(n * k log k) where n is number of strings, k is max string length
 * Space Complexity: O(n * k)
 * 
 * PSEUDOCODE:
 * GROUP_ANAGRAMS(strs):
 *   groups ← empty map
 *   
 *   for each str in strs do
 *     key ← sort(str)
 *     groups[key].append(str)
 *   end for
 *   
 *   return values of groups
 */
function groupAnagrams(strs) {
    const groups = new Map();
    
    for (const str of strs) {
        const key = str.split('').sort().join('');
        if (!groups.has(key)) {
            groups.set(key, []);
        }
        groups.get(key).push(str);
    }
    
    return Array.from(groups.values());
}

// ==================== LONGEST COMMON PREFIX ====================

/**
 * Find Longest Common Prefix
 * Time Complexity: O(S) where S is sum of all characters
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple vertical scanning
 *   - Early termination
 * 
 * Weaknesses:
 *   - Not optimal for very long strings with short prefix
 * 
 * PSEUDOCODE:
 * LONGEST_COMMON_PREFIX(strs):
 *   if strs is empty then
 *     return ""
 *   end if
 *   
 *   prefix ← strs[0]
 *   
 *   for i ← 1 to length(strs) - 1 do
 *     while strs[i] does not start with prefix do
 *       prefix ← prefix[0..length(prefix)-2]
 *       if prefix is empty then
 *         return ""
 *       end if
 *     end while
 *   end for
 *   
 *   return prefix
 */
function longestCommonPrefix(strs) {
    if (strs.length === 0) {
        return "";
    }
    
    let prefix = strs[0];
    
    for (let i = 1; i < strs.length; i++) {
        while (!strs[i].startsWith(prefix)) {
            prefix = prefix.substring(0, prefix.length - 1);
            if (prefix === "") {
                return "";
            }
        }
    }
    
    return prefix;
}

// ==================== LONGEST COMMON SUBSTRING ====================

/**
 * Find Longest Common Substring (Dynamic Programming)
 * Time Complexity: O(n * m)
 * Space Complexity: O(n * m)
 * 
 * Strengths:
 *   - Finds actual substring
 *   - Guaranteed to find optimal
 * 
 * Weaknesses:
 *   - Quadratic space (can be optimized)
 * 
 * PSEUDOCODE:
 * LONGEST_COMMON_SUBSTRING(str1, str2):
 *   dp ← 2D array of size (n+1) x (m+1)
 *   maxLen ← 0
 *   endIdx ← 0
 *   
 *   for i ← 1 to n do
 *     for j ← 1 to m do
 *       if str1[i-1] = str2[j-1] then
 *         dp[i][j] ← dp[i-1][j-1] + 1
 *         if dp[i][j] > maxLen then
 *           maxLen ← dp[i][j]
 *           endIdx ← i
 *         end if
 *       end if
 *     end for
 *   end for
 *   
 *   return str1[endIdx - maxLen..endIdx - 1]
 */
function longestCommonSubstring(str1, str2) {
    const n = str1.length;
    const m = str2.length;
    
    const dp = Array(n + 1).fill(null).map(() => Array(m + 1).fill(0));
    
    let maxLen = 0;
    let endIdx = 0;
    
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= m; j++) {
            if (str1[i - 1] === str2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
                if (dp[i][j] > maxLen) {
                    maxLen = dp[i][j];
                    endIdx = i;
                }
            }
        }
    }
    
    return str1.substring(endIdx - maxLen, endIdx);
}

// ==================== LONGEST COMMON SUBSEQUENCE ====================

/**
 * Find Longest Common Subsequence
 * Time Complexity: O(n * m)
 * Space Complexity: O(n * m)
 * 
 * Strengths:
 *   - Classic DP problem
 *   - Returns actual subsequence
 * 
 * Weaknesses:
 *   - Quadratic space
 *   - Not optimal for very long strings
 * 
 * PSEUDOCODE:
 * LCS(str1, str2):
 *   dp ← 2D array of size (n+1) x (m+1)
 *   
 *   for i ← 1 to n do
 *     for j ← 1 to m do
 *       if str1[i-1] = str2[j-1] then
 *         dp[i][j] ← dp[i-1][j-1] + 1
 *       else
 *         dp[i][j] ← max(dp[i-1][j], dp[i][j-1])
 *       end if
 *     end for
 *   end for
 *   
 *   // Backtrack to find LCS
 *   return backtrack(dp, str1, str2)
 */
function longestCommonSubsequence(str1, str2) {
    const n = str1.length;
    const m = str2.length;
    
    const dp = Array(n + 1).fill(null).map(() => Array(m + 1).fill(0));
    
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= m; j++) {
            if (str1[i - 1] === str2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }
    
    // Backtrack to find the LCS
    let lcs = "";
    let i = n, j = m;
    
    while (i > 0 && j > 0) {
        if (str1[i - 1] === str2[j - 1]) {
            lcs = str1[i - 1] + lcs;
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

// ==================== EDIT DISTANCE ====================

/**
 * Levenshtein Distance (Edit Distance)
 * Time Complexity: O(n * m)
 * Space Complexity: O(n * m) or O(min(n, m)) with optimization
 * 
 * Strengths:
 *   - Measures string similarity
 *   - Useful for spell checkers, DNA sequence alignment
 * 
 * Weaknesses:
 *   - Quadratic complexity
 *   - All operations have equal cost
 * 
 * PSEUDOCODE:
 * EDIT_DISTANCE(str1, str2):
 *   dp ← 2D array of size (n+1) x (m+1)
 *   
 *   // Base cases
 *   for i ← 0 to n do dp[i][0] ← i
 *   for j ← 0 to m do dp[0][j] ← j
 *   
 *   for i ← 1 to n do
 *     for j ← 1 to m do
 *       if str1[i-1] = str2[j-1] then
 *         dp[i][j] ← dp[i-1][j-1]
 *       else
 *         dp[i][j] ← 1 + min(dp[i-1][j],    // delete
 *                           dp[i][j-1],     // insert
 *                           dp[i-1][j-1])   // replace
 *       end if
 *     end for
 *   end for
 *   
 *   return dp[n][m]
 */
function editDistance(str1, str2) {
    const n = str1.length;
    const m = str2.length;
    
    const dp = Array(n + 1).fill(null).map(() => Array(m + 1).fill(0));
    
    // Base cases
    for (let i = 0; i <= n; i++) {
        dp[i][0] = i;
    }
    for (let j = 0; j <= m; j++) {
        dp[0][j] = j;
    }
    
    for (let i = 1; i <= n; i++) {
        for (let j = 1; j <= m; j++) {
            if (str1[i - 1] === str2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i - 1][j],     // delete
                    dp[i][j - 1],     // insert
                    dp[i - 1][j - 1]  // replace
                );
            }
        }
    }
    
    return dp[n][m];
}

// ==================== STRING COMPRESSION ====================

/**
 * Run-Length Encoding
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Simple compression
 *   - Good for repetitive strings
 * 
 * Weaknesses:
 *   - Can increase size for non-repetitive strings
 * 
 * PSEUDOCODE:
 * RUN_LENGTH_ENCODE(str):
 *   result ← ""
 *   count ← 1
 *   
 *   for i ← 1 to length(str) - 1 do
 *     if str[i] = str[i-1] then
 *       count ← count + 1
 *     else
 *       result ← result + str[i-1] + count
 *       count ← 1
 *     end if
 *   end for
 *   
 *   result ← result + last_char + count
 *   return result if shorter else str
 */
function runLengthEncode(str) {
    if (str.length === 0) {
        return "";
    }
    
    let result = "";
    let count = 1;
    
    for (let i = 1; i <= str.length; i++) {
        if (i < str.length && str[i] === str[i - 1]) {
            count++;
        } else {
            result += str[i - 1] + count;
            count = 1;
        }
    }
    
    return result.length < str.length ? result : str;
}

/**
 * Run-Length Decoding
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * PSEUDOCODE:
 * RUN_LENGTH_DECODE(encoded):
 *   result ← ""
 *   i ← 0
 *   
 *   while i < length(encoded) do
 *     char ← encoded[i]
 *     i ← i + 1
 *     num ← ""
 *     while i < length(encoded) AND is_digit(encoded[i]) do
 *       num ← num + encoded[i]
 *       i ← i + 1
 *     end while
 *     result ← result + repeat(char, int(num))
 *   end while
 *   
 *   return result
 */
function runLengthDecode(encoded) {
    let result = "";
    let i = 0;
    
    while (i < encoded.length) {
        const char = encoded[i];
        i++;
        
        let num = "";
        while (i < encoded.length && /\d/.test(encoded[i])) {
            num += encoded[i];
            i++;
        }
        
        result += char.repeat(parseInt(num) || 1);
    }
    
    return result;
}

// ==================== STRING ROTATION ====================

/**
 * Check if String is Rotation of Another
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * Strengths:
 *   - Simple concatenation trick
 *   - Linear time
 * 
 * Weaknesses:
 *   - Requires string concatenation
 * 
 * PSEUDOCODE:
 * IS_ROTATION(str1, str2):
 *   if length(str1) ≠ length(str2) then
 *     return false
 *   end if
 *   return (str1 + str1).contains(str2)
 */
function isRotation(str1, str2) {
    if (str1.length !== str2.length) {
        return false;
    }
    return (str1 + str1).includes(str2);
}

// ==================== LONGEST PALINDROMIC SUBSTRING ====================

/**
 * Find Longest Palindromic Substring
 * Time Complexity: O(n^2)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Expand around center approach
 *   - Constant space
 * 
 * Weaknesses:
 *   - Quadratic time (Manacher's is O(n))
 * 
 * PSEUDOCODE:
 * LONGEST_PALINDROMIC_SUBSTRING(s):
 *   start ← 0, maxLen ← 1
 *   
 *   for i ← 0 to n-1 do
 *     // Odd length palindrome
 *     len1 ← expand_around_center(s, i, i)
 *     // Even length palindrome
 *     len2 ← expand_around_center(s, i, i+1)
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
function expandAroundCenter(s, left, right) {
    while (left >= 0 && right < s.length && s[left] === s[right]) {
        left--;
        right++;
    }
    return right - left - 1;
}

function longestPalindromicSubstring(s) {
    if (s.length < 2) {
        return s;
    }
    
    let start = 0;
    let maxLen = 1;
    
    for (let i = 0; i < s.length; i++) {
        // Odd length palindrome
        const len1 = expandAroundCenter(s, i, i);
        // Even length palindrome
        const len2 = expandAroundCenter(s, i, i + 1);
        
        const len = Math.max(len1, len2);
        if (len > maxLen) {
            maxLen = len;
            start = i - Math.floor((len - 1) / 2);
        }
    }
    
    return s.substring(start, start + maxLen);
}

// ==================== CHARACTER FREQUENCY ====================

/**
 * Count Character Frequencies
 * Time Complexity: O(n)
 * Space Complexity: O(k) where k is unique characters
 * 
 * PSEUDOCODE:
 * COUNT_FREQUENCIES(str):
 *   freq ← empty map
 *   for each char in str do
 *     freq[char] ← freq[char] + 1
 *   end for
 *   return freq
 */
function countFrequencies(str) {
    const freq = new Map();
    
    for (const char of str) {
        freq.set(char, (freq.get(char) || 0) + 1);
    }
    
    return freq;
}

/**
 * Find First Non-Repeating Character
 * Time Complexity: O(n)
 * Space Complexity: O(k)
 * 
 * PSEUDOCODE:
 * FIRST_NON_REPEATING(str):
 *   freq ← COUNT_FREQUENCIES(str)
 *   for i ← 0 to n-1 do
 *     if freq[str[i]] = 1 then
 *       return i
 *     end if
 *   end for
 *   return -1
 */
function firstNonRepeating(str) {
    const freq = countFrequencies(str);
    
    for (let i = 0; i < str.length; i++) {
        if (freq.get(str[i]) === 1) {
            return i;
        }
    }
    
    return -1;
}

// ==================== VALID PARENTHESES ====================

/**
 * Check if Parentheses are Valid
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * PSEUDOCODE:
 * IS_VALID_PARENTHESES(s):
 *   stack ← empty stack
 *   pairs ← {')': '(', ']': '[', '}': '{'}
 *   
 *   for each char in s do
 *     if char is opening bracket then
 *       stack.push(char)
 *     else if char is closing bracket then
 *       if stack is empty OR stack.top ≠ pairs[char] then
 *         return false
 *       end if
 *       stack.pop()
 *     end if
 *   end for
 *   
 *   return stack is empty
 */
function isValidParentheses(s) {
    const stack = [];
    const pairs = {
        ')': '(',
        ']': '[',
        '}': '{'
    };
    
    for (const char of s) {
        if (char === '(' || char === '[' || char === '{') {
            stack.push(char);
        } else if (char === ')' || char === ']' || char === '}') {
            if (stack.length === 0 || stack[stack.length - 1] !== pairs[char]) {
                return false;
            }
            stack.pop();
        }
    }
    
    return stack.length === 0;
}

// ==================== ATOI (STRING TO INTEGER) ====================

/**
 * Convert String to Integer (atoi)
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * PSEUDOCODE:
 * ATOI(str):
 *   i ← 0
 *   // Skip whitespace
 *   while i < n AND str[i] = ' ' do i ← i + 1
 *   
 *   // Handle sign
 *   sign ← 1
 *   if str[i] = '-' OR str[i] = '+' then
 *     sign ← -1 if str[i] = '-' else 1
 *     i ← i + 1
 *   end if
 *   
 *   // Process digits
 *   result ← 0
 *   while i < n AND is_digit(str[i]) do
 *     digit ← str[i] - '0'
 *     // Check overflow
 *     if result > (INT_MAX - digit) / 10 then
 *       return INT_MAX if sign = 1 else INT_MIN
 *     end if
 *     result ← result * 10 + digit
 *     i ← i + 1
 *   end while
 *   
 *   return sign * result
 */
function myAtoi(str) {
    const INT_MAX = 2147483647;
    const INT_MIN = -2147483648;
    
    let i = 0;
    const n = str.length;
    
    // Skip whitespace
    while (i < n && str[i] === ' ') {
        i++;
    }
    
    // Handle sign
    let sign = 1;
    if (i < n && (str[i] === '-' || str[i] === '+')) {
        sign = str[i] === '-' ? -1 : 1;
        i++;
    }
    
    // Process digits
    let result = 0;
    while (i < n && /\d/.test(str[i])) {
        const digit = parseInt(str[i]);
        
        // Check overflow
        if (result > Math.floor((INT_MAX - digit) / 10)) {
            return sign === 1 ? INT_MAX : INT_MIN;
        }
        
        result = result * 10 + digit;
        i++;
    }
    
    return sign * result;
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== String Manipulation Algorithms Demo ===\n");
    
    // String Reverse
    console.log("--- String Reverse ---");
    const str = "Hello World";
    console.log(`Original: "${str}"`);
    console.log(`Reversed: "${reverseString(str)}"`);
    console.log(`Words Reversed: "${reverseWords(str)}"`);
    
    // Palindrome
    console.log("\n--- Palindrome Check ---");
    const palindromes = ["racecar", "hello", "A man a plan a canal Panama"];
    for (const p of palindromes) {
        console.log(`"${p}": Simple=${isPalindrome(p)}, Alphanumeric=${isPalindromeAlphanumeric(p)}`);
    }
    
    // Anagram
    console.log("\n--- Anagram Check ---");
    console.log(`"listen" and "silent": ${areAnagrams("listen", "silent")}`);
    console.log(`"hello" and "world": ${areAnagrams("hello", "world")}`);
    
    // Group Anagrams
    console.log("\n--- Group Anagrams ---");
    const words = ["eat", "tea", "tan", "ate", "nat", "bat"];
    console.log(`Input: [${words.join(", ")}]`);
    const groups = groupAnagrams(words);
    groups.forEach((group, i) => console.log(`Group ${i + 1}: [${group.join(", ")}]`));
    
    // Longest Common Prefix
    console.log("\n--- Longest Common Prefix ---");
    const strs = ["flower", "flow", "flight"];
    console.log(`Strings: [${strs.join(", ")}]`);
    console.log(`LCP: "${longestCommonPrefix(strs)}"`);
    
    // Longest Common Substring
    console.log("\n--- Longest Common Substring ---");
    const s1 = "ABABC", s2 = "BABCA";
    console.log(`"${s1}" and "${s2}": "${longestCommonSubstring(s1, s2)}"`);
    
    // Longest Common Subsequence
    console.log("\n--- Longest Common Subsequence ---");
    const a = "AGGTAB", b = "GXTXAYB";
    console.log(`"${a}" and "${b}": "${longestCommonSubsequence(a, b)}"`);
    
    // Edit Distance
    console.log("\n--- Edit Distance ---");
    console.log(`"kitten" to "sitting": ${editDistance("kitten", "sitting")}`);
    console.log(`"sunday" to "saturday": ${editDistance("sunday", "saturday")}`);
    
    // String Compression
    console.log("\n--- Run-Length Encoding ---");
    const toCompress = "aabcccccaaa";
    const compressed = runLengthEncode(toCompress);
    console.log(`Original: "${toCompress}"`);
    console.log(`Compressed: "${compressed}"`);
    console.log(`Decoded: "${runLengthDecode(compressed)}"`);
    
    // String Rotation
    console.log("\n--- String Rotation ---");
    console.log(`"waterbottle" is rotation of "erbottlewat": ${isRotation("waterbottle", "erbottlewat")}`);
    console.log(`"hello" is rotation of "world": ${isRotation("hello", "world")}`);
    
    // Longest Palindromic Substring
    console.log("\n--- Longest Palindromic Substring ---");
    const palStr = "babad";
    console.log(`"${palStr}": "${longestPalindromicSubstring(palStr)}"`);
    
    // Character Frequency
    console.log("\n--- Character Frequency ---");
    const freqStr = "aabbccc";
    const freq = countFrequencies(freqStr);
    console.log(`"${freqStr}": ${JSON.stringify(Object.fromEntries(freq))}`);
    console.log(`First non-repeating in "loveleetcode": index ${firstNonRepeating("loveleetcode")}`);
    
    // Valid Parentheses
    console.log("\n--- Valid Parentheses ---");
    console.log(`"()[]{}": ${isValidParentheses("()[]{}")}`);
    console.log(`"([)]": ${isValidParentheses("([)]")}`);
    console.log(`"{[]}": ${isValidParentheses("{[]}")}`);
    
    // String to Integer
    console.log("\n--- String to Integer (atoi) ---");
    console.log(`"   -42": ${myAtoi("   -42")}`);
    console.log(`"4193 with words": ${myAtoi("4193 with words")}`);
    console.log(`"words and 987": ${myAtoi("words and 987")}`);
}

// Export for use as module
module.exports = {
    reverseString,
    reverseWords,
    isPalindrome,
    isPalindromeAlphanumeric,
    areAnagrams,
    groupAnagrams,
    longestCommonPrefix,
    longestCommonSubstring,
    longestCommonSubsequence,
    editDistance,
    runLengthEncode,
    runLengthDecode,
    isRotation,
    expandAroundCenter,
    longestPalindromicSubstring,
    countFrequencies,
    firstNonRepeating,
    isValidParentheses,
    myAtoi
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
