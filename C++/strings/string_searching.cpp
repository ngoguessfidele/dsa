/*
String Searching Algorithms in C++

This file contains implementations of various string searching algorithms
including naive search, KMP, Rabin-Karp, Boyer-Moore, and Z-algorithm.
*/

#include <iostream>
#include <string>
#include <vector>
#include <unordered_map>

using namespace std;

// ==================== NAIVE STRING SEARCH ====================

/*
Naive String Search
Time Complexity: O((n-m+1)*m) worst case
Space Complexity: O(1)

PSEUDOCODE:
NAIVE_SEARCH(text, pattern):
  n ← length(text)
  m ← length(pattern)
  for i ← 0 to n-m do
    j ← 0
    while j < m and text[i+j] == pattern[j] do
      j++
    end while
    if j == m then return i
  end for
  return -1
*/
vector<int> naiveSearch(const string& text, const string& pattern) {
    vector<int> occurrences;
    int n = text.length();
    int m = pattern.length();

    for (int i = 0; i <= n - m; ++i) {
        int j = 0;
        while (j < m && text[i + j] == pattern[j]) {
            j++;
        }
        if (j == m) {
            occurrences.push_back(i);
        }
    }

    return occurrences;
}

// ==================== KNUTH-MORRIS-PRATT (KMP) ====================

/*
KMP Algorithm
Time Complexity: O(n + m)
Space Complexity: O(m)

PSEUDOCODE:
COMPUTE_LPS(pattern):
  m ← length(pattern)
  lps[0] ← 0
  len ← 0
  i ← 1
  while i < m do
    if pattern[i] == pattern[len] then
      len++, lps[i] ← len, i++
    else
      if len != 0 then len ← lps[len-1]
      else lps[i] ← 0, i++
    end if
  end while

KMP_SEARCH(text, pattern):
  n ← length(text), m ← length(pattern)
  lps ← COMPUTE_LPS(pattern)
  i ← 0, j ← 0
  while i < n do
    if pattern[j] == text[i] then i++, j++
    if j == m then return i - j
    else if i < n and pattern[j] != text[i] then
      if j != 0 then j ← lps[j-1]
      else i++
    end if
  end while
  return -1
*/
vector<int> computeLPS(const string& pattern) {
    int m = pattern.length();
    vector<int> lps(m, 0);
    int len = 0;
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

    return lps;
}

vector<int> kmpSearch(const string& text, const string& pattern) {
    vector<int> occurrences;
    int n = text.length();
    int m = pattern.length();

    if (m == 0) return occurrences;

    vector<int> lps = computeLPS(pattern);
    int i = 0; // index for text
    int j = 0; // index for pattern

    while (i < n) {
        if (pattern[j] == text[i]) {
            i++;
            j++;
        }

        if (j == m) {
            occurrences.push_back(i - j);
            j = lps[j - 1];
        } else if (i < n && pattern[j] != text[i]) {
            if (j != 0) {
                j = lps[j - 1];
            } else {
                i++;
            }
        }
    }

    return occurrences;
}

// ==================== RABIN-KARP ====================

/*
Rabin-Karp Algorithm
Time Complexity: O(n + m) average, O((n-m+1)*m) worst
Space Complexity: O(1)

PSEUDOCODE:
RABIN_KARP(text, pattern, prime):
  n ← length(text), m ← length(pattern)
  pattern_hash ← 0, text_hash ← 0
  h ← 1^(m-1) mod prime
  for i ← 0 to m-1 do
    pattern_hash ← (pattern_hash * base + pattern[i]) mod prime
    text_hash ← (text_hash * base + text[i]) mod prime
  end for
  for i ← 0 to n-m do
    if pattern_hash == text_hash then
      if pattern matches text[i..i+m-1] then return i
    end if
    if i < n-m then
      text_hash ← (text_hash - text[i]*h) * base + text[i+m] mod prime
    end if
  end for
  return -1
*/
const int PRIME = 101;
const int BASE = 256;

vector<int> rabinKarp(const string& text, const string& pattern) {
    vector<int> occurrences;
    int n = text.length();
    int m = pattern.length();

    if (m > n) return occurrences;

    long long pattern_hash = 0;
    long long text_hash = 0;
    long long h = 1;

    // Calculate h = BASE^(m-1) % PRIME
    for (int i = 0; i < m - 1; ++i) {
        h = (h * BASE) % PRIME;
    }

    // Calculate initial hashes
    for (int i = 0; i < m; ++i) {
        pattern_hash = (pattern_hash * BASE + pattern[i]) % PRIME;
        text_hash = (text_hash * BASE + text[i]) % PRIME;
    }

    // Slide the pattern over text
    for (int i = 0; i <= n - m; ++i) {
        // Check if hashes match
        if (pattern_hash == text_hash) {
            // Verify characters match
            bool match = true;
            for (int j = 0; j < m; ++j) {
                if (text[i + j] != pattern[j]) {
                    match = false;
                    break;
                }
            }
            if (match) {
                occurrences.push_back(i);
            }
        }

        // Calculate hash for next window
        if (i < n - m) {
            text_hash = (text_hash - text[i] * h % PRIME + PRIME) % PRIME;
            text_hash = (text_hash * BASE + text[i + m]) % PRIME;
        }
    }

    return occurrences;
}

// ==================== BOYER-MOORE ====================

/*
Boyer-Moore Algorithm
Time Complexity: O(n/m) best case, O(n*m) worst
Space Complexity: O(m + alphabet_size)

PSEUDOCODE:
BUILD_BAD_CHAR_TABLE(pattern):
  m ← length(pattern)
  bad_char ← array of size alphabet_size filled with m
  for i ← 0 to m-2 do
    bad_char[pattern[i]] ← m - 1 - i
  end for
  return bad_char

BOYER_MOORE(text, pattern):
  n ← length(text), m ← length(pattern)
  bad_char ← BUILD_BAD_CHAR_TABLE(pattern)
  s ← 0
  while s <= n - m do
    j ← m - 1
    while j >= 0 and pattern[j] == text[s + j] do j--
    if j < 0 then return s
    else s ← s + max(1, j - bad_char[text[s + j]])
  end while
  return -1
*/
vector<int> buildBadCharTable(const string& pattern) {
    const int ALPHABET_SIZE = 256;
    vector<int> bad_char(ALPHABET_SIZE, pattern.length());

    for (int i = 0; i < pattern.length() - 1; ++i) {
        bad_char[pattern[i]] = pattern.length() - 1 - i;
    }

    return bad_char;
}

vector<int> boyerMoore(const string& text, const string& pattern) {
    vector<int> occurrences;
    int n = text.length();
    int m = pattern.length();

    if (m == 0) return occurrences;

    vector<int> bad_char = buildBadCharTable(pattern);
    int s = 0; // shift

    while (s <= n - m) {
        int j = m - 1;

        while (j >= 0 && pattern[j] == text[s + j]) {
            j--;
        }

        if (j < 0) {
            occurrences.push_back(s);
            s += (s + m < n) ? m - bad_char[text[s + m]] : 1;
        } else {
            s += max(1, j - bad_char[text[s + j]]);
        }
    }

    return occurrences;
}

// ==================== Z-ALGORITHM ====================

/*
Z-Algorithm
Time Complexity: O(n + m)
Space Complexity: O(n + m)

PSEUDOCODE:
Z_ALGORITHM(s):
  n ← length(s)
  z ← array of size n
  l ← 0, r ← 0
  for i ← 1 to n-1 do
    if i < r then z[i] ← min(r - i, z[i - l])
    while i + z[i] < n and s[z[i]] == s[i + z[i]] do z[i]++
    if i + z[i] > r then l ← i, r ← i + z[i]
  end while
  return z
*/
vector<int> zAlgorithm(const string& s) {
    int n = s.length();
    vector<int> z(n, 0);
    int l = 0, r = 0;

    for (int i = 1; i < n; ++i) {
        if (i < r) {
            z[i] = min(r - i, z[i - l]);
        }

        while (i + z[i] < n && s[z[i]] == s[i + z[i]]) {
            z[i]++;
        }

        if (i + z[i] > r) {
            l = i;
            r = i + z[i];
        }
    }

    return z;
}

/*
Z-Search for pattern in text
Time Complexity: O(n + m)
Space Complexity: O(n + m)
*/
vector<int> zSearch(const string& text, const string& pattern) {
    vector<int> occurrences;
    string concat = pattern + "$" + text;
    vector<int> z = zAlgorithm(concat);

    for (int i = pattern.length() + 1; i < concat.length(); ++i) {
        if (z[i] == pattern.length()) {
            occurrences.push_back(i - pattern.length() - 1);
        }
    }

    return occurrences;
}

// ==================== AHO-CORASICK (ADVANCED) ====================

/*
Aho-Corasick Algorithm - Multi-pattern string searching
Time Complexity: O(n + m + z) where z is total output size
Space Complexity: O(m * alphabet_size)

This is a simplified implementation for demonstration.
*/
class AhoCorasickNode {
public:
    unordered_map<char, AhoCorasickNode*> children;
    AhoCorasickNode* failure_link;
    vector<int> output; // Pattern indices that end here
    AhoCorasickNode() : failure_link(nullptr) {}
};

class AhoCorasick {
private:
    AhoCorasickNode* root;
    vector<string> patterns;

    void buildFailureLinks() {
        queue<AhoCorasickNode*> q;

        for (auto& pair : root->children) {
            pair.second->failure_link = root;
            q.push(pair.second);
        }

        while (!q.empty()) {
            AhoCorasickNode* current = q.front();
            q.pop();

            for (auto& pair : current->children) {
                char ch = pair.first;
                AhoCorasickNode* child = pair.second;
                AhoCorasickNode* failure = current->failure_link;

                while (failure != nullptr && failure->children.find(ch) == failure->children.end()) {
                    failure = failure->failure_link;
                }

                if (failure == nullptr) {
                    child->failure_link = root;
                } else {
                    child->failure_link = failure->children[ch];
                    // Merge outputs
                    for (int idx : child->failure_link->output) {
                        child->output.push_back(idx);
                    }
                }

                q.push(child);
            }
        }
    }

public:
    AhoCorasick(const vector<string>& pats) : patterns(pats) {
        root = new AhoCorasickNode();

        // Build trie
        for (int i = 0; i < patterns.size(); ++i) {
            AhoCorasickNode* node = root;
            for (char ch : patterns[i]) {
                if (node->children.find(ch) == node->children.end()) {
                    node->children[ch] = new AhoCorasickNode();
                }
                node = node->children[ch];
            }
            node->output.push_back(i);
        }

        buildFailureLinks();
    }

    vector<pair<int, int>> search(const string& text) {
        vector<pair<int, int>> results; // (position, pattern_index)
        AhoCorasickNode* current = root;

        for (int i = 0; i < text.length(); ++i) {
            char ch = text[i];

            while (current != nullptr && current->children.find(ch) == current->children.end()) {
                current = current->failure_link;
            }

            if (current == nullptr) {
                current = root;
                continue;
            }

            current = current->children[ch];

            for (int pattern_idx : current->output) {
                results.push_back({i - patterns[pattern_idx].length() + 1, pattern_idx});
            }
        }

        return results;
    }
};

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== String Searching Algorithms Demo ===\n";

    string text = "ABABDABACDABABCABAB";
    string pattern = "ABABCABAB";

    cout << "Text: " << text << endl;
    cout << "Pattern: " << pattern << endl << endl;

    // Naive Search
    vector<int> results = naiveSearch(text, pattern);
    cout << "Naive Search occurrences at positions: ";
    for (int pos : results) cout << pos << " ";
    cout << endl;

    // KMP Search
    results = kmpSearch(text, pattern);
    cout << "KMP Search occurrences at positions: ";
    for (int pos : results) cout << pos << " ";
    cout << endl;

    // Rabin-Karp
    results = rabinKarp(text, pattern);
    cout << "Rabin-Karp occurrences at positions: ";
    for (int pos : results) cout << pos << " ";
    cout << endl;

    // Boyer-Moore
    results = boyerMoore(text, pattern);
    cout << "Boyer-Moore occurrences at positions: ";
    for (int pos : results) cout << pos << " ";
    cout << endl;

    // Z-Search
    results = zSearch(text, pattern);
    cout << "Z-Algorithm occurrences at positions: ";
    for (int pos : results) cout << pos << " ";
    cout << endl;

    // Test with multiple patterns using Aho-Corasick
    cout << "\n--- Aho-Corasick Multi-pattern Search ---" << endl;
    vector<string> patterns = {"AB", "ABA", "BAB"};
    AhoCorasick ac(patterns);

    cout << "Text: " << text << endl;
    cout << "Patterns: ";
    for (const string& p : patterns) cout << p << " ";
    cout << endl;

    auto multi_results = ac.search(text);
    cout << "Occurrences: " << endl;
    for (auto& result : multi_results) {
        cout << "  Pattern " << result.second << " (" << patterns[result.second]
             << ") at position " << result.first << endl;
    }

    return 0;
}