/**
 * Trie (Prefix Tree) Implementation in JavaScript
 * 
 * A tree-like data structure used for efficient retrieval of keys,
 * typically strings. Each node represents a character.
 */

// ==================== TRIE NODE CLASS ====================

class TrieNode {
    constructor() {
        this.children = new Map();
        this.isEndOfWord = false;
    }
}

// ==================== TRIE CLASS ====================

/**
 * Trie (Prefix Tree)
 * 
 * Strengths:
 *   - Fast prefix-based search O(m) where m is key length
 *   - Efficient autocomplete functionality
 *   - Space efficient for common prefixes
 *   - Fast insertion and deletion
 * 
 * Weaknesses:
 *   - High memory usage for sparse data
 *   - Not cache-friendly
 *   - Only suitable for string keys
 *   - Complex implementation compared to hash table
 */
class Trie {
    constructor() {
        this.root = new TrieNode();
    }

    // ==================== INSERT ====================

    /**
     * Insert a word into the trie
     * Time Complexity: O(m) where m is word length
     * Space Complexity: O(m)
     * 
     * PSEUDOCODE:
     * INSERT(word):
     *   node ← root
     *   for each character c in word do
     *     if c not in node.children then
     *       node.children[c] ← CREATE_NODE()
     *     end if
     *     node ← node.children[c]
     *   end for
     *   node.isEndOfWord ← true
     */
    insert(word) {
        let node = this.root;
        
        for (const char of word) {
            if (!node.children.has(char)) {
                node.children.set(char, new TrieNode());
            }
            node = node.children.get(char);
        }
        
        node.isEndOfWord = true;
    }

    // ==================== SEARCH ====================

    /**
     * Search for a word in the trie
     * Time Complexity: O(m)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * SEARCH(word):
     *   node ← root
     *   for each character c in word do
     *     if c not in node.children then
     *       return false
     *     end if
     *     node ← node.children[c]
     *   end for
     *   return node.isEndOfWord
     */
    search(word) {
        const node = this._findNode(word);
        return node !== null && node.isEndOfWord;
    }

    /**
     * Check if any word starts with given prefix
     * Time Complexity: O(m)
     * Space Complexity: O(1)
     * 
     * PSEUDOCODE:
     * STARTS_WITH(prefix):
     *   node ← root
     *   for each character c in prefix do
     *     if c not in node.children then
     *       return false
     *     end if
     *     node ← node.children[c]
     *   end for
     *   return true
     */
    startsWith(prefix) {
        return this._findNode(prefix) !== null;
    }

    /**
     * Helper to find node for given prefix
     */
    _findNode(prefix) {
        let node = this.root;
        
        for (const char of prefix) {
            if (!node.children.has(char)) {
                return null;
            }
            node = node.children.get(char);
        }
        
        return node;
    }

    // ==================== DELETE ====================

    /**
     * Delete a word from the trie
     * Time Complexity: O(m)
     * Space Complexity: O(m) for recursion stack
     * 
     * PSEUDOCODE:
     * DELETE(word):
     *   _DELETE_HELPER(root, word, 0)
     * 
     * _DELETE_HELPER(node, word, index):
     *   if index = length(word) then
     *     if not node.isEndOfWord then return false
     *     node.isEndOfWord ← false
     *     return node.children is empty
     *   end if
     *   c ← word[index]
     *   if c not in node.children then return false
     *   shouldDelete ← _DELETE_HELPER(node.children[c], word, index+1)
     *   if shouldDelete then
     *     delete node.children[c]
     *     return node.children is empty AND not node.isEndOfWord
     *   end if
     *   return false
     */
    delete(word) {
        this._deleteHelper(this.root, word, 0);
    }

    _deleteHelper(node, word, index) {
        if (index === word.length) {
            if (!node.isEndOfWord) {
                return false;
            }
            node.isEndOfWord = false;
            return node.children.size === 0;
        }
        
        const char = word[index];
        if (!node.children.has(char)) {
            return false;
        }
        
        const shouldDeleteChild = this._deleteHelper(
            node.children.get(char),
            word,
            index + 1
        );
        
        if (shouldDeleteChild) {
            node.children.delete(char);
            return node.children.size === 0 && !node.isEndOfWord;
        }
        
        return false;
    }

    // ==================== AUTOCOMPLETE ====================

    /**
     * Get all words with given prefix
     * Time Complexity: O(p + n) where p is prefix length and n is number of nodes in subtrie
     * Space Complexity: O(n)
     * 
     * PSEUDOCODE:
     * AUTOCOMPLETE(prefix):
     *   node ← FIND_NODE(prefix)
     *   if node = null then return empty list
     *   results ← empty list
     *   _COLLECT_WORDS(node, prefix, results)
     *   return results
     */
    autocomplete(prefix) {
        const node = this._findNode(prefix);
        const results = [];
        
        if (node !== null) {
            this._collectWords(node, prefix, results);
        }
        
        return results;
    }

    _collectWords(node, prefix, results) {
        if (node.isEndOfWord) {
            results.push(prefix);
        }
        
        for (const [char, childNode] of node.children) {
            this._collectWords(childNode, prefix + char, results);
        }
    }

    // ==================== UTILITY ====================

    /**
     * Count total words in trie
     */
    countWords(node = this.root) {
        let count = node.isEndOfWord ? 1 : 0;
        
        for (const childNode of node.children.values()) {
            count += this.countWords(childNode);
        }
        
        return count;
    }

    /**
     * Count words with given prefix
     */
    countWordsWithPrefix(prefix) {
        const node = this._findNode(prefix);
        if (node === null) {
            return 0;
        }
        return this.countWords(node);
    }

    /**
     * Get all words in trie
     */
    getAllWords() {
        return this.autocomplete("");
    }

    /**
     * Check if trie is empty
     */
    isEmpty() {
        return this.root.children.size === 0;
    }

    /**
     * Find longest common prefix among all words
     * Time Complexity: O(n * m) where n is number of words, m is length of shortest word
     */
    longestCommonPrefix() {
        let prefix = "";
        let node = this.root;
        
        while (node.children.size === 1 && !node.isEndOfWord) {
            const [char, childNode] = [...node.children.entries()][0];
            prefix += char;
            node = childNode;
        }
        
        return prefix;
    }

    /**
     * Print trie structure
     */
    print(node = this.root, prefix = "", isLast = true) {
        const children = [...node.children.entries()];
        
        for (let i = 0; i < children.length; i++) {
            const [char, childNode] = children[i];
            const isLastChild = i === children.length - 1;
            const marker = childNode.isEndOfWord ? "*" : "";
            
            console.log(prefix + (isLastChild ? "└── " : "├── ") + char + marker);
            
            this.print(
                childNode,
                prefix + (isLastChild ? "    " : "│   "),
                isLastChild
            );
        }
    }
}

// ==================== MAIN / DEMO ====================

function main() {
    console.log("=== Trie Demo ===\n");
    
    const trie = new Trie();
    
    // Insert words
    const words = ["apple", "app", "application", "apply", "banana", "band", "bandana"];
    console.log(`Inserting words: ${words.join(", ")}`);
    
    for (const word of words) {
        trie.insert(word);
    }
    
    console.log("\nTrie structure:");
    trie.print();
    
    // Search
    console.log("\n--- Search ---");
    console.log(`Search 'apple': ${trie.search("apple")}`);
    console.log(`Search 'app': ${trie.search("app")}`);
    console.log(`Search 'appl': ${trie.search("appl")}`);
    console.log(`Search 'orange': ${trie.search("orange")}`);
    
    // Prefix
    console.log("\n--- Prefix Check ---");
    console.log(`Starts with 'app': ${trie.startsWith("app")}`);
    console.log(`Starts with 'ban': ${trie.startsWith("ban")}`);
    console.log(`Starts with 'ora': ${trie.startsWith("ora")}`);
    
    // Autocomplete
    console.log("\n--- Autocomplete ---");
    console.log(`Words with prefix 'app': ${trie.autocomplete("app").join(", ")}`);
    console.log(`Words with prefix 'ban': ${trie.autocomplete("ban").join(", ")}`);
    console.log(`Words with prefix 'b': ${trie.autocomplete("b").join(", ")}`);
    
    // Count
    console.log("\n--- Count ---");
    console.log(`Total words: ${trie.countWords()}`);
    console.log(`Words with prefix 'app': ${trie.countWordsWithPrefix("app")}`);
    
    // All words
    console.log("\n--- All Words ---");
    console.log(`All words: ${trie.getAllWords().join(", ")}`);
    
    // Delete
    console.log("\n--- Delete ---");
    console.log("Deleting 'app'...");
    trie.delete("app");
    console.log(`Search 'app' after delete: ${trie.search("app")}`);
    console.log(`Search 'apple' after delete: ${trie.search("apple")}`);
    console.log(`Words with prefix 'app': ${trie.autocomplete("app").join(", ")}`);
}

// Export for use as module
module.exports = {
    TrieNode,
    Trie
};

// Run demo if this is the main module
if (require.main === module) {
    main();
}
