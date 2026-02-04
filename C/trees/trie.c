#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <stdbool.h>

/*
 * Trie (Prefix Tree / Digital Tree)
 * A tree-like data structure for storing strings where each node represents
 * a character and paths from root to marked nodes represent words.
 * 
 * Time Complexity:
 *   - Insert: O(m) where m is key length
 *   - Search: O(m)
 *   - Delete: O(m)
 *   - Prefix Search: O(p + n) where p is prefix length, n is matching words
 * Space Complexity: O(ALPHABET_SIZE * m * n) where n is number of keys
 * 
 * Strengths:
 *   - Fast prefix-based searching
 *   - Autocomplete functionality
 *   - No hash collisions (unlike hash tables)
 *   - Alphabetically sorted traversal
 *   - Efficient for dictionary operations
 *   - Spell checking and word suggestions
 * 
 * Weaknesses:
 *   - High memory usage (especially for sparse data)
 *   - Not cache-friendly
 *   - Slower than hash table for exact matches
 *   - Wasted space for nodes with few children
 */

#define ALPHABET_SIZE 26

typedef struct TrieNode {
    struct TrieNode *children[ALPHABET_SIZE];
    bool isEndOfWord;
    int wordCount;  // Number of words ending here
    int prefixCount;  // Number of words with this prefix
} TrieNode;

/*
 * PSEUDOCODE: Create Trie Node - O(1)
 * ------------------------------------
 * CREATE_NODE():
 *   node ← allocate memory for TrieNode
 *   node.isEndOfWord ← FALSE
 *   node.wordCount ← 0
 *   node.prefixCount ← 0
 *   for i ← 0 to ALPHABET_SIZE-1 do
 *     node.children[i] ← NULL
 *   end for
 *   return node
 */
TrieNode* createNode() {
    TrieNode *node = (TrieNode *)malloc(sizeof(TrieNode));
    node->isEndOfWord = false;
    node->wordCount = 0;
    node->prefixCount = 0;
    
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        node->children[i] = NULL;
    }
    
    return node;
}

// Get index for character (assumes lowercase letters)
int charToIndex(char c) {
    return c - 'a';
}

/*
 * PSEUDOCODE: Insert Word - O(m)
 * -------------------------------
 * INSERT(root, word):
 *   current ← root
 *   for each character c in word do
 *     index ← c - 'a'
 *     if current.children[index] = NULL then
 *       current.children[index] ← CREATE_NODE()
 *     end if
 *     current ← current.children[index]
 *     current.prefixCount++
 *   end for
 *   current.isEndOfWord ← TRUE
 *   current.wordCount++
 */
void insert(TrieNode *root, const char *word) {
    TrieNode *current = root;
    
    for (int i = 0; word[i]; i++) {
        int index = charToIndex(word[i]);
        
        if (current->children[index] == NULL) {
            current->children[index] = createNode();
        }
        
        current = current->children[index];
        current->prefixCount++;
    }
    
    current->isEndOfWord = true;
    current->wordCount++;
}

/*
 * PSEUDOCODE: Search Word - O(m)
 * -------------------------------
 * SEARCH(root, word):
 *   current ← root
 *   for each character c in word do
 *     index ← c - 'a'
 *     if current.children[index] = NULL then
 *       return FALSE
 *     end if
 *     current ← current.children[index]
 *   end for
 *   return current.isEndOfWord
 */
bool search(TrieNode *root, const char *word) {
    TrieNode *current = root;
    
    for (int i = 0; word[i]; i++) {
        int index = charToIndex(word[i]);
        
        if (current->children[index] == NULL) {
            return false;
        }
        
        current = current->children[index];
    }
    
    return current->isEndOfWord;
}

/*
 * PSEUDOCODE: Starts With Prefix - O(m)
 * --------------------------------------
 * STARTS_WITH(root, prefix):
 *   current ← root
 *   for each character c in prefix do
 *     index ← c - 'a'
 *     if current.children[index] = NULL then
 *       return FALSE
 *     end if
 *     current ← current.children[index]
 *   end for
 *   return TRUE
 */
bool startsWith(TrieNode *root, const char *prefix) {
    TrieNode *current = root;
    
    for (int i = 0; prefix[i]; i++) {
        int index = charToIndex(prefix[i]);
        
        if (current->children[index] == NULL) {
            return false;
        }
        
        current = current->children[index];
    }
    
    return true;
}

/*
 * PSEUDOCODE: Count Words with Prefix - O(m)
 * -------------------------------------------
 * COUNT_WORDS_WITH_PREFIX(root, prefix):
 *   current ← root
 *   for each character c in prefix do
 *     index ← c - 'a'
 *     if current.children[index] = NULL then
 *       return 0
 *     end if
 *     current ← current.children[index]
 *   end for
 *   return current.prefixCount
 */
int countWordsWithPrefix(TrieNode *root, const char *prefix) {
    TrieNode *current = root;
    
    for (int i = 0; prefix[i]; i++) {
        int index = charToIndex(prefix[i]);
        
        if (current->children[index] == NULL) {
            return 0;
        }
        
        current = current->children[index];
    }
    
    return current->prefixCount;
}

// Check if node has any children
bool hasChildren(TrieNode *node) {
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        if (node->children[i] != NULL) {
            return true;
        }
    }
    return false;
}

/*
 * PSEUDOCODE: Delete Word - O(m)
 * -------------------------------
 * DELETE_WORD(root, word, depth):
 *   if root = NULL then return FALSE
 *   if depth = length(word) then
 *     if root.isEndOfWord then
 *       root.isEndOfWord ← FALSE
 *       root.wordCount--
 *       return NOT HAS_CHILDREN(root)
 *     end if
 *     return FALSE
 *   end if
 *   index ← word[depth] - 'a'
 *   if DELETE_WORD(root.children[index], word, depth+1) then
 *     free(root.children[index])
 *     root.children[index] ← NULL
 *     root.prefixCount--
 *     return NOT root.isEndOfWord AND NOT HAS_CHILDREN(root)
 *   end if
 *   root.prefixCount--
 *   return FALSE
 */
bool deleteWord(TrieNode *root, const char *word, int depth) {
    if (root == NULL) return false;
    
    if (word[depth] == '\0') {
        if (root->isEndOfWord) {
            root->isEndOfWord = false;
            root->wordCount--;
            return !hasChildren(root);
        }
        return false;
    }
    
    int index = charToIndex(word[depth]);
    
    if (deleteWord(root->children[index], word, depth + 1)) {
        free(root->children[index]);
        root->children[index] = NULL;
        
        root->prefixCount--;
        return !root->isEndOfWord && !hasChildren(root);
    }
    
    root->prefixCount--;
    return false;
}

// Helper for autocomplete - collect all words from node
void collectWords(TrieNode *node, char *prefix, int prefixLen, 
                  char results[][100], int *resultCount, int maxResults) {
    if (*resultCount >= maxResults) return;
    
    if (node->isEndOfWord) {
        prefix[prefixLen] = '\0';
        strcpy(results[*resultCount], prefix);
        (*resultCount)++;
    }
    
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        if (node->children[i] != NULL) {
            prefix[prefixLen] = 'a' + i;
            collectWords(node->children[i], prefix, prefixLen + 1, 
                        results, resultCount, maxResults);
        }
    }
}

/*
 * PSEUDOCODE: Autocomplete - O(p + n)
 * ------------------------------------
 * AUTOCOMPLETE(root, prefix, results, maxResults):
 *   current ← root
 *   // Navigate to end of prefix
 *   for each character c in prefix do
 *     index ← c - 'a'
 *     if current.children[index] = NULL then
 *       return 0  // No words with this prefix
 *     end if
 *     current ← current.children[index]
 *   end for
 *   // Collect all words from this node
 *   COLLECT_WORDS(current, prefix, results, resultCount, maxResults)
 *   return resultCount
 */
int autocomplete(TrieNode *root, const char *prefix, char results[][100], int maxResults) {
    TrieNode *current = root;
    
    // Navigate to end of prefix
    for (int i = 0; prefix[i]; i++) {
        int index = charToIndex(prefix[i]);
        
        if (current->children[index] == NULL) {
            return 0;  // No words with this prefix
        }
        
        current = current->children[index];
    }
    
    // Collect all words from this node
    char buffer[100];
    strcpy(buffer, prefix);
    int resultCount = 0;
    
    collectWords(current, buffer, strlen(prefix), results, &resultCount, maxResults);
    
    return resultCount;
}

/*
 * PSEUDOCODE: Longest Common Prefix - O(m)
 * -----------------------------------------
 * LONGEST_COMMON_PREFIX(root, result):
 *   current ← root
 *   index ← 0
 *   while current ≠ NULL do
 *     childCount ← count non-null children
 *     childIndex ← index of non-null child
 *     // Stop if no children, multiple children, or end of word
 *     if childCount ≠ 1 OR current.isEndOfWord then
 *       break
 *     end if
 *     result[index++] ← 'a' + childIndex
 *     current ← current.children[childIndex]
 *   end while
 *   result[index] ← '\0'
 */
void longestCommonPrefix(TrieNode *root, char *result) {
    TrieNode *current = root;
    int index = 0;
    
    while (current != NULL) {
        // Count children
        int childCount = 0;
        int childIndex = -1;
        
        for (int i = 0; i < ALPHABET_SIZE; i++) {
            if (current->children[i] != NULL) {
                childCount++;
                childIndex = i;
            }
        }
        
        // Stop if no children, multiple children, or end of word
        if (childCount != 1 || current->isEndOfWord) {
            break;
        }
        
        result[index++] = 'a' + childIndex;
        current = current->children[childIndex];
    }
    
    result[index] = '\0';
}

// Print all words in trie
void printAllWords(TrieNode *root, char *prefix, int prefixLen) {
    if (root->isEndOfWord) {
        prefix[prefixLen] = '\0';
        printf("%s\n", prefix);
    }
    
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        if (root->children[i] != NULL) {
            prefix[prefixLen] = 'a' + i;
            printAllWords(root->children[i], prefix, prefixLen + 1);
        }
    }
}

/*
 * PSEUDOCODE: Count Total Words - O(n)
 * -------------------------------------
 * COUNT_WORDS(root):
 *   if root = NULL then return 0
 *   count ← root.wordCount
 *   for i ← 0 to ALPHABET_SIZE-1 do
 *     count ← count + COUNT_WORDS(root.children[i])
 *   end for
 *   return count
 */
int countWords(TrieNode *root) {
    if (root == NULL) return 0;
    
    int count = root->wordCount;
    
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        count += countWords(root->children[i]);
    }
    
    return count;
}

/*
 * PSEUDOCODE: Free Trie Memory - O(n)
 * ------------------------------------
 * FREE_TRIE(root):
 *   if root = NULL then return
 *   for i ← 0 to ALPHABET_SIZE-1 do
 *     FREE_TRIE(root.children[i])
 *   end for
 *   free(root)
 */
void freeTrie(TrieNode *root) {
    if (root == NULL) return;
    
    for (int i = 0; i < ALPHABET_SIZE; i++) {
        freeTrie(root->children[i]);
    }
    
    free(root);
}

int main() {
    TrieNode *root = createNode();
    
    // Insert words
    const char *words[] = {"apple", "app", "application", "apply", "apt", 
                           "bat", "ball", "banana", "band"};
    int n = sizeof(words) / sizeof(words[0]);
    
    printf("Inserting words:\n");
    for (int i = 0; i < n; i++) {
        printf("  %s\n", words[i]);
        insert(root, words[i]);
    }
    
    printf("\nAll words in trie:\n");
    char buffer[100];
    printAllWords(root, buffer, 0);
    
    printf("\nTotal words: %d\n", countWords(root));
    
    // Search
    printf("\nSearch Operations:\n");
    printf("  'apple': %s\n", search(root, "apple") ? "Found" : "Not Found");
    printf("  'app': %s\n", search(root, "app") ? "Found" : "Not Found");
    printf("  'appl': %s\n", search(root, "appl") ? "Found" : "Not Found");
    printf("  'cat': %s\n", search(root, "cat") ? "Found" : "Not Found");
    
    // Prefix operations
    printf("\nPrefix Operations:\n");
    printf("  Words starting with 'app': %s\n", startsWith(root, "app") ? "Yes" : "No");
    printf("  Count words with prefix 'app': %d\n", countWordsWithPrefix(root, "app"));
    printf("  Count words with prefix 'ba': %d\n", countWordsWithPrefix(root, "ba"));
    
    // Autocomplete
    printf("\nAutocomplete for 'app':\n");
    char results[10][100];
    int count = autocomplete(root, "app", results, 10);
    for (int i = 0; i < count; i++) {
        printf("  %s\n", results[i]);
    }
    
    printf("\nAutocomplete for 'ba':\n");
    count = autocomplete(root, "ba", results, 10);
    for (int i = 0; i < count; i++) {
        printf("  %s\n", results[i]);
    }
    
    // Longest common prefix
    char lcp[100];
    longestCommonPrefix(root, lcp);
    printf("\nLongest Common Prefix: '%s'\n", lcp);
    
    // Delete
    printf("\nDeleting 'app'...\n");
    deleteWord(root, "app", 0);
    printf("Search 'app': %s\n", search(root, "app") ? "Found" : "Not Found");
    printf("Search 'apple': %s\n", search(root, "apple") ? "Found" : "Not Found");
    
    freeTrie(root);
    return 0;
}
