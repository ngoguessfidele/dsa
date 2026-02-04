/*
Trie Implementation in C++

This file contains implementations of trie data structures
including standard trie, compressed trie, ternary search tree,
and suffix tree.
*/

#include <iostream>
#include <vector>
#include <string>
#include <unordered_map>
#include <memory>
#include <algorithm>

using namespace std;

// ==================== STANDARD TRIE ====================

class TrieNode {
public:
    unordered_map<char, TrieNode*> children;
    bool is_end_of_word;
    int frequency;

    TrieNode() : is_end_of_word(false), frequency(0) {}
};

class Trie {
private:
    TrieNode* root;

    void deleteTrie(TrieNode* node) {
        if (!node) return;
        for (auto& pair : node->children) {
            deleteTrie(pair.second);
        }
        delete node;
    }

public:
    Trie() {
        root = new TrieNode();
    }

    ~Trie() {
        deleteTrie(root);
    }

    void insert(const string& word) {
        TrieNode* node = root;
        for (char ch : word) {
            if (node->children.find(ch) == node->children.end()) {
                node->children[ch] = new TrieNode();
            }
            node = node->children[ch];
        }
        node->is_end_of_word = true;
        node->frequency++;
    }

    bool search(const string& word) {
        TrieNode* node = root;
        for (char ch : word) {
            if (node->children.find(ch) == node->children.end()) {
                return false;
            }
            node = node->children[ch];
        }
        return node->is_end_of_word;
    }

    bool startsWith(const string& prefix) {
        TrieNode* node = root;
        for (char ch : prefix) {
            if (node->children.find(ch) == node->children.end()) {
                return false;
            }
            node = node->children[ch];
        }
        return true;
    }

    int getFrequency(const string& word) {
        TrieNode* node = root;
        for (char ch : word) {
            if (node->children.find(ch) == node->children.end()) {
                return 0;
            }
            node = node->children[ch];
        }
        return node->is_end_of_word ? node->frequency : 0;
    }

    vector<string> getAllWords() {
        vector<string> words;
        string current = "";
        getAllWordsHelper(root, current, words);
        return words;
    }

    void getAllWordsHelper(TrieNode* node, string current, vector<string>& words) {
        if (node->is_end_of_word) {
            words.push_back(current);
        }

        for (auto& pair : node->children) {
            getAllWordsHelper(pair.second, current + pair.first, words);
        }
    }

    vector<string> getWordsWithPrefix(const string& prefix) {
        TrieNode* node = root;
        for (char ch : prefix) {
            if (node->children.find(ch) == node->children.end()) {
                return {};
            }
            node = node->children[ch];
        }

        vector<string> words;
        getAllWordsHelper(node, prefix, words);
        return words;
    }

    bool remove(const string& word) {
        return removeHelper(root, word, 0);
    }

    bool removeHelper(TrieNode* node, const string& word, int index) {
        if (index == word.length()) {
            if (!node->is_end_of_word) return false;
            node->is_end_of_word = false;
            node->frequency--;
            return node->children.empty() && node->frequency == 0;
        }

        char ch = word[index];
        if (node->children.find(ch) == node->children.end()) {
            return false;
        }

        bool should_delete = removeHelper(node->children[ch], word, index + 1);

        if (should_delete) {
            delete node->children[ch];
            node->children.erase(ch);
            return node->children.empty() && !node->is_end_of_word;
        }

        return false;
    }
};

// ==================== COMPRESSED TRIE ====================

class CompressedTrieNode {
public:
    string key;
    CompressedTrieNode* parent;
    unordered_map<char, CompressedTrieNode*> children;
    bool is_end_of_word;

    CompressedTrieNode(const string& k = "", CompressedTrieNode* p = nullptr)
        : key(k), parent(p), is_end_of_word(false) {}
};

class CompressedTrie {
private:
    CompressedTrieNode* root;

    void deleteCompressedTrie(CompressedTrieNode* node) {
        if (!node) return;
        for (auto& pair : node->children) {
            deleteCompressedTrie(pair.second);
        }
        delete node;
    }

    CompressedTrieNode* findNode(const string& word) {
        CompressedTrieNode* node = root;
        size_t i = 0;

        while (i < word.length()) {
            bool found = false;
            for (auto& pair : node->children) {
                CompressedTrieNode* child = pair.second;
                size_t len = min(child->key.length(), word.length() - i);

                if (child->key.substr(0, len) == word.substr(i, len)) {
                    if (len == child->key.length()) {
                        node = child;
                        i += len;
                        found = true;
                        break;
                    } else {
                        // Split the node
                        CompressedTrieNode* new_node = new CompressedTrieNode(
                            child->key.substr(len), child->parent);
                        new_node->children = child->children;
                        new_node->is_end_of_word = child->is_end_of_word;

                        child->key = child->key.substr(0, len);
                        child->children.clear();
                        child->is_end_of_word = false;
                        child->children[word[i + len]] = new_node;

                        node = child;
                        i += len;
                        found = true;
                        break;
                    }
                }
            }
            if (!found) return nullptr;
        }

        return node;
    }

public:
    CompressedTrie() {
        root = new CompressedTrieNode();
    }

    ~CompressedTrie() {
        deleteCompressedTrie(root);
    }

    void insert(const string& word) {
        if (word.empty()) return;

        CompressedTrieNode* node = root;
        size_t i = 0;

        while (i < word.length()) {
            bool found = false;
            for (auto& pair : node->children) {
                CompressedTrieNode* child = pair.second;
                size_t len = min(child->key.length(), word.length() - i);

                if (child->key.substr(0, len) == word.substr(i, len)) {
                    if (len == child->key.length()) {
                        node = child;
                        i += len;
                        found = true;
                        break;
                    } else {
                        // Split the node
                        CompressedTrieNode* new_node = new CompressedTrieNode(
                            child->key.substr(len), child);
                        new_node->children = child->children;
                        new_node->is_end_of_word = child->is_end_of_word;

                        child->key = child->key.substr(0, len);
                        child->children.clear();
                        child->is_end_of_word = false;
                        child->children[child->key.back()] = new_node;

                        node = child;
                        i += len;
                        found = true;
                        break;
                    }
                }
            }

            if (!found) {
                // Create new node
                CompressedTrieNode* new_node = new CompressedTrieNode(
                    word.substr(i), node);
                node->children[word[i]] = new_node;
                node = new_node;
                break;
            }
        }

        node->is_end_of_word = true;
    }

    bool search(const string& word) {
        CompressedTrieNode* node = findNode(word);
        return node && node->is_end_of_word;
    }

    bool startsWith(const string& prefix) {
        return findNode(prefix) != nullptr;
    }
};

// ==================== TERNARY SEARCH TREE ====================

class TernaryNode {
public:
    char data;
    TernaryNode* left;
    TernaryNode* middle;
    TernaryNode* right;
    bool is_end_of_word;

    TernaryNode(char ch) : data(ch), left(nullptr), middle(nullptr),
                          right(nullptr), is_end_of_word(false) {}
};

class TernarySearchTree {
private:
    TernaryNode* root;

    void deleteTernaryTree(TernaryNode* node) {
        if (!node) return;
        deleteTernaryTree(node->left);
        deleteTernaryTree(node->middle);
        deleteTernaryTree(node->right);
        delete node;
    }

    TernaryNode* insertHelper(TernaryNode* node, const string& word, int index) {
        if (!node) {
            node = new TernaryNode(word[index]);
        }

        if (word[index] < node->data) {
            node->left = insertHelper(node->left, word, index);
        } else if (word[index] > node->data) {
            node->right = insertHelper(node->right, word, index);
        } else {
            if (index + 1 < word.length()) {
                node->middle = insertHelper(node->middle, word, index + 1);
            } else {
                node->is_end_of_word = true;
            }
        }

        return node;
    }

    bool searchHelper(TernaryNode* node, const string& word, int index) {
        if (!node) return false;

        if (word[index] < node->data) {
            return searchHelper(node->left, word, index);
        } else if (word[index] > node->data) {
            return searchHelper(node->right, word, index);
        } else {
            if (index + 1 == word.length()) {
                return node->is_end_of_word;
            }
            return searchHelper(node->middle, word, index + 1);
        }
    }

public:
    TernarySearchTree() : root(nullptr) {}

    ~TernarySearchTree() {
        deleteTernaryTree(root);
    }

    void insert(const string& word) {
        if (word.empty()) return;
        root = insertHelper(root, word, 0);
    }

    bool search(const string& word) {
        if (word.empty()) return false;
        return searchHelper(root, word, 0);
    }

    vector<string> getAllWords() {
        vector<string> words;
        string current = "";
        getAllWordsHelper(root, current, words);
        return words;
    }

    void getAllWordsHelper(TernaryNode* node, string current, vector<string>& words) {
        if (!node) return;

        getAllWordsHelper(node->left, current, words);

        current += node->data;
        if (node->is_end_of_word) {
            words.push_back(current);
        }

        getAllWordsHelper(node->middle, current, words);

        current.pop_back();
        getAllWordsHelper(node->right, current, words);
    }
};

// ==================== SUFFIX TREE (SIMPLIFIED) ====================

class SuffixTreeNode {
public:
    unordered_map<char, SuffixTreeNode*> children;
    int start;
    int* end;
    SuffixTreeNode* suffix_link;

    SuffixTreeNode(int s, int* e) : start(s), end(e), suffix_link(nullptr) {}
};

class SuffixTree {
private:
    string text;
    SuffixTreeNode* root;
    int remaining_suffixes;
    SuffixTreeNode* last_created_node;
    int* root_end;
    int* split_end;
    int size;

    void deleteSuffixTree(SuffixTreeNode* node) {
        if (!node) return;
        for (auto& pair : node->children) {
            deleteSuffixTree(pair.second);
        }
        if (node->end != root_end && node->end != split_end) {
            delete node->end;
        }
        delete node;
    }

    SuffixTreeNode* newNode(int start, int* end) {
        SuffixTreeNode* node = new SuffixTreeNode(start, end);
        return node;
    }

    int edgeLength(SuffixTreeNode* node) {
        return *(node->end) - node->start + 1;
    }

    void extendSuffixTree(int pos) {
        // Implementation of Ukkonen's algorithm is complex
        // This is a simplified version for demonstration
        remaining_suffixes++;
        last_created_node = nullptr;

        while (remaining_suffixes > 0) {
            if (active_length == 0) {
                active_edge = pos;
            }

            if (active_node->children.find(text[active_edge]) ==
                active_node->children.end()) {
                // Create new leaf
                active_node->children[text[active_edge]] =
                    newNode(pos, new int(size - 1));

                if (last_created_node) {
                    last_created_node->suffix_link = active_node;
                    last_created_node = nullptr;
                }
            } else {
                SuffixTreeNode* next = active_node->children[text[active_edge]];
                if (walkDown(next)) {
                    continue;
                }

                if (text[pos] == text[next->start + active_length]) {
                    if (last_created_node && active_node != root) {
                        last_created_node->suffix_link = active_node;
                        last_created_node = nullptr;
                    }
                    active_length++;
                    break;
                }

                // Split the edge
                int* split_end = new int(next->start + active_length - 1);
                SuffixTreeNode* split = newNode(next->start, split_end);
                active_node->children[text[active_edge]] = split;

                split->children[text[pos]] = newNode(pos, new int(size - 1));
                next->start += active_length;
                split->children[text[next->start]] = next;

                if (last_created_node) {
                    last_created_node->suffix_link = split;
                }
                last_created_node = split;
            }

            remaining_suffixes--;
            if (active_node == root && active_length > 0) {
                active_length--;
                active_edge = pos - remaining_suffixes + 1;
            } else if (active_node != root) {
                active_node = active_node->suffix_link;
            }
        }
    }

    bool walkDown(SuffixTreeNode* curr_node) {
        if (active_length >= edgeLength(curr_node)) {
            active_edge += edgeLength(curr_node);
            active_length -= edgeLength(curr_node);
            active_node = curr_node;
            return true;
        }
        return false;
    }

    // Active point variables
    SuffixTreeNode* active_node;
    int active_edge;
    int active_length;

public:
    SuffixTree(const string& txt) : text(txt), remaining_suffixes(0),
                                   last_created_node(nullptr), size(txt.length()) {
        root_end = new int(-1);
        root = newNode(-1, root_end);
        active_node = root;
        active_edge = -1;
        active_length = 0;

        for (int i = 0; i < size; ++i) {
            extendSuffixTree(i);
        }
    }

    ~SuffixTree() {
        deleteSuffixTree(root);
        delete root_end;
        if (split_end) delete split_end;
    }

    bool search(const string& pattern) {
        if (pattern.empty()) return true;

        SuffixTreeNode* node = root;
        int i = 0;

        while (i < pattern.length()) {
            if (node->children.find(pattern[i]) == node->children.end()) {
                return false;
            }

            node = node->children[pattern[i]];
            int len = min(edgeLength(node), (int)pattern.length() - i);

            if (text.substr(node->start, len) != pattern.substr(i, len)) {
                return false;
            }

            i += len;
        }

        return true;
    }
};

// ==================== APPLICATIONS ====================

vector<string> findLongestCommonPrefix(const vector<string>& words) {
    if (words.empty()) return {};

    Trie trie;
    for (const string& word : words) {
        trie.insert(word);
    }

    string prefix = "";
    TrieNode* node = trie.root;

    while (true) {
        if (node->children.size() != 1 || node->is_end_of_word) {
            break;
        }

        auto it = node->children.begin();
        prefix += it->first;
        node = it->second;
    }

    return {prefix};
}

vector<string> autocomplete(const string& prefix, const vector<string>& dictionary) {
    Trie trie;
    for (const string& word : dictionary) {
        trie.insert(word);
    }

    return trie.getWordsWithPrefix(prefix);
}

bool isWordBreakable(const string& word, const vector<string>& dictionary) {
    Trie trie;
    for (const string& dict_word : dictionary) {
        trie.insert(dict_word);
    }

    vector<bool> dp(word.length() + 1, false);
    dp[0] = true;

    for (int i = 1; i <= word.length(); ++i) {
        for (int j = 0; j < i; ++j) {
            if (dp[j] && trie.search(word.substr(j, i - j))) {
                dp[i] = true;
                break;
            }
        }
    }

    return dp[word.length()];
}

// ==================== MAIN / DEMO ====================

int main() {
    cout << "=== Trie Implementation Demo ===\n";

    // Standard Trie Demo
    cout << "--- Standard Trie ---" << endl;
    Trie trie;

    vector<string> words = {"apple", "app", "application", "ape", "bat", "ball", "cat"};

    cout << "Inserting words: ";
    for (const string& word : words) {
        cout << word << " ";
        trie.insert(word);
    }
    cout << endl;

    cout << "Searching for words:" << endl;
    vector<string> search_words = {"app", "apple", "bat", "dog", "appl"};
    for (const string& word : search_words) {
        cout << "  '" << word << "': " << (trie.search(word) ? "Found" : "Not found") << endl;
    }

    cout << "Prefix searches:" << endl;
    vector<string> prefixes = {"app", "ba", "c", "d"};
    for (const string& prefix : prefixes) {
        cout << "  '" << prefix << "' starts with: " << (trie.startsWith(prefix) ? "Yes" : "No") << endl;
    }

    cout << "Words with prefix 'app': ";
    vector<string> prefixed_words = trie.getWordsWithPrefix("app");
    for (const string& word : prefixed_words) {
        cout << word << " ";
    }
    cout << endl;

    // Compressed Trie Demo
    cout << "\n--- Compressed Trie ---" << endl;
    CompressedTrie compressed_trie;

    for (const string& word : words) {
        compressed_trie.insert(word);
    }

    cout << "Compressed trie searches:" << endl;
    for (const string& word : search_words) {
        cout << "  '" << word << "': " << (compressed_trie.search(word) ? "Found" : "Not found") << endl;
    }

    // Ternary Search Tree Demo
    cout << "\n--- Ternary Search Tree ---" << endl;
    TernarySearchTree tst;

    for (const string& word : words) {
        tst.insert(word);
    }

    cout << "TST searches:" << endl;
    for (const string& word : search_words) {
        cout << "  '" << word << "': " << (tst.search(word) ? "Found" : "Not found") << endl;
    }

    // Applications Demo
    cout << "\n--- Applications ---" << endl;

    vector<string> dict = {"leet", "code", "is", "fun"};
    string test_word = "leetcodeisfun";
    cout << "Word break for '" << test_word << "': " <<
         (isWordBreakable(test_word, dict) ? "Possible" : "Impossible") << endl;

    vector<string> auto_dict = {"apple", "application", "app", "ape", "bat", "ball"};
    string prefix = "app";
    vector<string> suggestions = autocomplete(prefix, auto_dict);
    cout << "Autocomplete for '" << prefix << "': ";
    for (const string& word : suggestions) {
        cout << word << " ";
    }
    cout << endl;

    vector<string> lcp_words = {"flower", "flow", "flight"};
    vector<string> lcp = findLongestCommonPrefix(lcp_words);
    cout << "Longest common prefix for {flower, flow, flight}: '" << lcp[0] << "'" << endl;

    return 0;
}