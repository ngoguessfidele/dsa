/*
String Manipulation in C++

This file contains implementations of various string manipulation algorithms
including reverse, palindrome check, anagram check, string compression,
longest common prefix, and more.
*/

#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <unordered_map>
#include <unordered_set>
#include <cctype>

using namespace std;

// ==================== STRING REVERSE ====================

/*
String Reverse
Time Complexity: O(n)
Space Complexity: O(1) for in-place, O(n) for new string

PSEUDOCODE:
REVERSE_STRING(s):
  n ← length(s)
  for i ← 0 to n/2 - 1 do
    SWAP(s[i], s[n-1-i])
  end for
*/
string reverseString(const string& s) {
    string result = s;
    int n = result.length();
    for (int i = 0; i < n / 2; ++i) {
        swap(result[i], result[n - 1 - i]);
    }
    return result;
}

void reverseStringInPlace(string& s) {
    int n = s.length();
    for (int i = 0; i < n / 2; ++i) {
        swap(s[i], s[n - 1 - i]);
    }
}

// ==================== PALINDROME CHECK ====================

/*
Palindrome Check
Time Complexity: O(n)
Space Complexity: O(1)

PSEUDOCODE:
IS_PALINDROME(s):
  n ← length(s)
  for i ← 0 to n/2 - 1 do
    if s[i] != s[n-1-i] then return false
  end for
  return true
*/
bool isPalindrome(const string& s) {
    int n = s.length();
    for (int i = 0; i < n / 2; ++i) {
        if (s[i] != s[n - 1 - i]) {
            return false;
        }
    }
    return true;
}

bool isPalindromeIgnoreCase(const string& s) {
    int n = s.length();
    for (int i = 0; i < n / 2; ++i) {
        if (tolower(s[i]) != tolower(s[n - 1 - i])) {
            return false;
        }
    }
    return true;
}

// ==================== ANAGRAM CHECK ====================

/*
Anagram Check using Sorting
Time Complexity: O(n log n)
Space Complexity: O(n)
*/
bool isAnagramSort(string s1, string s2) {
    if (s1.length() != s2.length()) {
        return false;
    }

    sort(s1.begin(), s1.end());
    sort(s2.begin(), s2.end());

    return s1 == s2;
}

/*
Anagram Check using Hash Map
Time Complexity: O(n)
Space Complexity: O(1) (assuming ASCII)
*/
bool isAnagramHash(const string& s1, const string& s2) {
    if (s1.length() != s2.length()) {
        return false;
    }

    unordered_map<char, int> count;
    for (char c : s1) {
        count[c]++;
    }

    for (char c : s2) {
        count[c]--;
        if (count[c] < 0) {
            return false;
        }
    }

    return true;
}

// ==================== STRING COMPRESSION ====================

/*
String Compression (Run Length Encoding)
Time Complexity: O(n)
Space Complexity: O(n)

PSEUDOCODE:
COMPRESS_STRING(s):
  result ← ""
  n ← length(s)
  i ← 0
  while i < n do
    count ← 1
    while i+1 < n and s[i] == s[i+1] do
      count++, i++
    end while
    result ← result + s[i] + to_string(count)
    i++
  end while
  return result if length(result) < n else s
*/
string compressString(const string& s) {
    if (s.empty()) return s;

    string result = "";
    int n = s.length();
    int i = 0;

    while (i < n) {
        int count = 1;
        while (i + 1 < n && s[i] == s[i + 1]) {
            count++;
            i++;
        }
        result += s[i];
        result += to_string(count);
        i++;
    }

    return result.length() < n ? result : s;
}

// ==================== LONGEST COMMON PREFIX ====================

/*
Longest Common Prefix
Time Complexity: O(m*n) where m is number of strings, n is average length
Space Complexity: O(1)

PSEUDOCODE:
LONGEST_COMMON_PREFIX(strs):
  if strs is empty then return ""
  prefix ← strs[0]
  for each string s in strs[1..] do
    while s does not start with prefix do
      prefix ← prefix[0..length(prefix)-2]
      if prefix is empty then return ""
    end while
  end for
  return prefix
*/
string longestCommonPrefix(const vector<string>& strs) {
    if (strs.empty()) return "";

    string prefix = strs[0];

    for (size_t i = 1; i < strs.size(); ++i) {
        while (strs[i].find(prefix) != 0) {
            prefix = prefix.substr(0, prefix.length() - 1);
            if (prefix.empty()) return "";
        }
    }

    return prefix;
}

// ==================== SUBSTRING SEARCH ====================

/*
Check if string contains substring
Time Complexity: O(n*m) worst case
Space Complexity: O(1)
*/
bool containsSubstring(const string& s, const string& substr) {
    return s.find(substr) != string::npos;
}

// ==================== COUNT OCCURRENCES ====================

/*
Count occurrences of substring
Time Complexity: O(n*m)
Space Complexity: O(1)
*/
int countSubstringOccurrences(const string& s, const string& substr) {
    if (substr.empty()) return 0;

    int count = 0;
    size_t pos = 0;
    while ((pos = s.find(substr, pos)) != string::npos) {
        count++;
        pos += substr.length();
    }
    return count;
}

// ==================== REMOVE DUPLICATES ====================

/*
Remove duplicate characters
Time Complexity: O(n)
Space Complexity: O(1) (assuming ASCII)

PSEUDOCODE:
REMOVE_DUPLICATES(s):
  seen ← boolean array of size 256
  result ← ""
  for each char c in s do
    if not seen[c] then
      result ← result + c
      seen[c] ← true
    end if
  end for
  return result
*/
string removeDuplicates(const string& s) {
    vector<bool> seen(256, false);
    string result = "";

    for (char c : s) {
        if (!seen[c]) {
            result += c;
            seen[c] = true;
        }
    }

    return result;
}

// ==================== FIRST NON-REPEATING CHARACTER ====================

/*
First non-repeating character
Time Complexity: O(n)
Space Complexity: O(1) (assuming ASCII)
*/
char firstNonRepeatingChar(const string& s) {
    vector<int> count(256, 0);

    for (char c : s) {
        count[c]++;
    }

    for (char c : s) {
        if (count[c] == 1) {
            return c;
        }
    }

    return '\0'; // No non-repeating character
}

// ==================== STRING ROTATION ====================

/*
Check if one string is rotation of another
Time Complexity: O(n)
Space Complexity: O(n)
*/
bool isRotation(const string& s1, const string& s2) {
    if (s1.length() != s2.length()) return false;
    string concatenated = s1 + s1;
    return concatenated.find(s2) != string::npos;
}

// ==================== WORD FREQUENCY ====================

/*
Word frequency count
Time Complexity: O(n)
Space Complexity: O(m) where m is number of unique words
*/
unordered_map<string, int> wordFrequency(const string& text) {
    unordered_map<string, int> freq;
    string word = "";

    for (char c : text) {
        if (isalnum(c)) {
            word += tolower(c);
        } else {
            if (!word.empty()) {
                freq[word]++;
                word = "";
            }
        }
    }

    if (!word.empty()) {
        freq[word]++;
    }

    return freq;
}

// ==================== STRING TO INTEGER ====================

/*
String to Integer (atoi implementation)
Time Complexity: O(n)
Space Complexity: O(1)
*/
int stringToInt(const string& s) {
    if (s.empty()) return 0;

    int i = 0;
    int sign = 1;
    long result = 0;

    // Skip leading whitespace
    while (i < s.length() && s[i] == ' ') i++;

    // Check sign
    if (i < s.length() && (s[i] == '+' || s[i] == '-')) {
        sign = (s[i] == '-') ? -1 : 1;
        i++;
    }

    // Convert digits
    while (i < s.length() && isdigit(s[i])) {
        result = result * 10 + (s[i] - '0');

        // Check overflow
        if (result * sign > INT_MAX) return INT_MAX;
        if (result * sign < INT_MIN) return INT_MIN;

        i++;
    }

    return result * sign;
}

// ==================== INTEGER TO STRING ====================

/*
Integer to String
Time Complexity: O(log n)
Space Complexity: O(log n)
*/
string intToString(int num) {
    if (num == 0) return "0";

    bool negative = num < 0;
    num = abs(num);

    string result = "";
    while (num > 0) {
        result = char('0' + num % 10) + result;
        num /= 10;
    }

    if (negative) result = "-" + result;
    return result;
}

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== String Manipulation Demo ===\n";

    // String Reverse
    string s = "Hello World";
    cout << "Original: " << s << endl;
    cout << "Reversed: " << reverseString(s) << endl;

    // Palindrome Check
    string pal1 = "radar";
    string pal2 = "hello";
    cout << "\nPalindrome check:" << endl;
    cout << pal1 << " is palindrome: " << (isPalindrome(pal1) ? "Yes" : "No") << endl;
    cout << pal2 << " is palindrome: " << (isPalindrome(pal2) ? "Yes" : "No") << endl;

    // Anagram Check
    string ana1 = "listen";
    string ana2 = "silent";
    cout << "\nAnagram check:" << endl;
    cout << ana1 << " and " << ana2 << " are anagrams: " << (isAnagramHash(ana1, ana2) ? "Yes" : "No") << endl;

    // String Compression
    string comp = "aaabbbcccaaa";
    cout << "\nString compression:" << endl;
    cout << "Original: " << comp << endl;
    cout << "Compressed: " << compressString(comp) << endl;

    // Longest Common Prefix
    vector<string> strs = {"flower", "flow", "flight"};
    cout << "\nLongest common prefix:" << endl;
    cout << "Strings: ";
    for (const string& str : strs) cout << str << " ";
    cout << endl;
    cout << "LCP: " << longestCommonPrefix(strs) << endl;

    // Remove Duplicates
    string dup = "programming";
    cout << "\nRemove duplicates:" << endl;
    cout << "Original: " << dup << endl;
    cout << "Without duplicates: " << removeDuplicates(dup) << endl;

    // First Non-Repeating Character
    string fnr = "swiss";
    cout << "\nFirst non-repeating character:" << endl;
    cout << "String: " << fnr << endl;
    char fnrc = firstNonRepeatingChar(fnr);
    cout << "First non-repeating: " << (fnrc ? string(1, fnrc) : "None") << endl;

    // String Rotation
    string rot1 = "waterbottle";
    string rot2 = "erbottlewat";
    cout << "\nString rotation check:" << endl;
    cout << rot2 << " is rotation of " << rot1 << ": " << (isRotation(rot1, rot2) ? "Yes" : "No") << endl;

    // String to Integer
    string num_str = " -42";
    cout << "\nString to integer:" << endl;
    cout << "String: \"" << num_str << "\"" << endl;
    cout << "Integer: " << stringToInt(num_str) << endl;

    // Integer to String
    int num = -12345;
    cout << "\nInteger to string:" << endl;
    cout << "Integer: " << num << endl;
    cout << "String: \"" << intToString(num) << "\"" << endl;

    return 0;
}