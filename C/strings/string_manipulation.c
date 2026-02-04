#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

/*
 * Reverse a String (In-place)
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple and efficient
 *   - In-place operation
 *   - Linear time
 * 
 * Weaknesses:
 *   - Modifies original string
 */
/*
 * PSEUDOCODE: Reverse String - O(n)
 * ----------------------------------
 * REVERSE_STRING(str):
 *   left ← 0
 *   right ← length(str) - 1
 *   while left < right do
 *     SWAP(str[left], str[right])
 *     left++
 *     right--
 *   end while
 */
void reverseString(char *str) {
    int n = strlen(str);
    int left = 0, right = n - 1;
    
    while (left < right) {
        char temp = str[left];
        str[left] = str[right];
        str[right] = temp;
        left++;
        right--;
    }
}

/*
 * Reverse Words in a String
 * Time Complexity: O(n)
 * Space Complexity: O(1) in-place
 * 
 * Example: "Hello World" -> "World Hello"
 */
/*
 * PSEUDOCODE: Reverse Words - O(n)
 * ---------------------------------
 * REVERSE_WORDS(str):
 *   // Step 1: Reverse entire string
 *   REVERSE_STRING(str)
 *   
 *   // Step 2: Reverse each word
 *   start ← 0
 *   for end ← 0 to length(str) do
 *     if str[end] = ' ' OR str[end] = '\0' then
 *       REVERSE(str[start..end-1])
 *       start ← end + 1
 *     end if
 *   end for
 */
void reverseWords(char *str) {
    int n = strlen(str);
    
    // Step 1: Reverse the entire string
    reverseString(str);
    
    // Step 2: Reverse each word
    int start = 0;
    for (int end = 0; end <= n; end++) {
        if (str[end] == ' ' || str[end] == '\0') {
            // Reverse word from start to end-1
            int left = start, right = end - 1;
            while (left < right) {
                char temp = str[left];
                str[left] = str[right];
                str[right] = temp;
                left++;
                right--;
            }
            start = end + 1;
        }
    }
}

/*
 * Check if String is Palindrome
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Efficient two-pointer approach
 *   - No extra space needed
 * 
 * Weaknesses:
 *   - Case sensitive (can be modified)
 */
/*
 * PSEUDOCODE: Check Palindrome - O(n)
 * ------------------------------------
 * IS_PALINDROME(str):
 *   left ← 0
 *   right ← length(str) - 1
 *   while left < right do
 *     if str[left] ≠ str[right] then
 *       return FALSE
 *     end if
 *     left++
 *     right--
 *   end while
 *   return TRUE
 */
int isPalindrome(const char *str) {
    int left = 0;
    int right = strlen(str) - 1;
    
    while (left < right) {
        if (str[left] != str[right]) {
            return 0;
        }
        left++;
        right--;
    }
    return 1;
}

/*
 * Check if String is Palindrome (Ignoring case and non-alphanumeric)
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
/*
 * PSEUDOCODE: Palindrome Ignore Case - O(n)
 * ------------------------------------------
 * IS_PALINDROME_IGNORE_CASE(str):
 *   left ← 0, right ← length(str) - 1
 *   while left < right do
 *     // Skip non-alphanumeric
 *     while left < right AND NOT isAlphanumeric(str[left]) do left++
 *     while left < right AND NOT isAlphanumeric(str[right]) do right--
 *     if toLowerCase(str[left]) ≠ toLowerCase(str[right]) then
 *       return FALSE
 *     end if
 *     left++, right--
 *   end while
 *   return TRUE
 */
int isPalindromeIgnoreCase(const char *str) {
    int left = 0;
    int right = strlen(str) - 1;
    
    while (left < right) {
        // Skip non-alphanumeric characters
        while (left < right && !isalnum(str[left])) left++;
        while (left < right && !isalnum(str[right])) right--;
        
        if (tolower(str[left]) != tolower(str[right])) {
            return 0;
        }
        left++;
        right--;
    }
    return 1;
}

/*
 * Find Longest Palindromic Substring (Expand Around Center)
 * Time Complexity: O(n^2)
 * Space Complexity: O(1)
 * 
 * Strengths:
 *   - Simple to understand
 *   - Constant space
 * 
 * Weaknesses:
 *   - Quadratic time complexity
 *   - Manacher's algorithm is O(n) but more complex
 */
int expandAroundCenter(const char *str, int left, int right) {
    int n = strlen(str);
    while (left >= 0 && right < n && str[left] == str[right]) {
        left--;
        right++;
    }
    return right - left - 1;
}

/*
 * PSEUDOCODE: Longest Palindromic Substring - O(n²)
 * ---------------------------------------------------
 * LONGEST_PALINDROMIC_SUBSTRING(str):
 *   n ← length(str)
 *   start ← 0, maxLen ← 1
 *   
 *   for i ← 0 to n-1 do
 *     // Odd length palindromes (center at i)
 *     len1 ← EXPAND_AROUND_CENTER(str, i, i)
 *     // Even length palindromes (center between i and i+1)
 *     len2 ← EXPAND_AROUND_CENTER(str, i, i+1)
 *     len ← MAX(len1, len2)
 *     
 *     if len > maxLen then
 *       maxLen ← len
 *       start ← i - (len-1)/2
 *     end if
 *   end for
 *   return str[start..start+maxLen-1]
 */
void longestPalindromicSubstring(const char *str) {
    int n = strlen(str);
    if (n == 0) {
        printf("Longest Palindromic Substring: (empty)\n");
        return;
    }
    
    int start = 0, maxLen = 1;
    
    for (int i = 0; i < n; i++) {
        // Odd length palindromes
        int len1 = expandAroundCenter(str, i, i);
        // Even length palindromes
        int len2 = expandAroundCenter(str, i, i + 1);
        
        int len = (len1 > len2) ? len1 : len2;
        
        if (len > maxLen) {
            maxLen = len;
            start = i - (len - 1) / 2;
        }
    }
    
    printf("Longest Palindromic Substring: ");
    for (int i = start; i < start + maxLen; i++) {
        printf("%c", str[i]);
    }
    printf(" (length: %d)\n", maxLen);
}

/*
 * Check if Two Strings are Anagrams
 * Time Complexity: O(n)
 * Space Complexity: O(1) - fixed size array for character counts
 * 
 * Strengths:
 *   - Linear time complexity
 *   - Single pass through both strings
 *   - Constant space (256 characters)
 * 
 * Weaknesses:
 *   - Case sensitive (can be modified)
 *   - Only works for ASCII characters
 */
/*
 * PSEUDOCODE: Check Anagrams - O(n)
 * ----------------------------------
 * ARE_ANAGRAMS(str1, str2):
 *   if length(str1) ≠ length(str2) then return FALSE
 *   count ← array[256] initialized to 0
 *   
 *   for i ← 0 to length(str1)-1 do
 *     count[str1[i]]++
 *     count[str2[i]]--
 *   end for
 *   
 *   for i ← 0 to 255 do
 *     if count[i] ≠ 0 then return FALSE
 *   end for
 *   return TRUE
 */
int areAnagrams(const char *str1, const char *str2) {
    int len1 = strlen(str1);
    int len2 = strlen(str2);
    
    if (len1 != len2) {
        return 0;
    }
    
    int count[256] = {0};
    
    for (int i = 0; i < len1; i++) {
        count[(unsigned char)str1[i]]++;
        count[(unsigned char)str2[i]]--;
    }
    
    for (int i = 0; i < 256; i++) {
        if (count[i] != 0) {
            return 0;
        }
    }
    
    return 1;
}

/*
 * Check if Two Strings are Anagrams (Ignoring case and spaces)
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
/*
 * PSEUDOCODE: Anagrams Ignore Case - O(n)
 * ----------------------------------------
 * ARE_ANAGRAMS_IGNORE_CASE(str1, str2):
 *   count ← array[26] initialized to 0
 *   for each char c in str1 do
 *     if isAlpha(c) then count[toLowerCase(c) - 'a']++
 *   end for
 *   for each char c in str2 do
 *     if isAlpha(c) then count[toLowerCase(c) - 'a']--
 *   end for
 *   return ALL elements in count are 0
 */
int areAnagramsIgnoreCase(const char *str1, const char *str2) {
    int count[26] = {0};
    
    for (int i = 0; str1[i]; i++) {
        if (isalpha(str1[i])) {
            count[tolower(str1[i]) - 'a']++;
        }
    }
    
    for (int i = 0; str2[i]; i++) {
        if (isalpha(str2[i])) {
            count[tolower(str2[i]) - 'a']--;
        }
    }
    
    for (int i = 0; i < 26; i++) {
        if (count[i] != 0) {
            return 0;
        }
    }
    
    return 1;
}

/*
 * Find All Anagrams of Pattern in Text
 * Time Complexity: O(n) using sliding window
 * Space Complexity: O(1)
 */
/*
 * PSEUDOCODE: Find All Anagrams - O(n)
 * -------------------------------------
 * FIND_ALL_ANAGRAMS(text, pattern):
 *   patternCount ← character count of pattern
 *   windowCount ← character count of text[0..m-1]
 *   
 *   for i ← 0 to n-m do
 *     if patternCount = windowCount then
 *       print "Anagram found at index i"
 *     end if
 *     // Slide window
 *     windowCount[text[i]]--
 *     windowCount[text[i+m]]++
 *   end for
 */
void findAllAnagrams(const char *text, const char *pattern) {
    int n = strlen(text);
    int m = strlen(pattern);
    
    if (n < m) {
        printf("No anagrams found\n");
        return;
    }
    
    int patternCount[256] = {0};
    int windowCount[256] = {0};
    
    // Count pattern characters
    for (int i = 0; i < m; i++) {
        patternCount[(unsigned char)pattern[i]]++;
        windowCount[(unsigned char)text[i]]++;
    }
    
    printf("Anagrams of '%s' found at indices: ", pattern);
    int found = 0;
    
    for (int i = 0; i <= n - m; i++) {
        // Check if current window matches pattern
        int match = 1;
        for (int j = 0; j < 256; j++) {
            if (patternCount[j] != windowCount[j]) {
                match = 0;
                break;
            }
        }
        
        if (match) {
            printf("%d ", i);
            found = 1;
        }
        
        // Slide window
        if (i < n - m) {
            windowCount[(unsigned char)text[i]]--;
            windowCount[(unsigned char)text[i + m]]++;
        }
    }
    
    if (!found) printf("None");
    printf("\n");
}

/*
 * Remove Duplicate Characters from String
 * Time Complexity: O(n)
 * Space Complexity: O(1) - fixed size boolean array
 */
/*
 * PSEUDOCODE: Remove Duplicates - O(n)
 * -------------------------------------
 * REMOVE_DUPLICATES(str):
 *   seen ← array[256] initialized to FALSE
 *   writeIndex ← 0
 *   for i ← 0 to length(str)-1 do
 *     if NOT seen[str[i]] then
 *       seen[str[i]] ← TRUE
 *       str[writeIndex++] ← str[i]
 *     end if
 *   end for
 *   str[writeIndex] ← '\0'
 */
void removeDuplicates(char *str) {
    int seen[256] = {0};
    int writeIndex = 0;
    
    for (int i = 0; str[i]; i++) {
        if (!seen[(unsigned char)str[i]]) {
            seen[(unsigned char)str[i]] = 1;
            str[writeIndex++] = str[i];
        }
    }
    str[writeIndex] = '\0';
}

/*
 * Count Character Occurrences
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
/*
 * PSEUDOCODE: Count Occurrences - O(n)
 * -------------------------------------
 * COUNT_OCCURRENCES(str, c):
 *   count ← 0
 *   for each char in str do
 *     if char = c then count++
 *   end for
 *   return count
 */
int countOccurrences(const char *str, char c) {
    int count = 0;
    for (int i = 0; str[i]; i++) {
        if (str[i] == c) {
            count++;
        }
    }
    return count;
}

/*
 * Find First Non-Repeating Character
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
/*
 * PSEUDOCODE: First Non-Repeating Character - O(n)
 * -------------------------------------------------
 * FIRST_NON_REPEATING(str):
 *   count ← array[256] initialized to 0
 *   // First pass: count all characters
 *   for each char c in str do
 *     count[c]++
 *   end for
 *   // Second pass: find first with count 1
 *   for each char c in str do
 *     if count[c] = 1 then return c
 *   end for
 *   return '\0'  // No non-repeating character
 */
char firstNonRepeating(const char *str) {
    int count[256] = {0};
    
    // Count all characters
    for (int i = 0; str[i]; i++) {
        count[(unsigned char)str[i]]++;
    }
    
    // Find first with count 1
    for (int i = 0; str[i]; i++) {
        if (count[(unsigned char)str[i]] == 1) {
            return str[i];
        }
    }
    
    return '\0';  // No non-repeating character
}

/*
 * Check if String Contains Only Digits
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
/*
 * PSEUDOCODE: Check if Numeric - O(n)
 * ------------------------------------
 * IS_NUMERIC(str):
 *   if str is empty then return FALSE
 *   for each char c in str do
 *     if NOT isDigit(c) then return FALSE
 *   end for
 *   return TRUE
 */
int isNumeric(const char *str) {
    if (*str == '\0') return 0;
    
    for (int i = 0; str[i]; i++) {
        if (!isdigit(str[i])) {
            return 0;
        }
    }
    return 1;
}

/*
 * Convert String to Lowercase
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
/*
 * PSEUDOCODE: Convert to Lowercase - O(n)
 * ----------------------------------------
 * TO_LOWERCASE(str):
 *   for i ← 0 to length(str)-1 do
 *     str[i] ← toLowerCase(str[i])
 *   end for
 */
void toLowercase(char *str) {
    for (int i = 0; str[i]; i++) {
        str[i] = tolower(str[i]);
    }
}

/*
 * Convert String to Uppercase
 * Time Complexity: O(n)
 * Space Complexity: O(1)
 */
/*
 * PSEUDOCODE: Convert to Uppercase - O(n)
 * ----------------------------------------
 * TO_UPPERCASE(str):
 *   for i ← 0 to length(str)-1 do
 *     str[i] ← toUpperCase(str[i])
 *   end for
 */
void toUppercase(char *str) {
    for (int i = 0; str[i]; i++) {
        str[i] = toupper(str[i]);
    }
}

/*
 * String Rotation Check
 * Time Complexity: O(n)
 * Space Complexity: O(n)
 * 
 * Check if str2 is a rotation of str1
 * Example: "waterbottle" rotated -> "erbottlewat"
 */
/*
 * PSEUDOCODE: Check String Rotation - O(n)
 * -----------------------------------------
 * IS_ROTATION(str1, str2):
 *   if length(str1) ≠ length(str2) then return FALSE
 *   // Concatenate str1 with itself
 *   concat ← str1 + str1
 *   // If str2 is substring of concat, it's a rotation
 *   return CONTAINS(concat, str2)
 */
int isRotation(const char *str1, const char *str2) {
    int len1 = strlen(str1);
    int len2 = strlen(str2);
    
    if (len1 != len2 || len1 == 0) {
        return 0;
    }
    
    // Concatenate str1 with itself and check if str2 is a substring
    char *concat = (char *)malloc((2 * len1 + 1) * sizeof(char));
    strcpy(concat, str1);
    strcat(concat, str1);
    
    int result = (strstr(concat, str2) != NULL);
    free(concat);
    
    return result;
}

/*
 * Longest Common Prefix of Array of Strings
 * Time Complexity: O(S) where S is sum of all characters in all strings
 * Space Complexity: O(1)
 */
/*
 * PSEUDOCODE: Longest Common Prefix - O(S)
 * -----------------------------------------
 * LONGEST_COMMON_PREFIX(strs, n):
 *   if n = 0 then return empty
 *   prefix ← strs[0]
 *   for i ← 1 to n-1 do
 *     j ← 0
 *     while prefix[j] ≠ '\0' AND strs[i][j] ≠ '\0' AND
 *           prefix[j] = strs[i][j] do
 *       j++
 *     end while
 *     prefix ← prefix[0..j-1]  // Truncate to matching part
 *   end for
 *   return prefix
 */
void longestCommonPrefix(char **strs, int n) {
    if (n == 0) {
        printf("Longest Common Prefix: (empty)\n");
        return;
    }
    
    char *prefix = strs[0];
    
    for (int i = 1; i < n; i++) {
        int j = 0;
        while (prefix[j] && strs[i][j] && prefix[j] == strs[i][j]) {
            j++;
        }
        prefix = strs[0];
        prefix[j] = '\0';  // Truncate prefix
    }
    
    printf("Longest Common Prefix: '%s'\n", strs[0]);
}

int main() {
    // Test reverse
    char str1[] = "Hello World";
    printf("Original: %s\n", str1);
    reverseString(str1);
    printf("Reversed: %s\n\n", str1);
    
    // Test reverse words
    char str2[] = "Hello World from C";
    printf("Original: %s\n", str2);
    reverseWords(str2);
    printf("Words Reversed: %s\n\n", str2);
    
    // Test palindrome
    printf("'radar' is palindrome: %s\n", isPalindrome("radar") ? "Yes" : "No");
    printf("'hello' is palindrome: %s\n", isPalindrome("hello") ? "Yes" : "No");
    printf("'A man a plan a canal Panama' (ignore case): %s\n\n", 
           isPalindromeIgnoreCase("A man a plan a canal Panama") ? "Yes" : "No");
    
    // Test longest palindromic substring
    longestPalindromicSubstring("babad");
    longestPalindromicSubstring("cbbd");
    printf("\n");
    
    // Test anagrams
    printf("'listen' and 'silent' are anagrams: %s\n", 
           areAnagrams("listen", "silent") ? "Yes" : "No");
    printf("'hello' and 'world' are anagrams: %s\n", 
           areAnagrams("hello", "world") ? "Yes" : "No");
    printf("'Dormitory' and 'Dirty Room' (ignore case/space): %s\n\n", 
           areAnagramsIgnoreCase("Dormitory", "Dirty Room") ? "Yes" : "No");
    
    // Test find all anagrams
    findAllAnagrams("cbaebabacd", "abc");
    printf("\n");
    
    // Test remove duplicates
    char str3[] = "programming";
    printf("Original: %s\n", str3);
    removeDuplicates(str3);
    printf("After removing duplicates: %s\n\n", str3);
    
    // Test first non-repeating
    printf("First non-repeating in 'leetcode': %c\n", firstNonRepeating("leetcode"));
    printf("First non-repeating in 'aabb': %c\n\n", firstNonRepeating("aabb"));
    
    // Test rotation
    printf("'waterbottle' and 'erbottlewat' are rotations: %s\n", 
           isRotation("waterbottle", "erbottlewat") ? "Yes" : "No");
    printf("'hello' and 'lohel' are rotations: %s\n", 
           isRotation("hello", "lohel") ? "Yes" : "No");
    
    return 0;
}
