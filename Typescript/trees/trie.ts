/**
 * Trie (Prefix Tree) Implementation in TypeScript
 * 
 * A tree data structure for efficient string operations.
 */

// ==================== NODE CLASS ====================

class TrieNode {
    children: Map<string, TrieNode>;
    isEndOfWord: boolean;
    
    constructor() {
        this.children = new Map();
        this.isEndOfWord = false;
    }
}

// ==================== TRIE CLASS ====================

/**
 * Trie (Prefix Tree)
 * 
 * Time Complexities:
 *   - Insert: O(m) where m is word length
 *   - Search: O(m)
 *   - Starts With: O(m)
 *   - Delete: O(m)
 * 
 * Space Complexity: O(ALPHABET_SIZE * m * n) worst case
 * 
 * Strengths:
 *   - Fast prefix-based operations
 *   - Autocomplete functionality
 *   - No hash collisions
 * 
 * Weaknesses:
 *   - High memory usage
 *   - Not cache-friendly
 */
class Trie {
    root: TrieNode;
    private _size: number;
    
    constructor() {
        this.root = new TrieNode();
        this._size = 0;
    }
    
    /**
     * Get number of words in trie
     */
    get size(): number {
        return this._size;
    }
    
    /**
     * Insert a word into the trie
     * Time Complexity: O(m)
     * 
     * PSEUDOCODE:
     * INSERT(word):
     *   current ← root
     *   for each char in word do
     *     if char NOT in current.children then
     *       current.children[char] ← new TrieNode()
     *     end if
     *     current ← current.children[char]
     *   end for
     *   if NOT current.isEndOfWord then
     *     current.isEndOfWord ← true
     *     size ← size + 1
     *   end if
     */
    insert(word: string): void {
        let current = this.root;
        
        for (const char of word) {
            if (!current.children.has(char)) {
                current.children.set(char, new TrieNode());
            }
            current = current.children.get(char)!;
        }
        
        if (!current.isEndOfWord) {
            current.isEndOfWord = true;
            this._size++;
        }
    }
    
    /**
     * Search for a word in the trie
     * Time Complexity: O(m)
     * 
     * PSEUDOCODE:
     * SEARCH(word):
     *   node ← FIND_NODE(word)
     *   return node ≠ null AND node.isEndOfWord
     */
    search(word: string): boolean {
        const node = this.findNode(word);
        return node !== null && node.isEndOfWord;
    }
    
    /**
     * Check if any word starts with the given prefix
     * Time Complexity: O(m)
     * 
     * PSEUDOCODE:
     * STARTS_WITH(prefix):
     *   return FIND_NODE(prefix) ≠ null
     */
    startsWith(prefix: string): boolean {
        return this.findNode(prefix) !== null;
    }
    
    /**
     * Find node for a given prefix
     * Time Complexity: O(m)
     * 
     * PSEUDOCODE:
     * FIND_NODE(prefix):
     *   current ← root
     *   for each char in prefix do
     *     if char NOT in current.children then
     *       return null
     *     end if
     *     current ← current.children[char]
     *   end for
     *   return current
     */
    private findNode(prefix: string): TrieNode | null {
        let current = this.root;
        
        for (const char of prefix) {
            if (!current.children.has(char)) {
                return null;
            }
            current = current.children.get(char)!;
        }
        
        return current;
    }
    
    /**
     * Delete a word from the trie
     * Time Complexity: O(m)
     * 
     * PSEUDOCODE:
     * DELETE(word):
     *   DELETE_HELPER(root, word, 0)
     * 
     * DELETE_HELPER(node, word, index):
     *   if index = length(word) then
     *     if NOT node.isEndOfWord then
     *       return false
     *     end if
     *     node.isEndOfWord ← false
     *     size ← size - 1
     *     return node.children is empty
     *   end if
     *   
     *   char ← word[index]
     *   if char NOT in node.children then
     *     return false
     *   end if
     *   
     *   shouldDelete ← DELETE_HELPER(node.children[char], word, index + 1)
     *   if shouldDelete then
     *     node.children.delete(char)
     *     return node.children is empty AND NOT node.isEndOfWord
     *   end if
     *   return false
     */
    delete(word: string): boolean {
        return this.deleteHelper(this.root, word, 0);
    }
    
    private deleteHelper(node: TrieNode, word: string, index: number): boolean {
        if (index === word.length) {
            if (!node.isEndOfWord) {
                return false;
            }
            node.isEndOfWord = false;
            this._size--;
            return node.children.size === 0;
        }
        
        const char = word[index];
        const childNode = node.children.get(char);
        
        if (!childNode) {
            return false;
        }
        
        const shouldDeleteChild = this.deleteHelper(childNode, word, index + 1);
        
        if (shouldDeleteChild) {
            node.children.delete(char);
            return node.children.size === 0 && !node.isEndOfWord;
        }
        
        return false;
    }
    
    /**
     * Get all words with given prefix (autocomplete)
     * Time Complexity: O(n) where n is total characters in matching words
     * 
     * PSEUDOCODE:
     * AUTOCOMPLETE(prefix):
     *   node ← FIND_NODE(prefix)
     *   if node = null then return []
     *   
     *   results ← []
     *   DFS(node, prefix, results)
     *   return results
     * 
     * DFS(node, current_word, results):
     *   if node.isEndOfWord then
     *     results.append(current_word)
     *   end if
     *   for each (char, child) in node.children do
     *     DFS(child, current_word + char, results)
     *   end for
     */
    autocomplete(prefix: string): string[] {
        const node = this.findNode(prefix);
        
        if (!node) {
            return [];
        }
        
        const results: string[] = [];
        this.dfsCollect(node, prefix, results);
        return results;
    }
    
    private dfsCollect(node: TrieNode, currentWord: string, results: string[]): void {
        if (node.isEndOfWord) {
            results.push(currentWord);
        }
        
        node.children.forEach((childNode, char) => {
            this.dfsCollect(childNode, currentWord + char, results);
        });
    }
    
    /**
     * Get all words in the trie
     * Time Complexity: O(n) where n is total characters
     * 
     * PSEUDOCODE:
     * GET_ALL_WORDS():
     *   return AUTOCOMPLETE("")
     */
    getAllWords(): string[] {
        return this.autocomplete("");
    }
    
    /**
     * Count words with given prefix
     * Time Complexity: O(n)
     * 
     * PSEUDOCODE:
     * COUNT_WORDS_WITH_PREFIX(prefix):
     *   node ← FIND_NODE(prefix)
     *   if node = null then return 0
     *   return COUNT_WORDS(node)
     * 
     * COUNT_WORDS(node):
     *   count ← 1 if node.isEndOfWord else 0
     *   for each child in node.children do
     *     count ← count + COUNT_WORDS(child)
     *   end for
     *   return count
     */
    countWordsWithPrefix(prefix: string): number {
        const node = this.findNode(prefix);
        
        if (!node) {
            return 0;
        }
        
        return this.countWords(node);
    }
    
    private countWords(node: TrieNode): number {
        let count = node.isEndOfWord ? 1 : 0;
        
        for (const childNode of node.children.values()) {
            count += this.countWords(childNode);
        }
        
        return count;
    }
    
    /**
     * Find longest common prefix among all words
     * Time Complexity: O(m) where m is length of LCP
     * 
     * PSEUDOCODE:
     * LONGEST_COMMON_PREFIX():
     *   current ← root
     *   prefix ← ""
     *   
     *   while current.children.size = 1 AND NOT current.isEndOfWord do
     *     (char, child) ← only entry in current.children
     *     prefix ← prefix + char
     *     current ← child
     *   end while
     *   
     *   return prefix
     */
    longestCommonPrefix(): string {
        let current = this.root;
        let prefix = "";
        
        while (current.children.size === 1 && !current.isEndOfWord) {
            const entry = current.children.entries().next().value as [string, TrieNode];
            const [char, child] = entry;
            prefix += char;
            current = child;
        }
        
        return prefix;
    }
    
    /**
     * Check if trie is empty
     */
    isEmpty(): boolean {
        return this._size === 0;
    }
    
    /**
     * Clear all words from trie
     */
    clear(): void {
        this.root = new TrieNode();
        this._size = 0;
    }
}

// ==================== MAIN / DEMO ====================

function main(): void {
    console.log("=== Trie Demo (TypeScript) ===\n");
    
    const trie = new Trie();
    
    // Insert words
    console.log("--- Insert Operations ---");
    const words = ["apple", "app", "application", "apply", "banana", "band", "bandana"];
    words.forEach(word => {
        trie.insert(word);
        console.log(`Inserted: "${word}"`);
    });
    console.log(`Total words: ${trie.size}`);
    
    // Search
    console.log("\n--- Search Operations ---");
    console.log(`Search "apple": ${trie.search("apple")}`);
    console.log(`Search "app": ${trie.search("app")}`);
    console.log(`Search "appl": ${trie.search("appl")}`);
    console.log(`Search "orange": ${trie.search("orange")}`);
    
    // Starts with
    console.log("\n--- Prefix Check ---");
    console.log(`Starts with "app": ${trie.startsWith("app")}`);
    console.log(`Starts with "ban": ${trie.startsWith("ban")}`);
    console.log(`Starts with "xyz": ${trie.startsWith("xyz")}`);
    
    // Autocomplete
    console.log("\n--- Autocomplete ---");
    console.log(`Words starting with "app": [${trie.autocomplete("app").join(", ")}]`);
    console.log(`Words starting with "ban": [${trie.autocomplete("ban").join(", ")}]`);
    console.log(`Words starting with "b": [${trie.autocomplete("b").join(", ")}]`);
    
    // Count words with prefix
    console.log("\n--- Count Words with Prefix ---");
    console.log(`Count with prefix "app": ${trie.countWordsWithPrefix("app")}`);
    console.log(`Count with prefix "ban": ${trie.countWordsWithPrefix("ban")}`);
    
    // All words
    console.log("\n--- All Words ---");
    console.log(`All words: [${trie.getAllWords().join(", ")}]`);
    
    // Delete
    console.log("\n--- Delete Operations ---");
    console.log(`Deleting "app": ${trie.delete("app")}`);
    console.log(`Search "app" after delete: ${trie.search("app")}`);
    console.log(`Search "apple" after delete: ${trie.search("apple")}`);
    console.log(`Words with prefix "app": [${trie.autocomplete("app").join(", ")}]`);
    
    // Longest common prefix
    console.log("\n--- Longest Common Prefix ---");
    const trie2 = new Trie();
    ["flower", "flow", "flight"].forEach(w => trie2.insert(w));
    console.log(`Words: [flower, flow, flight]`);
    console.log(`Longest common prefix: "${trie2.longestCommonPrefix()}"`);
}

// Export for use as module
export { TrieNode, Trie };

// Run demo
main();
