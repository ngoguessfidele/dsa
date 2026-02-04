#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/*
 * Naive Pattern Searching
 * Time Complexity: O((n - m + 1) * m) worst case, where n = text length, m = pattern length
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple to understand and implement
 *   - No preprocessing required
 *   - Works well for short patterns
 *   - Good for small texts
 *   - No extra space needed
 * 
 * Weaknesses:
 *   - Very slow for large texts with repetitive patterns
 *   - Does not skip any characters after mismatch
 *   - Inefficient for patterns with repeated characters
 *   - O(n*m) in worst case
 */
/*
 * PSEUDOCODE: Naive Pattern Search - O((n-m+1) * m)
 * --------------------------------------------------
 * NAIVE_SEARCH(text, pattern):
 *   n ← length(text)
 *   m ← length(pattern)
 *   for i ← 0 to n-m do
 *     j ← 0
 *     while j < m AND text[i+j] = pattern[j] do
 *       j++
 *     end while
 *     if j = m then
 *       print "Pattern found at index i"
 *     end if
 *   end for
 */
void naiveSearch(const char *text, const char *pattern) {
    int n = strlen(text);
    int m = strlen(pattern);
    
    printf("Naive Search - Pattern '%s' found at indices: ", pattern);
    int found = 0;
    
    for (int i = 0; i <= n - m; i++) {
        int j;
        for (j = 0; j < m; j++) {
            if (text[i + j] != pattern[j]) {
                break;
            }
        }
        if (j == m) {
            printf("%d ", i);
            found = 1;
        }
    }
    
    if (!found) printf("Not found");
    printf("\n");
}

/*
 * KMP (Knuth-Morris-Pratt) Pattern Searching
 * Time Complexity: O(n + m) - linear time
 * Space Complexity: O(m) for the LPS (Longest Proper Prefix Suffix) array
 * 
 * Strengths:
 *   - Linear time complexity O(n + m)
 *   - Never re-examines characters of text
 *   - Efficient for patterns with repeating prefixes
 *   - Guaranteed worst-case performance
 *   - Good for streaming data (processes text left to right)
 * 
 * Weaknesses:
 *   - Requires O(m) preprocessing time and space
 *   - More complex to implement than naive approach
 *   - Not as cache-friendly as some algorithms
 *   - Overhead may not be worth it for very short patterns
 */

/*
 * PSEUDOCODE: Compute LPS Array - O(m)
 * -------------------------------------
 * COMPUTE_LPS(pattern, m, lps):
 *   len ← 0
 *   lps[0] ← 0
 *   i ← 1
 *   while i < m do
 *     if pattern[i] = pattern[len] then
 *       len++
 *       lps[i] ← len
 *       i++
 *     else
 *       if len ≠ 0 then
 *         len ← lps[len-1]  // Don't increment i
 *       else
 *         lps[i] ← 0
 *         i++
 *       end if
 *     end if
 *   end while
 */
void computeLPSArray(const char *pattern, int m, int *lps) {
    int len = 0;  // Length of previous longest prefix suffix
    lps[0] = 0;   // lps[0] is always 0
    
    int i = 1;
    while (i < m) {
        if (pattern[i] == pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0) {
                len = lps[len - 1];
            } else {
                lps[i] = 0;
                i++;
            }
        }
    }
}

/*
 * PSEUDOCODE: KMP Search - O(n + m)
 * ----------------------------------
 * KMP_SEARCH(text, pattern):
 *   n ← length(text)
 *   m ← length(pattern)
 *   lps ← COMPUTE_LPS(pattern)
 *   i ← 0, j ← 0
 *   
 *   while i < n do
 *     if pattern[j] = text[i] then
 *       i++, j++
 *     end if
 *     
 *     if j = m then
 *       print "Pattern found at index i-j"
 *       j ← lps[j-1]  // Continue searching
 *     else if i < n AND pattern[j] ≠ text[i] then
 *       if j ≠ 0 then
 *         j ← lps[j-1]  // Use LPS to skip
 *       else
 *         i++
 *       end if
 *     end if
 *   end while
 */
void KMPSearch(const char *text, const char *pattern) {
    int n = strlen(text);
    int m = strlen(pattern);
    
    int *lps = (int *)malloc(m * sizeof(int));
    computeLPSArray(pattern, m, lps);
    
    printf("KMP Search - Pattern '%s' found at indices: ", pattern);
    int found = 0;
    
    int i = 0;  // Index for text
    int j = 0;  // Index for pattern
    
    while (i < n) {
        if (pattern[j] == text[i]) {
            i++;
            j++;
        }
        
        if (j == m) {
            printf("%d ", i - j);
            found = 1;
            j = lps[j - 1];
        } else if (i < n && pattern[j] != text[i]) {
            if (j != 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }
    
    if (!found) printf("Not found");
    printf("\n");
    
    free(lps);
}

/*
 * Rabin-Karp Pattern Searching
 * Time Complexity: O(n + m) average, O(n * m) worst case (many hash collisions)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Excellent for multiple pattern searching
 *   - Average case is O(n + m)
 *   - Uses rolling hash for efficiency
 *   - Good for plagiarism detection
 *   - Can search for multiple patterns simultaneously
 * 
 * Weaknesses:
 *   - O(n * m) worst case with many spurious hits
 *   - Hash collisions require character-by-character verification
 *   - Choosing a good hash function is crucial
 *   - Not as fast as KMP for single pattern matching
 */
#define RABIN_KARP_PRIME 101
#define RABIN_KARP_BASE 256

/*
 * PSEUDOCODE: Rabin-Karp Search - O(n + m) average
 * -------------------------------------------------
 * RABIN_KARP_SEARCH(text, pattern):
 *   n ← length(text), m ← length(pattern)
 *   h ← d^(m-1) mod q  // d = alphabet size, q = prime
 *   
 *   // Compute initial hash values
 *   patternHash ← HASH(pattern[0..m-1])
 *   textHash ← HASH(text[0..m-1])
 *   
 *   for i ← 0 to n-m do
 *     if patternHash = textHash then
 *       // Verify character by character
 *       if text[i..i+m-1] = pattern then
 *         print "Pattern found at index i"
 *       end if
 *     end if
 *     
 *     // Rolling hash for next window
 *     if i < n-m then
 *       textHash ← (d*(textHash - text[i]*h) + text[i+m]) mod q
 *     end if
 *   end for
 */
void rabinKarpSearch(const char *text, const char *pattern) {
    int n = strlen(text);
    int m = strlen(pattern);
    int d = RABIN_KARP_BASE;
    int q = RABIN_KARP_PRIME;
    int h = 1;
    int patternHash = 0;
    int textHash = 0;
    
    // Calculate h = d^(m-1) % q
    for (int i = 0; i < m - 1; i++) {
        h = (h * d) % q;
    }
    
    // Calculate initial hash values
    for (int i = 0; i < m; i++) {
        patternHash = (d * patternHash + pattern[i]) % q;
        textHash = (d * textHash + text[i]) % q;
    }
    
    printf("Rabin-Karp Search - Pattern '%s' found at indices: ", pattern);
    int found = 0;
    
    for (int i = 0; i <= n - m; i++) {
        // If hashes match, verify character by character
        if (patternHash == textHash) {
            int j;
            for (j = 0; j < m; j++) {
                if (text[i + j] != pattern[j]) {
                    break;
                }
            }
            if (j == m) {
                printf("%d ", i);
                found = 1;
            }
        }
        
        // Calculate hash for next window (rolling hash)
        if (i < n - m) {
            textHash = (d * (textHash - text[i] * h) + text[i + m]) % q;
            if (textHash < 0) {
                textHash += q;
            }
        }
    }
    
    if (!found) printf("Not found");
    printf("\n");
}

/*
 * Boyer-Moore Pattern Searching (Bad Character Heuristic)
 * Time Complexity: O(n/m) best case, O(n * m) worst case, O(n) average
 * Space Complexity: O(k) where k is alphabet size (256 for ASCII)
 * 
 * Strengths:
 *   - Fastest in practice for large alphabets
 *   - Sub-linear average case O(n/m)
 *   - Skips sections of text entirely
 *   - Excellent for long patterns
 *   - Standard for text editors and search tools
 * 
 * Weaknesses:
 *   - O(n * m) worst case with small alphabets
 *   - Requires preprocessing (bad character table)
 *   - More complex implementation
 *   - Less efficient for small alphabets (like DNA)
 */
#define ALPHABET_SIZE 256

void computeBadCharTable(const char *pattern, int m, int badChar[ALPHABET_SIZE]) {
    // Initialize all occurrences as -1
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        badChar[i] = -1;
    }
    
    // Fill actual values (rightmost occurrence)
    for (int i = 0; i < m; i++) {
        badChar[(unsigned char)pattern[i]] = i;
    }
}

/*
 * PSEUDOCODE: Boyer-Moore Search (Bad Character) - O(n/m) to O(n*m)
 * ------------------------------------------------------------------
 * BOYER_MOORE_SEARCH(text, pattern):
 *   n ← length(text), m ← length(pattern)
 *   badChar ← COMPUTE_BAD_CHAR_TABLE(pattern)
 *   shift ← 0
 *   
 *   while shift ≤ n-m do
 *     j ← m-1  // Start from right
 *     
 *     // Match right to left
 *     while j ≥ 0 AND pattern[j] = text[shift+j] do
 *       j--
 *     end while
 *     
 *     if j < 0 then  // Pattern found
 *       print "Pattern found at index shift"
 *       shift += (appropriate shift for next match)
 *     else
 *       // Use bad character heuristic
 *       shift += MAX(1, j - badChar[text[shift+j]])
 *     end if
 *   end while
 */
void boyerMooreSearch(const char *text, const char *pattern) {
    int n = strlen(text);
    int m = strlen(pattern);
    
    int badChar[ALPHABET_SIZE];
    computeBadCharTable(pattern, m, badChar);
    
    printf("Boyer-Moore Search - Pattern '%s' found at indices: ", pattern);
    int found = 0;
    
    int shift = 0;
    while (shift <= n - m) {
        int j = m - 1;
        
        // Match from right to left
        while (j >= 0 && pattern[j] == text[shift + j]) {
            j--;
        }
        
        if (j < 0) {
            // Pattern found
            printf("%d ", shift);
            found = 1;
            
            // Shift pattern for next potential match
            shift += (shift + m < n) ? m - badChar[(unsigned char)text[shift + m]] : 1;
        } else {
            // Shift based on bad character heuristic
            int badCharShift = j - badChar[(unsigned char)text[shift + j]];
            shift += (badCharShift > 1) ? badCharShift : 1;
        }
    }
    
    if (!found) printf("Not found");
    printf("\n");
}

/*
 * Z-Algorithm for Pattern Matching
 * Time Complexity: O(n + m)
 * Space Complexity: O(n + m) for Z array
 * 
 * Strengths:
 *   - Linear time complexity
 *   - Simpler than KMP for some applications
 *   - Useful for finding all occurrences
 *   - Foundation for other string algorithms
 * 
 * Weaknesses:
 *   - Requires O(n + m) extra space
 *   - Slightly more space than KMP
 *   - Less intuitive than other algorithms
 */
void computeZArray(const char *str, int len, int *Z) {
    int L = 0, R = 0;
    Z[0] = 0;
    
    for (int i = 1; i < len; i++) {
        if (i > R) {
            L = R = i;
            while (R < len && str[R - L] == str[R]) {
                R++;
            }
            Z[i] = R - L;
            R--;
        } else {
            int k = i - L;
            if (Z[k] < R - i + 1) {
                Z[i] = Z[k];
            } else {
                L = i;
                while (R < len && str[R - L] == str[R]) {
                    R++;
                }
                Z[i] = R - L;
                R--;
            }
        }
    }
}

/*
 * PSEUDOCODE: Z-Algorithm Search - O(n + m)
 * ------------------------------------------
 * Z_ALGORITHM_SEARCH(text, pattern):
 *   // Create concatenated string "pattern$text"
 *   concat ← pattern + '$' + text
 *   Z ← COMPUTE_Z_ARRAY(concat)
 *   
 *   // Z[i] = length of longest substring starting at i
 *   // that matches prefix of concat
 *   for i ← 0 to length(concat)-1 do
 *     if Z[i] = length(pattern) then
 *       print "Pattern found at index i-m-1"
 *     end if
 *   end for
 */
void zAlgorithmSearch(const char *text, const char *pattern) {
    int n = strlen(text);
    int m = strlen(pattern);
    
    // Create concatenated string "pattern$text"
    int concatLen = m + 1 + n;
    char *concat = (char *)malloc((concatLen + 1) * sizeof(char));
    strcpy(concat, pattern);
    concat[m] = '$';  // Separator (must not appear in text or pattern)
    strcpy(concat + m + 1, text);
    
    int *Z = (int *)malloc(concatLen * sizeof(int));
    computeZArray(concat, concatLen, Z);
    
    printf("Z-Algorithm Search - Pattern '%s' found at indices: ", pattern);
    int found = 0;
    
    for (int i = 0; i < concatLen; i++) {
        if (Z[i] == m) {
            printf("%d ", i - m - 1);
            found = 1;
        }
    }
    
    if (!found) printf("Not found");
    printf("\n");
    
    free(concat);
    free(Z);
}

int main() {
    const char *text = "AABAACAADAABAAABAA";
    const char *pattern = "AABA";
    
    printf("Text: %s\n", text);
    printf("Pattern: %s\n\n", pattern);
    
    naiveSearch(text, pattern);
    KMPSearch(text, pattern);
    rabinKarpSearch(text, pattern);
    boyerMooreSearch(text, pattern);
    zAlgorithmSearch(text, pattern);
    
    printf("\n--- Another Example ---\n");
    const char *text2 = "ABCABCABCABC";
    const char *pattern2 = "ABC";
    
    printf("Text: %s\n", text2);
    printf("Pattern: %s\n\n", pattern2);
    
    naiveSearch(text2, pattern2);
    KMPSearch(text2, pattern2);
    rabinKarpSearch(text2, pattern2);
    boyerMooreSearch(text2, pattern2);
    zAlgorithmSearch(text2, pattern2);
    
    return 0;
}
